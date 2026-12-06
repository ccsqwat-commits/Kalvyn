# kalvyn

صوّر طبقك، والتطبيق يحسب السعرات والبروتين والكارب والدهون. أكل مصري وخليجي وعربي، مش أكل أجنبي.
Photo your plate, get calories and macros. Egyptian, Gulf and Arab dishes first.

**Know what you eat. / اعرف بتاكل إيه**

---

## What this is

A small web app: plain HTML, CSS and JavaScript. No build step, no server, no account.
Open `index.html` and it runs. Everything you log stays in the phone's browser storage.

Five screens: Home, Camera, Result/edit, Progress, Settings. English and Egyptian Arabic (RTL).

## The brand

| | |
|---|---|
| Night | `#11151C` — text, the dark surfaces, the camera screen |
| Bone | `#F5F1E8` — the ground, the default light theme |
| Ember | `#FF5B3A` — calories, the main action colour, the slice in the logo |
| Violet | `#6A4DFF` — protein |
| Sun | `#FFB938` — carbs |
| Mint | `#2FD3A5` — fat |

Type: **Outfit** for Latin (700 headings and numbers, 500 body), **Cairo** for Arabic
(800 headings, 600 body). Both are free Google Fonts, loaded from the CDN in `index.html`.

The logo is drawn as SVG inside `index.html`, so it stays sharp at any size and needs no
image file: the mark is a plate cut into four wedges (one for calories, three for the
macros) and the wordmark's `v` is an Ember slice. The same mark is the favicon and the
apple-touch-icon. To change the logo, edit the `<svg class="brand-mark">` block and the
two `<link rel="icon">` / `<link rel="apple-touch-icon">` tags in `index.html`.

The palette lives in one place: the `:root` block at the top of `styles.css`. Change a hex
there and it changes everywhere.

## Light and night

The app has two themes, and both are the same identity: night is not a second palette, it is
the same one on his base colour.

- **Light** is the default: Bone ground, white cards, Night text.
- **Night** is Night ground, cards one step up (`#1A1F27`), Bone text. Ember, Violet, Sun and
  Mint keep their exact brand values; the three macro hues lift one step for small text and
  bars so they stay readable on the dark card.

**Settings → Theme** has three choices: **Auto**, **Light**, **Night**. Auto follows the
phone's own light/dark setting and switches with it, without a reload. The choice is saved in
`localStorage` with the rest of the settings.

The camera screen, the result photo area and the splash are Night in both themes on purpose:
they are the dark surfaces of the design, and they do not flip.

Everything that moves between themes is a token in the `:root` and `[data-theme="night"]`
blocks at the top of `styles.css`: `--ground`, `--surface`, `--surface-2`, `--sheet`,
`--text`, `--muted`, `--line`, `--tint`, the three `--*-ink` and `--*-bar` values, the shadows
and the chart colours. Add a colour to a new component through a token, never a hex, or it
will be wrong in one of the two themes.

### The intro

The first open of a session plays a 1.75s intro on the Night ground: the mark fades up, the
three knife cuts draw in turn (180ms, 300ms, 420ms, 440ms each), the wordmark settles at 800ms
and the tagline at 950ms, then the whole overlay fades out from 1380ms. It is pure CSS under
**Splash** in `styles.css`; the gate is the short inline script right after the overlay in
`index.html`.

- It plays once per session, remembered in `sessionStorage` as `kalvyn.intro`.
- `prefers-reduced-motion: reduce` skips it entirely, so the app is already there on first paint.
- It cannot block the app: the overlay takes no pointer events, it fades itself out in CSS even
  if the script never runs, and a 2.2s timer removes it from the DOM whatever happens.
- The tagline follows the language through `data-i18n="tagline"`; the wordmark stays LTR in both.

## First run: the onboarding

The first time the app opens it asks five things, then shows the plan it worked out.

1. A name if you want one, male or female, and age. The name is optional: leave it empty and
   Profile says "You" (Arabic: "انت"). A long name wraps to two lines and a Latin name keeps its
   own direction inside the Arabic layout.
2. Height and weight.
3. Goal: lose fat, stay the same, or build muscle, and how fast.
4. Activity level for a normal day (not the gym), and how many days a week you train.
5. The training split for that number of days. At four days you pick the shape.

Then the result: the calories, the three macros, one line saying what it means in real life, and
the split as days. **Start** saves it and opens Home.

**The maths.** Mifflin-St Jeor for the resting rate:

- men: `10 x weight + 6.25 x height - 5 x age + 5`
- women: `10 x weight + 6.25 x height - 5 x age - 161`

Times an activity multiplier (1.2 sitting, 1.375 light, 1.55 moderate, 1.725 very, 1.9 extremely)
that is maintenance. A kilo of fat is about 7,700 kcal, so the rate you picked becomes a daily
deficit or surplus. Protein is 2.0 g per kilo, fat 0.9 g per kilo, and carbs take the calories
that are left, so the four numbers always add up to the target. At the far end of the range a
very heavy person on a steep deficit would have no carbs left, so protein is capped at 40% of the
calories and fat at 35%. The caps never touch anyone in the normal range.

All of it is `computePlan()` in `app.js`. Nothing is a lookup table: change a number and every
figure moves with it.

**Skipping it.** No answers means the app keeps the defaults it ships with: 2,000 kcal and
150 / 220 / 65.

**Changing it later.** Profile, then **Edit my data**, runs the same five steps again, filled in
with what you already answered.

## The splits

| Days | Split |
|---|---|
| 2 | full body |
| 3 | full body |
| 4 | upper / lower, anterior / posterior, or torso / limbs, you pick |
| 5 | push pull legs plus upper / lower |
| 6 | push pull legs twice |

The splits are data in `SPLITS` in `app.js`, so changing one is editing a list, not the layout.
They show on the last step, on the result, and on Profile.

## Profile and Settings

The fourth tab is **Profile**: your photo, the name you typed on step 1, your weight, height and age, your goal, the
plan with calories and the three macros, your training split, and one button to edit your data.
The gear at the top right opens **Settings**, which keeps the language, the theme, the units, the
daily targets (tap any of them to change it by hand) and the data actions.

## The files

| File | What it is |
|---|---|
| `index.html` | the screens |
| `styles.css` | all the design |
| `app.js` | the logic: the plan maths, the log, totals, progress, language, theme, settings |
| `foods.js` | the food database — 113 dishes, per 100 g and real portion weights |
| `recognize.js` | the photo recognition: one function that asks Gemini with his own key, and returns nothing when no key is saved |

## Put it on GitHub Pages

1. In your repo, press **Add file → Create new file**.
2. Name it `index.html`, paste the contents of `index.html`, commit.
3. Do the same for `styles.css`, `app.js`, `foods.js`, `recognize.js`.
4. **Settings → Pages → Source: Deploy from a branch → main / (root) → Save.**
5. Wait a minute, open `https://<your-name>.github.io/<repo>/`.

Same way you already host your other site. On the phone: Chrome menu → **Add to Home screen**.

## What works today

- Photo from the camera or the gallery, then a result screen with the dish, grams, portion chips and the oil question. Calories and macros recalculate live as you change anything.
- The day's log: Home shows kcal left, the three macro bars and today's meals. Diary lists them and lets you delete or edit.
- Progress: week / month / year / all, average per day, the chart, macro averages and a coach line.
- Onboarding on the first open: five questions, then real targets computed from them. The answers are saved, so Profile and Settings read the same numbers.
- Profile: the person, the goal, the plan and the training split in one page. Settings sits behind the gear in its header: English or Arabic (Egyptian, RTL), theme (Auto / Light / Night), the daily targets (editable by hand), and erasing data.
- Everything is saved in `localStorage` under `kalorie.v1`. Closing the browser does not lose the day.
- The food list: 113 dishes (80 Egyptian, plus Gulf, Levantine and a few basics) with per-100 g values and portion weights. Search ignores hamza, taa marbuta, alef maqsura and diacritics, so مسقعه finds مسقعة and كشرى finds كشري.
- His own food: from any dish search, **ضيف أكل** takes a name, the calories for one plate and the weight of that plate, and keeps it on the phone. His foods show in the list with a small "mine" tag, and can be deleted from the same row.
- Photo recognition: with a Gemini key saved, the photo comes back named, weighed and counted. The model names the dish in Egyptian Arabic, estimates how much is on the plate, and the calories follow. The other guesses sit one tap away for a correction.

## Photo recognition (v7)

The app can name the dish from the photo by itself. It needs one thing: a free Gemini API key, kept
on the phone and pasted in **Settings → التعرّف على الصورة**.

**How it works.** `app.js` decodes the photo once, resizes it to a 512 px long edge as a JPEG, and
`recognize.js` posts that same image to

```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
x-goog-api-key: <his key>
```

asking for JSON only:

```json
{ "dish": "كشري", "kcal100": 165, "protein100": 5.5, "carbs100": 31, "fat100": 1.8,
  "portionGrams": 400, "confidence": 0.87,
  "alternatives": [{ "dish": "مكرونة بالصوص", "confidence": 0.05 }] }
```

No dish list goes out. The model is free to name anything it sees, so nothing limits what he can
photograph, and the request stays small (a 30 KB image and one short prompt). The name comes back in
Egyptian Arabic, with the weight of what is in the frame and the calories that follow from it.

**The list is the source of trust, not a cage.** After the answer arrives, `app.js` matches the name
against `foods.js`, ignoring hamza, taa marbuta and diacritics the way search does. If it matches, the
dish's per-100 g values come from the list, and nothing on screen calls them an estimate. If it does
not match, the model's own numbers are used and the screen says **تقدير** next to the name, with the
sentence "الأرقام دي تقدير الموديل للطبق، مش من قايمة الأكل" in the details sheet. The weight of the
portion is always the model's estimate, so the grams card carries a quiet **تقدير** under the number.
Two different claims, marked separately, because they are not the same kind of number. The result
screen stays one clean column: the log bar is fixed over it, so the content carries a bottom padding
equal to the bar plus a margin, and on a 390x844 phone the oil row ends 16 px above the bar.

**The weight.** The prompt earns the number instead of guessing it: name the vessel first (plate,
bowl, tagine, foil tray, hand) because that sets the scale, use whatever else is in frame as a ruler
(a baladi loaf, cutlery, a can), judge how full the vessel is and how high the food sits, think in
Egyptian portions (a plate of كشري is about 400 g, a plate of رز about 250 g), weigh what is left if
part of the plate is eaten, and give one number, never a range. The grams control opens on that
number, so the + and - start from the plate in the photo instead of a fixed 400 g.

**Which model.** `gemini-3.5-flash-lite` opens: naming a dish wants the lowest latency there is, and
a wrong dish in three seconds beats a right one in twenty. One heavier model sits behind it as a
second chance, not as the opener: `gemini-3.8-flash`, then `gemini-flash-latest`, then
`gemini-3.6-flash`. Slices are 9 s, 8 s, 8 s, 6 s inside a 32 s ceiling. The call is the plain
non-streaming `:generateContent`, so there is no open stream to wait on, and the payload is a 512 px
JPEG, about 17 KB with the prompt.

**No thinking field.** The body carries the image, the prompt, `temperature: 0.1` and
`maxOutputTokens: 900`, and nothing else. A thinking switch was there and is gone: the field name for
this call could not be confirmed against the current API docs, and a switch that is quietly ignored
looks exactly like one that works. Instead `usageMetadata` is read on every answer, and the tokens
spent on thinking are shown as a fact: the details sheet prints `model · tokens in+out · thoughts n`,
and the failure line prints the same numbers. If thoughts are large, the model is reasoning and that
is the clock; if they are zero, the slowness is the network or the model itself.

**A busy Google is not a broken app.** A 500, 502, 503, 504 or 529 means the model is overloaded,
which is temporary, so the chain moves to the next model instead of giving up. If every model is busy
the screen says "جوجل مشغولة دلوقتي، جرّب بعد شوية." instead of showing a raw status.

**When it fails, it says why.** Under the failure sentence there is one small grey line, and it only
appears when something goes wrong: the model that was answering, what came back (a status, a timeout,
an empty answer), the first 120 characters of the reply, and how long each model was given before it
was dropped. A screenshot of that line is enough to tell which part broke.

**When it is unsure.** If the photo does not clearly show a dish, the model answers with an empty
`dish` and a low confidence. The app then says "مش متأكد من الطبق ده" and shows its two closest
guesses as chips. It never invents a percentage: no number from the model, no badge on the screen.

**Correcting it.** Tap the dish name, or the **غيّر الطبق** chip on the photo. The change sheet opens
with the model's other guesses at the top and the full list under them. Picking one swaps the dish
and recalculates the calories, and the grams and the oil stay where he put them.

**Without a key** the app is exactly v6: the photo, then "ايه الطبق ده؟" and the list. The camera
screen says which of the two modes it is in, so nothing pretends.

**When the call fails** (refused key, no connection, quota, a model that does not answer, an answer
that is not JSON) the photo stays, one short sentence says what happened, with the HTTP status when
there is one, and the dish list opens under it. Nothing breaks and nothing is guessed. The whole
chain is given 32 seconds, and the overlay says "بقرا الطبق..." and then "لسه بقرا، النت بطيء شوية..." so a
slow connection never looks like a dead screen.

**When the photo itself cannot be read** (a HEIC file from the system camera is the usual case) the
browser cannot decode it, so nothing is sent and nothing broken is shown: one message asks him to
shoot with the red button inside the app, or to set the phone camera to JPEG.

### Sharing it with other people: the Worker

Handing your key to someone else's phone is a bad idea. If other people will use the app, put the
key on a Cloudflare Worker instead and let the app talk to that. `worker.js` next to this README is
the whole thing: **Workers & Pages → Create → Worker → Edit code**, paste it, then add
`GEMINI_API_KEY` as a **Secret** (Settings → Variables and Secrets). The dashboard does work from a
phone browser, but it is cramped; a laptop is much easier.

Then in `recognize.js`, point the request at the worker instead of Google:

```js
const res = await fetch('https://kalvyn.<your-name>.workers.dev/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ model: model, payload: body }),
  signal: signal
});
```

and drop the key row from Settings. The worker adds the key itself, allows only the Pages origin,
and only forwards the model names in its own allow-list.

Barcode and Label tabs are honest placeholders: they say they are not in this version.

## Editing the food list

Open `foods.js`. Copy one block, change the numbers, save:

```js
{
  id: 'molokhia', en: 'Molokhia', ar: 'ملوخية', cuisine: 'egypt',
  per100: { kcal: 95, p: 5, c: 6, f: 5.5 },
  portions: { plate: 250, half: 125, spoon: 40 }, photo: true
}
```

`per100` is per 100 grams, cooked. `portions` are real weights in grams: `plate`, `half`, `spoon` (a heaped tablespoon), `loaf` (one baladi loaf). Leave a key out and its chip disappears.

You do not have to edit this file to add a dish any more: **ضيف أكل** inside the app does the same thing and saves it on the phone. Use the file for dishes everyone should get.

The values are typical home-cooking averages, not lab measurements. The oil setting moves them: no oil −36 kcal and −4 g fat per 100 g, lots of oil +63 kcal and +7 g fat.

## Trying it with data

`?seed=demo` on the URL fills the last seven days with sample meals so the chart and the ring are not empty. It never overwrites a day that already has meals. **Settings → Erase all data** clears it.

## About an Android APK

Straight answer: this build is a website, and an installable APK cannot be produced from here — it needs the Android SDK, Java and Gradle, and a signed package.

What is realistic, in order:

1. **Today:** "Add to Home screen" in Chrome. It opens full screen, has its own icon, and works offline for the shell. For a calorie app that is enough.
2. **If you want a real APK without a computer:** add a web app manifest and a service worker (I can write them), then use **PWABuilder** (pwabuilder.com) in the phone browser. It packages the hosted site into a Trusted Web Activity APK and gives you the file to install. Android will warn about installing outside the Play Store; that is normal.
3. **Play Store:** a Google Play developer account is a one-time $25, plus review. Not needed now.

So: not an APK today, but a free path to one later, and nothing in this code blocks it.

## Privacy

No analytics, no account, no server of mine. With no key saved, nothing leaves the phone. Once a key is saved, the photo of the plate goes to Google's Gemini API to be identified, and nothing else does. The log, the plan and the key stay in `localStorage` on that phone. Google's free tier uses that traffic to improve their products; the paid tier does not.
