/* ==========================================================================
 Kalvyn — the Gemini door, server side (Supabase Edge Function)
 --------------------------------------------------------------------------
 Deploy name: recognize
 URL:         https://<PROJECT_REF>.supabase.co/functions/v1/recognize
 Secret:      GEMINI_API_KEY  (Project Settings -> Edge Functions -> Secrets)

 Why this exists: the Gemini key used to sit in the phone's browser storage,
 so the app only worked on his own phone and anyone else got nothing. Now the
 key lives here as a secret and the app posts its request to this function.

 What it takes, exactly what app.js already builds:

     POST { "model": "gemini-3.5-flash-lite", "body": <the Gemini request body> }

 and what it gives back:

     200  Google's own answer, unchanged: { candidates: [...], usageMetadata: {...} }
          The app reads it with the same code it always did, so nothing about
          the screen, the weight maths or the dish matching changes.
     4xx/5xx  { error: 'key'|'quota'|'busy'|'server'|'bad'|'model',
                status: <number the app used to print>, message: <short text> }

 Google's own words, and the key, never leave this function: a refused key, a
 429 or a 500 all come back as one of the short codes above. The provider's
 text is written to this project's logs only.

 The body is not forwarded blind. Only a text prompt, at most one image, an
 optional system instruction and an output cap are passed on, and the model
 has to be one of the four the app uses. That keeps this from becoming a free
 general-purpose Google key for anyone who reads the app's source. It does not
 stop someone spending the free Gemini quota on food photos, which is what the
 app does anyway.
 ========================================================================== */

const GEMINI_API = 'https://generativelanguage.googleapis.com/v1beta/models/';

/* The only models this will call. Same four, same order, as app.js. */
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3.6-flash'];

const TRANSIENT = [500, 502, 503, 504, 529];
const MAX_OUTPUT_TOKENS = 1600;   // the app asks for 1400 or 1200; this is the ceiling
const MAX_TEXT_CHARS = 32000;     // the prompt and the system instruction together are ~17k
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const UPSTREAM_MS = 12000;        // the app's longest wait is 9s; this only cleans up after it

const ALLOWED_ORIGINS = ['https://ccsqwat-commits.github.io'];
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

/* Every failure the app understands, with the status number the phone used to
 print beside it. The message is ours, never the provider's. */
const FAILURES = {
  key:    { http: 401, status: 401, message: 'the key was refused' },
  quota:  { http: 429, status: 429, message: 'too many requests' },
  busy:   { http: 503, status: 503, message: 'the model is busy' },
  model:  { http: 404, status: 404, message: 'that model is not available' },
  server: { http: 502, status: 502, message: 'the model did not answer' },
  bad:    { http: 400, status: 400, message: 'the request was refused' }
};

function corsHeaders(origin) {
  const h = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (origin && ALLOWED_ORIGINS.indexOf(origin) >= 0) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function jsonOut(payload, status, headers) {
  return new Response(JSON.stringify(payload), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, headers)
  });
}

function failOut(code, headers) {
  const f = FAILURES[code] || FAILURES.server;
  return jsonOut({ error: code, status: f.status, message: f.message }, f.http, headers);
}

/* ------------------------------------------------------------ the body -- */

/* Rebuild the request from the parts we allow, and drop anything else. A body
   that does not fit the shape the app sends is refused instead of forwarded. */
function sanitize(body) {
  if (!body || typeof body !== 'object') return null;

  const contents = body.contents;
  if (!Array.isArray(contents) || contents.length !== 1) return null;
  const turn = contents[0];
  if (!turn || !Array.isArray(turn.parts) || turn.parts.length < 1 || turn.parts.length > 2) return null;

  const said = turn.parts[0];
  if (!said || typeof said.text !== 'string' || !said.text.trim()) return null;
  if (said.text.length > MAX_TEXT_CHARS) return null;

  const out = { contents: [{ role: 'user', parts: [{ text: said.text }] }] };

  if (turn.parts.length === 2) {
    const im = turn.parts[1] && turn.parts[1].inlineData;
    if (!im || typeof im.data !== 'string') return null;
    const mime = String(im.mimeType || '').toLowerCase();
    if (ALLOWED_MIME.indexOf(mime) < 0) return null;
    const data = im.data.replace(/\s+/g, '');
    if (!/^[A-Za-z0-9+/=]+$/.test(data)) return null;
    if (Math.round(data.length * 0.75) > MAX_IMAGE_BYTES) return null;
    out.contents[0].parts.push({ inlineData: { mimeType: mime, data: data } });
  }

  const sys = body.systemInstruction;
  if (sys && Array.isArray(sys.parts) && sys.parts.length) {
    const texts = [];
    let total = 0;
    for (const p of sys.parts) {
      if (!p || typeof p.text !== 'string') return null;
      total += p.text.length;
      texts.push(p.text);
    }
    if (total > MAX_TEXT_CHARS) return null;
    out.systemInstruction = { parts: texts.map((text) => ({ text: text })) };
  }

  const cfg = (body.generationConfig && typeof body.generationConfig === 'object') ? body.generationConfig : {};
  const cap = Number(cfg.maxOutputTokens);
  out.generationConfig = { maxOutputTokens: (isFinite(cap) && cap > 0) ? Math.min(cap, MAX_OUTPUT_TOKENS) : MAX_OUTPUT_TOKENS };

  return out;
}

/* --------------------------------------------------------------- google -- */

async function askGoogle(model, key, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_MS);

  try {
    const res = await fetch(GEMINI_API + model + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: controller.signal
    });

    if (res.ok) {
      return { ok: true, data: await res.json() };
    }

    /* The provider's words stay in this project's logs, never in the answer. */
    let detail = '';
    try { detail = (await res.text() || '').slice(0, 300); } catch (e) { detail = ''; }
    console.error('gemini ' + model + ' -> ' + res.status + ' ' + detail.replace(/\s+/g, ' '));

    if (res.status === 404) return { ok: false, code: 'model', status: 404 };
    if (TRANSIENT.indexOf(res.status) >= 0) return { ok: false, code: 'busy', status: res.status };
    if (res.status === 429) return { ok: false, code: 'quota', status: 429 };
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      const keyish = /API key|api_key|credential|permission|PERMISSION|UNAUTHENTICATED/i.test(detail);
      return { ok: false, code: keyish ? 'key' : 'bad', status: res.status };
    }
    return { ok: false, code: 'server', status: res.status };
  } catch (e) {
    /* A slow or unreachable Google is temporary: the app tries its next model
       on the same 'busy' code it has always used for that. */
    if (e && e.name === 'AbortError') {
      console.error('gemini ' + model + ' -> no answer in ' + UPSTREAM_MS + 'ms');
      return { ok: false, code: 'busy', status: 0 };
    }
    console.error('gemini ' + model + ' -> ' + String((e && e.message) || e));
    return { ok: false, code: 'busy', status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

/* ----------------------------------------------------------------- main -- */

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') || '';
  const headers = corsHeaders(origin);

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (req.method !== 'POST') return failOut('bad', headers);
  if (origin && ALLOWED_ORIGINS.indexOf(origin) < 0) return failOut('bad', headers);

  const key = Deno.env.get('GEMINI_API_KEY') || '';
  if (!key) {
    console.error('GEMINI_API_KEY is not set on this project');
    return failOut('server', headers);
  }

  let payload = null;
  try { payload = await req.json(); } catch (e) { payload = null; }
  if (!payload || typeof payload !== 'object') return failOut('bad', headers);

  const model = String(payload.model || '');
  if (MODELS.indexOf(model) < 0) return failOut('bad', headers);

  const body = sanitize(payload.body);
  if (!body) return failOut('bad', headers);

  try {
    const out = await askGoogle(model, key, body);
    if (out.ok) return jsonOut(out.data, 200, headers);
    return failOut(out.code, headers);
  } catch (e) {
    console.error('recognize failed: ' + String((e && e.stack) || e));
    return failOut('server', headers);
  }
});
