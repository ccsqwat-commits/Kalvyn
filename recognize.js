/* ==========================================================================
   Kalorie — photo recognition
   --------------------------------------------------------------------------
   The app calls ONE function:  recognizePlate(imageDataUrl, foods)

   It returns:
     {
       foodId: 'ful-egg',
       confidence: 0.92,                  // 0..1
       alternatives: [{ foodId, confidence }, ...],
       demo: true                          // true = no AI was used
     }

   ==========================================================================
   >>> THIS IS THE ONLY PLACE A REAL AI CALL GOES. <<<
   ==========================================================================
   Right now the app runs in DEMO mode: it picks a plausible dish from the
   local list in foods.js. No network request is made, and every screen that
   shows a result also shows a DEMO pill, so it never pretends to be real.

   When you have a key, do NOT paste it into this file if the repo is public:
   anyone can read it. Put a tiny proxy in front (a free Cloudflare Worker is
   enough) that holds the key and returns JSON like the shape above, then:

       RECOGNITION.mode = 'live';
       RECOGNITION.endpoint = 'https://your-worker.workers.dev/recognize';

   Nothing else in the app changes.
   ========================================================================== */

const RECOGNITION = {
  mode: 'demo',        // 'demo' | 'live'
  endpoint: '',        // your proxy URL when mode is 'live'
  timeoutMs: 20000
};

/* ------------------------------------------------------------------ demo -- */

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function recognizeDemo(imageDataUrl, foods) {
  // A photo always lands on the same dish, so the demo feels consistent.
  const sample = imageDataUrl.slice(0, 4096) + '|' + imageDataUrl.length;

  // ?dish=koshari in the URL forces a dish — handy for trying the flow.
  const forced = new URLSearchParams(location.search).get('dish');
  if (forced && foods.some((f) => f.id === forced)) {
    await sleep(1400);
    return {
      foodId: forced,
      confidence: 0.96,
      alternatives: pickAlternatives(foods, forced, 2, 0.42),
      demo: true
    };
  }

  const candidates = foods.filter((f) => f.photo);
  const h = hashString(sample);
  const chosen = candidates[h % candidates.length];

  await sleep(1200 + (h % 600));

  return {
    foodId: chosen.id,
    confidence: 0.86 + (h % 9) / 100,
    alternatives: pickAlternatives(candidates, chosen.id, 2, 0.38),
    demo: true
  };
}

function pickAlternatives(list, excludeId, count, base) {
  const out = [];
  const rest = list.filter((f) => f.id !== excludeId);
  if (!rest.length) return out;
  const start = hashString(excludeId) % rest.length;
  for (let i = 0; i < count && i < rest.length; i++) {
    out.push({
      foodId: rest[(start + i) % rest.length].id,
      confidence: Math.max(0.05, base - i * 0.07)
    });
  }
  return out;
}

/* ------------------------------------------------------------------ live -- */

async function recognizeLive(imageDataUrl, foods) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RECOGNITION.timeoutMs);

  try {
    const res = await fetch(RECOGNITION.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: imageDataUrl, language: document.documentElement.lang }),
      signal: controller.signal
    });
    if (!res.ok) throw new Error('Recognition failed (' + res.status + ')');
    const data = await res.json();

    // The proxy may answer with a dish name instead of an id.
    let foodId = data.foodId || null;
    if (!foodId && data.name) {
      const q = String(data.name).toLowerCase();
      const match = foods.find(
        (f) => f.id === q || f.en.toLowerCase() === q || f.ar === data.name
      );
      foodId = match ? match.id : null;
    }
    if (!foodId || !foods.some((f) => f.id === foodId)) {
      throw new Error('The model did not return a dish from the list');
    }

    return {
      foodId,
      confidence: typeof data.confidence === 'number' ? data.confidence : 0.8,
      alternatives: Array.isArray(data.alternatives) ? data.alternatives : [],
      demo: false
    };
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ main -- */

async function recognizePlate(imageDataUrl, foods) {
  if (RECOGNITION.mode === 'live' && RECOGNITION.endpoint) {
    return recognizeLive(imageDataUrl, foods);
  }
  return recognizeDemo(imageDataUrl, foods);
}
