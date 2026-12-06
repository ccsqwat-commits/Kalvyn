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
   'timeout' | 'bad' | 'empty' when the call fails, and .diag = { model, status,
   body } so the screen can show what actually happened instead of a shrug.

   The key comes from Settings and is kept in localStorage on this phone. It is
   never written into a file, so the repo stays clean. Nothing here invents a
   number: a confidence exists only if the model sent one.
   ========================================================================== */

const RECOGNITION = {
  models: ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.6-flash'],
  api: 'https://generativelanguage.googleapis.com/v1beta/models/',
  timeoutMs: 45000,          // the body is about 100 KB, not megabytes
  maxOutputTokens: 4096,     // thinking tokens come out of this budget
  thinking: 'low',           // a dish pick needs no reasoning; null if refused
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

function buildBody(prompt, mime, data, thinking) {
  const cfg = {
    temperature: 0.1,
    responseMimeType: 'application/json',
    maxOutputTokens: RECOGNITION.maxOutputTokens
  };
  if (thinking) cfg.thinkingLevel = thinking;
  return {
    contents: [{ role: 'user', parts: [{ text: prompt }, { inlineData: { mimeType: mime, data: data } }] }],
    generationConfig: cfg
  };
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

function fail(code, message, status, diag) {
  const e = new Error(message || code);
  e.code = code;
  if (status) e.status = status;
  if (diag) e.diag = diag;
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

  if (res.ok) return { data: await res.json(), model: model };

  let detail = '';
  try { detail = (await res.text() || '').slice(0, 400); } catch (e) { detail = ''; }
  const diag = { model: model, status: res.status, body: detail };

  if (res.status === 400 && /thinking/i.test(detail)) {
    throw fail('thinking', 'this model does not take a thinking setting', 400, diag);
  }
  if (res.status === 404) throw fail('model', 'model not found: ' + model, 404, diag);
  if (res.status === 429) throw fail('quota', 'too many requests', 429, diag);
  if (res.status === 400 || res.status === 401 || res.status === 403) {
    if (/API key|api_key|credential|permission|PERMISSION|UNAUTHENTICATED/i.test(detail)) {
      throw fail('key', 'the key was refused', res.status, diag);
    }
    throw fail('bad', 'the request was refused', res.status, diag);
  }
  throw fail('server', 'the model answered ' + res.status, res.status, diag);
}

/* ---------------------------------------------------------------- main -- */

async function recognizePlate(imageDataUrl, foods) {
  const key = geminiKey();
  if (!key) return null;

  const list = Array.isArray(foods) ? foods : [];
  if (!list.length) return null;

  const m = String(imageDataUrl || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  if (!m) throw fail('bad', 'no image to send', 0, { body: 'the image was not a data URL' });

  const prompt = buildPrompt(list);

  // Each model is tried with the thinking setting first, then without it: some
  // models refuse the field, and a dish pick does not need reasoning anyway.
  const plans = [];
  RECOGNITION.models.forEach((model) => {
    if (RECOGNITION.thinking) plans.push({ model: model, thinking: RECOGNITION.thinking });
    plans.push({ model: model, thinking: null });
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RECOGNITION.timeoutMs);

  let data = null;
  let usedModel = '';
  let last = null;

  try {
    for (const plan of plans) {
      if (plan.thinking && !RECOGNITION.thinking) continue;
      let out = null;
      try {
        out = await callModel(plan.model, key, buildBody(prompt, m[1], m[2], plan.thinking), controller.signal);
      } catch (e) {
        last = e;
        if (e.code === 'thinking') { RECOGNITION.thinking = null; continue; }
        if (e.code === 'model') continue;
        if (e.code === 'bad' || e.code === 'empty') continue;
        throw e;
      }
      if (!out) continue;

      const cand = (out.data.candidates && out.data.candidates[0]) || null;
      const parts = (cand && cand.content && cand.content.parts) || [];
      const text = parts.map((p) => p.text || '').join('');
      const json = readJson(text);

      if (!json) {
        // An answer with no text is what a starved token budget looks like: the
        // model spent it thinking and stopped. Keep the reason, try the next plan.
        const finish = (cand && cand.finishReason) || 'none';
        last = fail('empty', 'no JSON in the answer', 200, {
          model: out.model,
          body: (text ? text.slice(0, 120) : '(empty answer)') + ' finish=' + finish
        });
        continue;
      }

      data = json;
      usedModel = out.model;
      break;
    }

    if (!data) throw last || fail('empty', 'no model answered', 0, {});
  } catch (e) {
    if (e.name === 'AbortError') throw fail('timeout', 'the model took too long', 0, { model: usedModel, body: 'aborted after ' + Math.round(RECOGNITION.timeoutMs / 1000) + 's' });
    if (e instanceof TypeError) throw fail('network', 'no connection', 0, { body: String(e.message || '').slice(0, 120) });
    throw e;
  } finally {
    clearTimeout(timer);
  }

  const foodId = pickId(data.foodId, list);
  const confidence = conf(data.confidence);

  const alternatives = (Array.isArray(data.alternatives) ? data.alternatives : [])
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
    alternatives: alternatives,
    model: usedModel
  };
}
