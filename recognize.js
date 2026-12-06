/* ==========================================================================
   Kalvyn — photo recognition
   --------------------------------------------------------------------------
   One function is called from app.js:   await recognizePlate(imageDataUrl)

   The model does the whole job in one answer: it names the dish in Egyptian
   Arabic, estimates the weight of what is in the frame, and gives the calories
   and macros that follow. No dish list is sent, so nothing limits what he can
   photograph, and the request stays small.

   It returns:
     null     no key saved: nothing to ask, the app shows the dish list
     {        the model named a dish
       dish, per100: { kcal, p, c, f }, portionGrams, confidence, alternatives
     }
     { unsure: true, alternatives }   it cannot name what it sees

   Matching against the dish list happens in app.js, on this side: the list's
   numbers are the ones we trust, and they win whenever the name matches. The
   model's own numbers are only used when nothing matches, and the screen says
   so.

   It throws an Error with .code = 'key' | 'quota' | 'network' | 'server' |
   'timeout' | 'bad' | 'empty', and .diag = { model, status, body } so the
   screen can say what actually happened instead of a shrug.

   The body is deliberately plain: contents, an image, a short prompt, and a
   small output cap. No JSON mode, no safety settings, nothing a model could
   refuse. Thinking is held down inside generationConfig, which is where the
   API documents it, and if a model refuses that field the same request is
   sent once more without it. Each model gets its own short slice of time, so
   one slow model is abandoned instead of eating the whole wait.

   The key comes from Settings and is kept in localStorage on this phone. It is
   never written into a file, so the repo stays clean. Nothing here invents a
   number: every value is either the model's or the list's.
   ========================================================================== */

const RECOGNITION = {
  // Fastest first. Each entry gets its own abort window in milliseconds.
  models: [
    { id: 'gemini-flash-latest', ms: 20000 },
    { id: 'gemini-3.8-flash', ms: 14000 },
    { id: 'gemini-3.5-flash-lite', ms: 10000 },
    { id: 'gemini-3.6-flash', ms: 8000 }
  ],
  api: 'https://generativelanguage.googleapis.com/v1beta/models/',
  deadlineMs: 36000,      // hard ceiling for the whole chain
  maxOutputTokens: 900,   // a name, six numbers and two guesses: room to spare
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

function buildPrompt() {
  return [
    'A photo of food, taken on a phone in Egypt.',
    'Say what the food is, and how much of it is in the frame.',
    '',
    'How to get the weight right, in this order:',
    '1. Name the vessel first: a dinner plate, a soup bowl, a tagine, a foil tray, a plastic container, or a hand. Its size is what sets the scale.',
    '2. Use anything else in frame as a ruler: a baladi loaf, a fork or spoon, a can, a phone, a hand.',
    '3. Judge how full the vessel is and how high the food sits, then give the weight of everything in the frame.',
    '4. Think in Egyptian portions, not generic ones. A full plate of كشري is about 400 g, a plate of رز about 250 g, a bowl of ملوخية about 250 g, one baladi loaf about 90 g. Use these as a feel for scale, then judge the plate in front of you.',
    '5. One number: your single best estimate in grams. No range, no "about".',
    '6. If part of the plate is eaten, weigh what is left, not the full plate.',
    '',
    'The food itself:',
    'A. dish: the food as specific as the photo allows, in Egyptian Arabic, the way a person from Alexandria would say it. "كشري", "محشي ورق عنب", "فراخ مشوية", "طاجن كوسة بالبشاميل". Not the meal, not the cuisine.',
    'B. kcal100, protein100, carbs100, fat100: per 100 grams of this food cooked the way it looks, counting the oil and fat you can see.',
    'C. confidence: your honest probability from 0 to 1 that the name is right.',
    'D. If there is no food you can name, set dish to "" and confidence below 0.3. Never invent a dish to be helpful.',
    'E. alternatives: up to 2 other names for the same food, most likely first. Empty if nothing else fits.',
    '',
    'JSON only, no text around it:',
    '{"dish":"<name in Arabic>","kcal100":0,"protein100":0,"carbs100":0,"fat100":0,"portionGrams":0,"confidence":0.0,"alternatives":[{"dish":"<name>","confidence":0.0}]}'
  ].join('\n');
}

/* Two bodies for the same request: the plain one, and one that asks for little
   thinking. If a model refuses the second, the first is what it gets. */
function buildBodies(mime, data) {
  const contents = [{ role: 'user', parts: [{ text: buildPrompt() }, { inlineData: { mimeType: mime, data: data } }] }];
  const plain = {
    contents: contents,
    generationConfig: { temperature: 0.1, maxOutputTokens: RECOGNITION.maxOutputTokens }
  };
  const quiet = {
    contents: contents,
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: RECOGNITION.maxOutputTokens,
      thinkingConfig: { thinkingLevel: 'low' }
    }
  };
  return { quiet: quiet, plain: plain };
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

/* A number inside a sane range, or null. Never a guess, never a default. */
function num(v, lo, hi) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  if (!isFinite(n) || n < lo || n > hi) return null;
  return Math.round(n * 10) / 10;
}

function firstOf(a, b) {
  if (a !== null && a !== undefined && a !== '') return a;
  return b;
}

function cleanName(v) {
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 60);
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

/* One model, one slice of time. The second body is only used when the model
   says it does not know the thinking field; the clock never restarts. */
async function askOne(plan, key, bodies, signal) {
  try {
    return await callModel(plan.id, key, bodies.quiet, signal);
  } catch (e) {
    const refusedThinking = e.code === 'bad' && /thinking/i.test((e.diag && e.diag.body) || '');
    if (!refusedThinking) throw e;
    return await callModel(plan.id, key, bodies.plain, signal);
  }
}

/* ---------------------------------------------------------------- main -- */

async function recognizePlate(imageDataUrl) {
  const key = geminiKey();
  if (!key) return null;

  const m = String(imageDataUrl || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  if (!m) throw fail('bad', 'no image to send', 0, { body: 'the image was not a data URL' });

  const bodies = buildBodies(m[1], m[2]);
  const started = Date.now();
  const trail = [];          // every model tried, and what it cost
  let last = null;

  for (const plan of RECOGNITION.models) {
    const left = RECOGNITION.deadlineMs - (Date.now() - started);
    if (left < 3000) break;

    const slice = Math.min(plan.ms, left);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), slice);
    const t0 = Date.now();

    try {
      const out = await askOne(plan, key, bodies, controller.signal);
      const cand = (out.data.candidates && out.data.candidates[0]) || null;
      const parts = (cand && cand.content && cand.content.parts) || [];
      const text = parts.map((p) => p.text || '').join('');
      const json = readJson(text);

      if (!json) {
        const finish = (cand && cand.finishReason) || 'none';
        trail.push(out.model + ' empty/' + finish);
        last = fail('empty', 'no JSON in the answer', 200, {
          model: out.model,
          body: (text ? text.slice(0, 120) : '(empty answer)') + ' finish=' + finish
        });
        continue;
      }

      const dish = cleanName(firstOf(json.dish, json.name));
      const kcal = num(firstOf(json.kcal100, json.kcal), 0, 900);
      const protein = num(firstOf(json.protein100, json.protein), 0, 100);
      const carbs = num(firstOf(json.carbs100, json.carbs), 0, 100);
      const fat = num(firstOf(json.fat100, json.fat), 0, 100);
      const portion = num(firstOf(json.portionGrams, json.portion), 10, 2000);
      const confidence = conf(json.confidence);
      const alternatives = (Array.isArray(json.alternatives) ? json.alternatives : [])
        .map((a) => ({ dish: cleanName(a && firstOf(a.dish, a.name)), confidence: conf(a && a.confidence) }))
        .filter((a) => a.dish && a.dish !== dish)
        .slice(0, RECOGNITION.maxAlternatives);

      // It looked and could not name it: that is an answer, not a failure.
      // The app says so and puts the list in front of him.
      if (!dish) return { unsure: true, model: out.model, alternatives: alternatives };

      // A name with no numbers behind it is no use: the next model tries.
      if (kcal === null || protein === null || carbs === null || fat === null) {
        trail.push(out.model + ' no-numbers');
        last = fail('empty', 'no usable dish in the answer', 200, {
          model: out.model,
          body: (text || '(empty answer)').replace(/\s+/g, ' ').slice(0, 120)
        });
        continue;
      }

      // It saw something but is not sure: the guesses go one tap away.
      if (confidence !== null && confidence < 0.3) {
        return {
          unsure: true,
          model: out.model,
          alternatives: [{ dish: dish, confidence: confidence }].concat(alternatives).slice(0, RECOGNITION.maxAlternatives)
        };
      }

      return {
        dish: dish,
        per100: { kcal: kcal, p: protein, c: carbs, f: fat },
        portionGrams: portion,
        confidence: confidence,
        alternatives: alternatives,
        model: out.model
      };

    } catch (e) {
      if (e.name === 'AbortError') {
        // No answer at all inside this model's slice. The trail says how long
        // each one waited: 15000 means it hung, a few hundred means it never left.
        const waited = Date.now() - t0;
        trail.push(plan.id + ' ' + waited + 'ms');
        last = fail('timeout', 'no answer in time', 0, {
          model: plan.id,
          body: 'no answer in ' + waited + 'ms'
        });
        continue;
      }
      if (!e.code) {
        trail.push(plan.id + ' offline');
        last = fail('network', 'no connection', 0, {
          model: plan.id,
          body: String((e && e.message) || 'the request did not go out').slice(0, 120)
        });
        continue;
      }
      if (e.code === 'model' || e.code === 'bad' || e.code === 'empty') {
        trail.push(plan.id + ' ' + (e.status || e.code));
        last = e;
        continue;
      }
      throw e;   // a refused key, a full quota or a server error ends the chain
    } finally {
      clearTimeout(timer);
    }
  }

  // Everything that was tried, in one short line the screen can show.
  if (last && last.diag && trail.length > 1) last.diag.body = trail.join(' \u00b7 ');
  throw last || fail('empty', 'no model answered', 0, {});
}
