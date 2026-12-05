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

## The files

| File | What it is |
|---|---|
| `index.html` | the screens |
| `styles.css` | all the design |
| `app.js` | the logic: log, totals, progress, language, theme, settings |
| `foods.js` | the food database — 75 dishes, per 100 g and real portion weights |
| `recognize.js` | the photo recognition, one function, demo today |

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
- Settings: English or Arabic (Egyptian, RTL), theme (Auto / Light / Night), daily calories and the three macro targets, goal, and erasing data.
- Everything is saved in `localStorage` under `kalorie.v1`. Closing the browser does not lose the day.
- The food list: 75 dishes (Egyptian, Gulf, Levantine, plus a few basics) with per-100 g values and portion weights.

## What is NOT real yet

**The photo recognition.** It is a demo. `recognizePlate()` in `recognize.js` picks a plausible dish from `foods.js` using a hash of the photo — the same photo always gives the same dish. No network call, no AI. The result screen says **DEMO** next to the match badge, and the camera screen says it too.

To make it real you need a vision API (OpenAI, Gemini, or any model that accepts an image) and a little money for the calls. There is exactly one place to change: `RECOGNITION` at the top of `recognize.js`.

**Do not put the API key in this repo.** GitHub Pages is public; anyone can read the key and spend your credit. Put a tiny proxy in front (a free Cloudflare Worker is enough), keep the key there, and point `RECOGNITION.endpoint` at it. The worker sends the image to the model and returns:

```json
{ "foodId": "koshari", "confidence": 0.91, "alternatives": [{ "foodId": "mahshi", "confidence": 0.4 }] }
```

Then set `mode: 'live'`. The rest of the app does not change. If the call fails, the app opens the dish picker so the user is never stuck.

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

`per100` is per 100 grams, cooked. `portions` are real weights in grams: `plate`, `half`, `spoon` (a heaped tablespoon), `loaf` (one baladi loaf). Leave a key out and its chip disappears. `photo: true` means the demo recognizer may return that dish.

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

No analytics, no account, no server. The photo never leaves the phone while recognition is in demo mode. When you switch to a real API, the photo goes to your proxy and the model — say that in the app's settings when the time comes.
