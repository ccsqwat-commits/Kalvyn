/* ==========================================================================
   Kalvyn — photo recognition
   --------------------------------------------------------------------------
   One function is called from app.js:   await recognizePlate(imageDataUrl, foods)

   It returns:
     null                                   no key saved: nothing to ask, the app
                                            shows the dish list and he picks
     { foodId, confidence, alternatives }    the model named a dish from the list
     { unsure: true, alternatives }          the model says it cannot tell

   It throws an Error with .code = 'key' | 'quota' | 'network' | 'server' |
   'timeout' | 'bad' when the call fails. The app then falls back to the list.

   The key comes from Settings and is kept in localStorage on this phone. It is
   never written into a file, so the repo stays clean. Nothing here invents a
   number: a confidence exists only if the model sent one.
   ========================================================================== */

const RECOGNITION = {
  models: ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.6-flash'],
  api: 'https://generativelanguage.googleapis.com/v1beta/models/',
  timeoutMs: 60000,
  maxAlternatives: 2
};

/* The key he pasted in Settings, or an empty string. */
function geminiKey() {
  const k = (state && state.settings && state.settings.geminiKey) || '';
  return String(k).replace(/\s+/g, '');
}

function recognitionReady() {
  return geminiKey().length >= 20;
}

/* --------------------------------------------------------------- prompt -- */

function dishLines(foods) {
  return foods.map((f) => f.id + ' | ' + (f.ar || '') + ' | ' + (f.en || '')).join('\n');
}

function buildPrompt(foods) {
  return [
    'You are looking at one photo of food, taken on a phone by an Egyptian user.',
    'Name the dish in the photo using ONLY the dish list below.',
    '',
    'Rules:',
    '1. Pick the single best match from the list. Use its exact id.',
    '2. confidence is your own honest probability from 0 to 1 that the dish is what you named.',
    '3. If the photo does not clearly show a dish from the list, or you cannot tell,',
    '   set foodId to "" and confidence to a number below 0.4. Do not guess to be helpful.',
    '4. alternatives: up to 2 other ids from the list that could be it, most likely first,',
    '   each with its own confidence. Leave the array empty if nothing else fits.',
    '',
    'Answer with JSON only, no text around it, in this exact shape:',
    '{"foodId":"<id>","confidence":0.0,"alternatives":[{"foodId":"<id>","confidence":0.0}]}',
    '',
    'DISH LIST (id | Arabic | English):',
    dishLines(foods)
  ].join('\n');
}

/* --------------------------------------------------------------- helpers -- */

function readJson(text) {
  let s = String(text || '').trim();
  s = s.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}

function conf(v) {
  const n = Number(v);
  if (!isFinite(n) || n < 0) return null;
  const x = n > 1 ? n / 100 : n;
  return Math.round(clamp(x, 0, 1) * 100) / 100;
}

function pickId(value, foods) {
  if (!value) return null;
  const q = String(value).trim().toLowerCase();
  const hit = foods.find((f) =>
    String(f.id).toLowerCase() === q ||
    String(f.en || '').toLowerCase() === q ||
    String(f.ar || '').trim() === String(value).trim()
  );
  return hit ? hit.id : null;
}

function fail(code, message, status) {
  const e = new Error(message || code);
  e.code = code;
  if (status) e.status = status;
  return e;
}

/* ----------------------------------------------------------------- call -- */

async function callModel(model, key, body, signal) {
  const res = await fetch(RECOGNITION.api + model + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal: signal
  });

  if (res.ok) return res.json();

  let detail = '';
  try { detail = (await res.text() || '').slice(0, 400); } catch (e) { detail = ''; }

  if (res.status === 404) throw fail('model', 'model not found: ' + model, 404);
  if (res.status === 429) throw fail('quota', 'too many requests', 429);
  if (res.status === 400 || res.status === 401 || res.status === 403) {
    if (/API key|api_key|credential|permission|PERMISSION|UNAUTHENTICATED/i.test(detail)) {
      throw fail('key', 'the key was refused', res.status);
    }
    throw fail('bad', 'the request was refused', res.status);
  }
  throw fail('server', 'the model answered ' + res.status, res.status);
}

/* ---------------------------------------------------------------- main -- */

async function recognizePlate(imageDataUrl, foods) {
  const key = geminiKey();
  if (!key) return null;

  const list = Array.isArray(foods) ? foods : [];
  if (!list.length) return null;

  const m = String(imageDataUrl || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  if (!m) throw fail('bad', 'no image to send');

  const body = {
    contents: [{
      role: 'user',
      parts: [
        { text: buildPrompt(list) },
        { inlineData: { mimeType: m[1], data: m[2] } }
      ]
    }],
    generationConfig: { temperature: 0.1, responseMimeType: 'application/json', maxOutputTokens: 400 },
    safetySettings: []
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RECOGNITION.timeoutMs);

  let data = null;
  let last = null;
  try {
    for (const model of RECOGNITION.models) {
      try {
        data = await callModel(model, key, body, controller.signal);
        last = null;
        break;
      } catch (e) {
        last = e;
        // A model that is missing or does not take this request is worth a retry
        // on the next name. A refused key or a full quota is not.
        if (e.code !== 'model' && e.code !== 'bad') throw e;
      }
    }
    if (!data && last) throw last;
  } catch (e) {
    if (e.name === 'AbortError') throw fail('timeout', 'the model took too long');
    if (e instanceof TypeError) throw fail('network', 'no connection');
    throw e;
  } finally {
    clearTimeout(timer);
  }

  const cand = (data.candidates && data.candidates[0]) || null;
  const parts = (cand && cand.content && cand.content.parts) || [];
  const text = parts.map((p) => p.text || '').join('');
  const json = readJson(text);
  if (!json) throw fail('bad', 'the model did not answer with JSON');

  const foodId = pickId(json.foodId, list);
  const confidence = conf(json.confidence);

  const alternatives = (Array.isArray(json.alternatives) ? json.alternatives : [])
    .map((a) => {
      const id = pickId(a && (a.foodId || a.id || a.name_ar || a.name), list);
      return id ? { foodId: id, confidence: conf(a.confidence) } : null;
    })
    .filter((a) => a && a.foodId !== foodId)
    .slice(0, RECOGNITION.maxAlternatives);

  if (!foodId) return { unsure: true, alternatives: alternatives };

  return {
    foodId: foodId,
    confidence: confidence,
    alternatives: alternatives
  };
}
