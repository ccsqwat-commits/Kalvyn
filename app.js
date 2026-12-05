'use strict';

/* ==========================================================================
   Kalvyn — app logic
   Plain JavaScript, no build step, no server. Everything lives in localStorage.
   ========================================================================== */

const STORE_KEY = 'kalorie.v1';
const RING_LEN = 2 * Math.PI * 104;
const VIEWS = ['home', 'camera', 'result', 'progress', 'settings', 'diary'];

const DEFAULT_SETTINGS = {
  lang: 'en',
  theme: 'auto',   // auto | light | night
  kcal: 2000,
  protein: 150,
  carbs: 220,
  fat: 65,
  goal: 'build'
};

/* Cooking adjustment, per 100 g, against a lightly oiled home version. */
const OIL = {
  none:   { kcal: -36, fat: -4 },
  little: { kcal: 0,   fat: 0 },
  lots:   { kcal: 63,  fat: 7 }
};

const MACROS = [
  { key: 'protein', label: 'protein', cls: 'is-protein', bar: 'bar-protein', icon: 'beef' },
  { key: 'carbs',   label: 'carbs',   cls: 'is-carbs',   bar: 'bar-carbs',   icon: 'wheat' },
  { key: 'fat',     label: 'fat',     cls: 'is-fat',     bar: 'bar-fat',     icon: 'droplet' }
];

/* ------------------------------------------------------------------ text -- */

const I18N = {
  en: {
    tagline: 'Know what you eat.',
    addMeal: 'Add meal',
    greetingMorning: 'Good morning, Captain',
    greetingAfternoon: 'Good afternoon, Captain',
    greetingEvening: 'Good evening, Captain',
    kcalLeft: 'kcal left today',
    kcalOver: 'kcal over today',
    ofTarget: 'of {n}',
    protein: 'Protein', carbs: 'Carbs', fat: 'Fat',
    todaysMeals: "Today's meals",
    noMeals: 'Nothing logged yet',
    noMealsSub: 'Tap + and photograph your first plate',
    navHome: 'Home', navDiary: 'Diary', navProgress: 'Progress', navProfile: 'Profile',
    food: 'Food', barcode: 'Barcode', label: 'Label',
    analyzing: 'Analyzing...',
    camHint: 'Shoot from above, whole plate in frame',
    camEmpty: 'Camera preview is off',
    camEmptySub: 'Tap the red button to open your camera',
    demoNote: 'Demo: picks a dish from the local list — no AI key yet',
    backToPhoto: 'Back to photo',
    barcodeTitle: 'Barcode scanning is not in this version',
    barcodeText: 'The tab is here so the flow is ready. For now, photograph the plate from the Food tab.',
    labelTitle: 'Label reading is not in this version',
    labelText: 'Reading a label needs the same AI step as the plate photo. For now, log the dish from the Food tab.',
    match: '{n}% match',
    demoPill: 'DEMO',
    sampleMatch: 'Sample match',
    editName: 'Edit name',
    calories: 'Calories',
    gramsShort: 'g',
    portionPlate: '1 plate', portionHalf: '½ plate', portionSpoon: 'Spoon', portionLoaf: 'Loaf',
    cookedQ: 'How was it cooked?',
    oilNone: 'No oil', oilLittle: 'A little oil', oilLots: 'Lots / ghee',
    logMeal: 'Log meal', saveChanges: 'Save changes', details: 'Details',
    estimateNote: 'Estimates from typical home cooking. Adjust grams and oil to match your plate.',
    progressTitle: 'Progress',
    week: 'Week', month: 'Month', year: 'Year', all: 'All',
    avgKcal: 'avg kcal per day',
    underTarget: '{n} under target', overTarget: '{n} over target', onTarget: 'on target',
    noChart: 'No data yet',
    noChartSub: 'Log a few meals and the chart shows up here',
    daysLogged: '{n} days logged', dayLogged: '1 day logged',
    coachTitle: 'Coach',
    coachEmpty: 'Log a meal and I will start reading your week.',
    coachGood: 'Steady week, Captain. Protein is close to target. Keep it up.',
    coachHeavy: 'A heavy week. Try a smaller plate at dinner and watch the oil.',
    coachLight: 'You are eating well under target. Add protein, not empty carbs.',
    coachProtein: 'Calories are fine, protein is low. Add eggs, chicken or yogurt.',
    settingsTitle: 'Settings',
    language: 'Language',
    theme: 'Theme', themeAuto: 'Auto', themeLight: 'Light', themeNight: 'Night',
    dailyCalories: 'Daily calories', dailyProtein: 'Daily protein',
    dailyCarbs: 'Daily carbs', dailyFat: 'Daily fat',
    goal: 'Goal', goalLose: 'Lose fat', goalMaintain: 'Maintain', goalBuild: 'Build muscle',
    reminders: 'Reminders', soon: 'Coming soon',
    recognition: 'Photo recognition', recognitionDemo: 'Demo',
    resetToday: "Clear today's meals", resetAll: 'Erase all data',
    footnote: 'Everything is stored on this phone. No account, no server.',
    diaryTitle: 'Diary', totalToday: 'kcal today', diaryEmpty: 'Nothing logged today',
    logged: 'Logged · {kcal} kcal', saved: 'Updated', deleted: 'Deleted',
    changeDish: 'Change dish', searchDish: 'Search a dish', noResults: 'No dish found',
    cancel: 'Cancel', save: 'Save', reset: 'Erase',
    resetTodayQ: 'This clears every meal logged today. Sure?',
    resetAllQ: 'This clears every day and resets your settings. Sure?',
    detailsTitle: 'What is inside', per100: 'Per 100 g', portionWeights: 'Portion weights',
    sourceNote: 'Typical home-cooking averages, not lab data. Edit foods.js to change them.',
    oilNote: 'The oil setting moves fat and calories by about {kcal} kcal per 100 g.',
    mealBreakfast: 'Breakfast', mealLunch: 'Lunch', mealDinner: 'Dinner', mealSnack: 'Snack',
    altTitle: 'Other guesses', altsHint: 'The demo picks one dish. Change it if it is wrong.',
    deleteMeal: 'Delete this meal', startOver: 'Start over', more: 'Options',
    goalTitle: 'Your goal', targetTitle: 'Daily target',
    kcalUnit: 'kcal', today: 'Today',
    storageFull: 'Storage is full — clear some old days.',
    noFlash: 'This camera has no flash control'
  },
  ar: {
    tagline: 'اعرف بتاكل إيه',
    addMeal: 'ضيف وجبة',
    greetingMorning: 'صباح الخير يا كابتن',
    greetingAfternoon: 'مساء الخير يا كابتن',
    greetingEvening: 'مساء الخير يا كابتن',
    kcalLeft: 'سعرة فاضلة النهاردة',
    kcalOver: 'سعرة زيادة النهاردة',
    ofTarget: 'من {n}',
    protein: 'بروتين', carbs: 'كارب', fat: 'دهون',
    todaysMeals: 'أكل النهاردة',
    noMeals: 'لسه مفيش حاجة متسجلة',
    noMealsSub: 'دوس + وصوّر أول طبق',
    navHome: 'الرئيسية', navDiary: 'اليوميات', navProgress: 'التقدم', navProfile: 'حسابي',
    food: 'أكل', barcode: 'باركود', label: 'ملصق',
    analyzing: 'بيحلل...',
    camHint: 'صوّر من فوق والطبق كله في الكادر',
    camEmpty: 'الكاميرا لسه مقفولة',
    camEmptySub: 'دوس الزرار الأحمر وهيفتح كاميرا الموبايل',
    demoNote: 'تجريبي: بيختار طبق من القايمة المحلية — لسه مفيش مفتاح AI',
    backToPhoto: 'ارجع للصورة',
    barcodeTitle: 'الباركود لسه مش في النسخة دي',
    barcodeText: 'التاب موجود عشان يبقى فيه مكان للباركود بعدين. دلوقتي صوّر الطبق من تاب "أكل".',
    labelTitle: 'قراءة الملصق لسه مش في النسخة دي',
    labelText: 'قراءة الملصق محتاجة نفس خطوة الـ AI بتاعة الصورة. دلوقتي سجّل الطبق من تاب "أكل".',
    match: 'تطابق {n}%',
    demoPill: 'ديمو',
    sampleMatch: 'تطابق تجريبي',
    editName: 'تعديل الاسم',
    calories: 'سعرات',
    gramsShort: 'جم',
    portionPlate: 'طبق', portionHalf: 'نص طبق', portionSpoon: 'معلقة', portionLoaf: 'رغيف',
    cookedQ: 'إزاي اتطبخ؟',
    oilNone: 'من غير زيت', oilLittle: 'زيت خفيف', oilLots: 'كتير / سمنة',
    logMeal: 'سجّل الوجبة', saveChanges: 'احفظ التعديل', details: 'التفاصيل',
    estimateNote: 'تقديرات من الطبخ البيتي العادي. عدّل الجرامات والزيت على حسب طبقك.',
    progressTitle: 'التقدم',
    week: 'أسبوع', month: 'شهر', year: 'سنة', all: 'الكل',
    avgKcal: 'متوسط السعرات في اليوم',
    underTarget: 'أقل من الهدف بـ {n}', overTarget: 'أعلى من الهدف بـ {n}', onTarget: 'على الهدف',
    noChart: 'لسه مفيش بيانات',
    noChartSub: 'سجّل كام وجبة وهتشوف الرسم هنا',
    daysLogged: '{n} يوم متسجل', dayLogged: 'يوم واحد متسجل',
    coachTitle: 'الكوتش',
    coachEmpty: 'سجّل وجبة وأنا أبدأ أقرأ أسبوعك.',
    coachGood: 'أسبوع ثابت يا كابتن. البروتين قريب من الهدف. كمّل كده.',
    coachHeavy: 'أسبوع تقيل. جرّب طبق أصغر في العشا وخفّف الزيت.',
    coachLight: 'بتاكل أقل من الهدف بكتير. زوّد بروتين مش نشويات فاضية.',
    coachProtein: 'السعرات تمام، بس البروتين قليل. زوّد بيض أو فراخ أو زبادي.',
    settingsTitle: 'الإعدادات',
    language: 'اللغة',
    theme: 'المظهر', themeAuto: 'تلقائي', themeLight: 'نهاري', themeNight: 'ليلي',
    dailyCalories: 'سعرات اليوم', dailyProtein: 'بروتين يومي',
    dailyCarbs: 'كارب يومي', dailyFat: 'دهون يومي',
    goal: 'الهدف', goalLose: 'أخس', goalMaintain: 'حافظ على وزني', goalBuild: 'أبني عضل',
    reminders: 'تذكيرات', soon: 'قريبًا',
    recognition: 'التعرّف على الصورة', recognitionDemo: 'تجريبي',
    resetToday: 'امسح أكل النهاردة', resetAll: 'امسح كل البيانات',
    footnote: 'كل حاجة محفوظة على الموبايل. مفيش حساب ومفيش سيرفر.',
    diaryTitle: 'اليوميات', totalToday: 'سعرة النهاردة', diaryEmpty: 'مفيش حاجة متسجلة النهاردة',
    logged: 'اتسجلت · {kcal} سعرة', saved: 'اتعدلت', deleted: 'اتمسحت',
    changeDish: 'غيّر الطبق', searchDish: 'دوّر على طبق', noResults: 'مفيش طبق بالاسم ده',
    cancel: 'إلغاء', save: 'احفظ', reset: 'امسح',
    resetTodayQ: 'هتمسح كل الوجبات المسجلة النهاردة. متأكد؟',
    resetAllQ: 'هتمسح كل الأيام والإعدادات. متأكد؟',
    detailsTitle: 'اللي جوّه الطبق', per100: 'في 100 جم', portionWeights: 'أوزان الحصص',
    sourceNote: 'متوسطات للطبخ البيتي، مش قياسات معمل. عدّلها من foods.js.',
    oilNote: 'اختيار الزيت بيغيّر الدهون والسعرات بحوالي {kcal} سعرة في 100 جم.',
    mealBreakfast: 'فطار', mealLunch: 'غداء', mealDinner: 'عشا', mealSnack: 'سناك',
    altTitle: 'توقعات تانية', altsHint: 'الديمو بيختار طبق واحد. غيّره لو غلط.',
    deleteMeal: 'امسح الوجبة دي', startOver: 'ابدأ من جديد', more: 'خيارات',
    goalTitle: 'هدفك', targetTitle: 'الهدف اليومي',
    kcalUnit: 'سعرة', today: 'النهاردة',
    storageFull: 'المساحة اتملت — امسح أيام قديمة.',
    noFlash: 'الكاميرا دي مفيهاش تحكم في الفلاش'
  }
};

/* --------------------------------------------------------------- helpers -- */

const $ = (id) => document.getElementById(id);
const els = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function t(key, vars) {
  const dict = I18N[state.settings.lang] || I18N.en;
  let s = dict[key] || I18N.en[key] || key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}

const fmt = (n) => Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 1 });

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function icons() {
  try { if (window.lucide && window.lucide.createIcons) window.lucide.createIcons(); } catch (e) { /* no icons */ }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

function dayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

function dayFromKey(k) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function fmtDate(d, opts) {
  const locale = state.settings.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
  try { return new Intl.DateTimeFormat(locale, opts).format(d); } catch (e) { return d.toDateString(); }
}

const fmtTime = (ts) => fmtDate(new Date(ts), { hour: 'numeric', minute: '2-digit' });

function mealType(d) {
  const h = d.getHours();
  if (h < 11) return 'breakfast';
  if (h < 16) return 'lunch';
  if (h < 21) return 'dinner';
  return 'snack';
}

const mealKey = (m) => 'meal' + m.charAt(0).toUpperCase() + m.slice(1);

/* ------------------------------------------------------------------ data -- */

let state = loadState();

const ui = {
  view: 'home',
  result: null,
  camTab: 'food',
  stream: null,
  facing: 'environment',
  progressRange: 'week',
  chart: null,
  busy: false
};

function loadState() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { s = null; }
  if (!s || typeof s !== 'object') s = {};
  s.settings = Object.assign({}, DEFAULT_SETTINGS, s.settings || {});
  s.days = s.days || {};
  return s;
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    toast(t('storageFull'));
  }
}

const getFood = (id) => (window.FOODS || []).find((f) => f.id === id) || null;

function foodName(food, fallback) {
  if (!food) return fallback || '';
  return state.settings.lang === 'ar' ? (food.ar || food.en) : (food.en || food.ar);
}

function entryName(entry) {
  if (entry.customName) return entry.customName;
  const food = getFood(entry.foodId);
  return food ? foodName(food) : (entry.name || '');
}

function dayEntries(key = dayKey()) {
  return (state.days[key] || []).slice().sort((a, b) => a.ts - b.ts);
}

function totalsFor(key) {
  const t0 = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  for (const e of state.days[key] || []) {
    t0.kcal += e.kcal || 0;
    t0.protein += e.protein || 0;
    t0.carbs += e.carbs || 0;
    t0.fat += e.fat || 0;
  }
  return t0;
}

/* Calories and macros for a weight and an oil choice. */
function calcFood(food, grams, oil) {
  const o = OIL[oil] || OIL.little;
  const f = grams / 100;
  const r1 = (n) => Math.round(n * 10) / 10;
  return {
    kcal: Math.max(0, Math.round((food.per100.kcal + o.kcal) * f)),
    protein: Math.max(0, r1(food.per100.p * f)),
    carbs: Math.max(0, r1(food.per100.c * f)),
    fat: Math.max(0, r1((food.per100.f + o.fat) * f))
  };
}

/* ----------------------------------------------------------------- toast -- */

let toastTimer = null;
function toast(msg) {
  const n = $('toast');
  n.textContent = msg;
  n.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => n.classList.remove('is-on'), 2400);
}

/* ----------------------------------------------------------------- sheet -- */

function openSheet(html) {
  $('sheet').innerHTML = '<div class="sheet-handle"></div>' + html;
  $('sheetBackdrop').hidden = false;
  icons();
  return $('sheet');
}

function closeSheet() {
  $('sheetBackdrop').hidden = true;
  $('sheet').innerHTML = '';
}

/* -------------------------------------------------------------- routing -- */

function showView(view) {
  if (ui.view === 'camera' && view !== 'camera') stopPreview();
  ui.view = view;
  document.body.dataset.view = view;
  VIEWS.forEach((v) => {
    const node = $('view-' + v);
    if (node) node.classList.toggle('is-active', v === view);
  });
  els('.tab').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === view));

  if (view === 'home') renderHome();
  if (view === 'diary') renderDiary();
  if (view === 'progress') renderProgress();
  if (view === 'settings') renderSettings();
  if (view === 'camera') renderCamera();

  window.scrollTo(0, 0);
  icons();
}

function navigate(view) {
  if (!VIEWS.includes(view)) view = 'home';
  showView(view);
  try {
    const url = view === 'home' ? location.pathname + location.search : '#' + view;
    history.pushState({ view }, '', url);
  } catch (e) { /* file:// */ }
}

/* ------------------------------------------------------------------ home -- */

function renderHome() {
  const s = state.settings;
  const now = new Date();
  const h = now.getHours();

  $('greeting').textContent = t(h < 12 ? 'greetingMorning' : h < 18 ? 'greetingAfternoon' : 'greetingEvening');
  $('homeDate').textContent = fmtDate(now, { weekday: 'long', month: 'short', day: 'numeric' });
  $('mealsTitle').textContent = t('todaysMeals');

  const key = dayKey();
  const tot = totalsFor(key);
  const left = s.kcal - tot.kcal;

  $('kcalLeft').textContent = fmt(Math.abs(Math.round(left)));
  $('kcalLeftLabel').textContent = t(left >= 0 ? 'kcalLeft' : 'kcalOver');
  $('kcalTarget').textContent = t('ofTarget', { n: fmt(s.kcal) });

  const over = left < 0;
  const frac = over ? 1 : clamp(left / s.kcal, 0, 1);
  const ring = $('ringFill');
  ring.style.strokeDasharray = RING_LEN;
  ring.style.strokeDashoffset = RING_LEN * (1 - frac);
  ring.classList.toggle('is-over', over);
  const wrap = ring.closest('.ring-wrap');
  if (wrap) wrap.classList.toggle('is-over', over);

  $('macroList').innerHTML = MACROS.map((m) => {
    const val = Math.round(tot[m.key]);
    const target = s[m.key] || 1;
    const pct = clamp((val / target) * 100, 0, 100);
    return '<li class="macro macro--' + m.key + '">' +
      '<span class="macro-label ' + m.cls + '"><i data-lucide="' + m.icon + '"></i>' + t(m.label) + '</span>' +
      '<span class="macro-val"><b>' + fmt(val) + '</b> / ' + fmt(target) + ' <span>g</span></span>' +
      '<span class="macro-bar"><i class="' + m.bar + '" style="width:' + pct.toFixed(1) + '%"></i></span>' +
      '</li>';
  }).join('');

  const entries = dayEntries(key);
  const list = $('mealList');
  if (!entries.length) {
    list.innerHTML = '<div class="empty-card"><p>' + t('noMeals') + '</p><small>' + t('noMealsSub') + '</small></div>';
  } else {
    list.innerHTML = entries.map(mealCardHtml).join('');
  }
  // on an empty day the CTA just peeked out from under the tab bar; the empty
  // card already points at the + button, so keep the CTA for days with food in them
  const homeCta = $('btnAddMealHome');
  if (homeCta) homeCta.style.display = entries.length ? '' : 'none';
  icons();
}

function dominantMacro(food) {
  if (!food || !food.per100) return 'mixed';
  const p = food.per100.p * 4;
  const c = food.per100.c * 4;
  const f = food.per100.f * 9;
  const top = Math.max(p, c, f);
  const total = p + c + f;
  if (top === 0 || total === 0) return 'mixed';
  if (top / total < 0.45) return 'mixed'; // no clear winner: neutral tile
  if (f === top) return 'fat';
  if (p === top) return 'protein';
  return 'carbs';
}

/* A photo if the meal has one, otherwise a tinted category tile.
   Never a broken image: a dish without a photo still gets a real tile. */
function mealThumbHtml(e) {
  if (e.thumb) return '<img class="meal-thumb" src="' + e.thumb + '" alt="">';
  const kind = dominantMacro(getFood(e.foodId));
  const icon = { protein: 'beef', carbs: 'wheat', fat: 'droplet', mixed: 'utensils' }[kind];
  return '<span class="meal-thumb is-' + kind + '"><i data-lucide="' + icon + '"></i></span>';
}

function mealCardHtml(e) {
  const thumb = mealThumbHtml(e);
  return '<button class="meal-card" data-entry="' + e.id + '">' +
    thumb +
    '<span class="meal-main">' +
      '<span class="meal-title">' + esc(t(mealKey(e.meal))) + ' · ' + esc(entryName(e)) + '</span>' +
      '<span class="meal-sub">' + fmtTime(e.ts) + ' · ' + fmt(e.grams) + ' ' + t('gramsShort') + '</span>' +
    '</span>' +
    '<span class="meal-kcal">' + fmt(e.kcal) + '</span>' +
    '</button>';
}

/* ---------------------------------------------------------------- camera -- */

function renderCamera() {
  setCamTab(ui.camTab || 'food');
}

function setCamTab(tab) {
  ui.camTab = tab;
  els('#camTabs .seg').forEach((b) => b.classList.toggle('is-active', b.dataset.camtab === tab));
  const food = tab === 'food';
  $('camControls').hidden = !food;
  $('camHint').hidden = !food;
  $('camDemo').hidden = !food;
  $('camPlaceholder').hidden = food;
  $('viewfinder').hidden = !food;
  if (!food) {
    $('camAnalyzing').hidden = true;
    $('phTitle').textContent = t(tab === 'barcode' ? 'barcodeTitle' : 'labelTitle');
    $('phText').textContent = t(tab === 'barcode' ? 'barcodeText' : 'labelText');
    stopPreview();
  } else {
    // a fresh visit starts from the live preview, never a stale shot
    $('camShot').hidden = true;
    $('camShot').removeAttribute('src');
    startPreview();
  }
  icons();
}

async function startPreview() {
  const video = $('camVideo');
  if (ui.stream) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: ui.facing }, width: { ideal: 1440 }, height: { ideal: 1440 } },
      audio: false
    });
    ui.stream = stream;
    video.srcObject = stream;
    video.hidden = false;
    $('camEmpty').hidden = true;
    await video.play().catch(() => {});
  } catch (e) {
    ui.stream = null;
    video.hidden = true;
    $('camEmpty').hidden = false;
  }
}

function stopPreview() {
  if (ui.stream) {
    ui.stream.getTracks().forEach((tr) => tr.stop());
    ui.stream = null;
  }
  const video = $('camVideo');
  if (video) {
    video.pause();
    video.srcObject = null;
    video.hidden = true;
  }
  const empty = $('camEmpty');
  if (empty) empty.hidden = false;
}

function shoot() {
  const video = $('camVideo');
  if (ui.stream && video && video.videoWidth) {
    const size = Math.min(video.videoWidth, video.videoHeight);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, (video.videoWidth - size) / 2, (video.videoHeight - size) / 2, size, size, 0, 0, 1080, 1080);
    handlePhoto(canvas.toDataURL('image/jpeg', 0.9));
  } else {
    $('fileCamera').click();
  }
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function downscale(dataUrl, max, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

let progressTimer = null;

function animateProgress() {
  const bar = $('camProgressBar');
  bar.style.width = '4%';
  let p = 4;
  clearInterval(progressTimer);
  progressTimer = setInterval(() => {
    p = Math.min(92, p + Math.random() * 9);
    bar.style.width = p.toFixed(0) + '%';
  }, 180);
}

function finishProgress() {
  clearInterval(progressTimer);
  $('camProgressBar').style.width = '100%';
}

async function handlePhoto(dataUrl) {
  if (ui.busy) return;
  ui.busy = true;

  stopPreview();
  $('camShot').src = dataUrl;
  $('camShot').hidden = false;
  $('camEmpty').hidden = true;
  $('camAnalyzing').hidden = false;
  animateProgress();

  let res = null;
  try {
    res = await recognizePlate(dataUrl, window.FOODS || []);
  } catch (e) {
    res = null;
  }

  finishProgress();
  await new Promise((r) => setTimeout(r, 250));
  $('camAnalyzing').hidden = true;
  ui.busy = false;

  if (!res) {
    toast(t('noResults'));
    openDishPicker({ image: dataUrl });
    return;
  }

  const food = getFood(res.foodId);
  if (!food) {
    openDishPicker({ image: dataUrl });
    return;
  }

  const hero = (await downscale(dataUrl, 1100, 0.85)) || dataUrl;
  const thumb = (await downscale(dataUrl, 220, 0.7)) || null;

  openResult({
    foodId: food.id,
    grams: food.portions.plate || 200,
    oil: 'little',
    name: foodName(food),
    confidence: res.confidence || 0.8,
    demo: !!res.demo,
    image: hero,
    thumb: thumb,
    alternatives: res.alternatives || []
  });
}

/* ---------------------------------------------------------------- result -- */

function openResult(opts) {
  ui.result = Object.assign({ entryId: null, customName: null, manual: false }, opts);
  const food = getFood(ui.result.foodId);
  if (food && !ui.result.grams) ui.result.grams = food.portions.plate || 200;
  renderResult();
  navigate('result');
}

function renderResult() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);
  if (!food) return;

  const img = $('resultImg');
  if (r.image) { img.src = r.image; img.style.visibility = 'visible'; }
  else { img.removeAttribute('src'); img.style.visibility = 'hidden'; }

  $('dishName').textContent = r.name || foodName(food);
  $('dishNameInput').hidden = true;
  $('dishName').hidden = false;
  $('btnEditName').hidden = false;
  $('btnEditName').textContent = t('editName');

  $('matchPct').textContent = r.demo
    ? t('sampleMatch')
    : t('match', { n: Math.round((r.confidence || 0.8) * 100) });
  $('matchBadge').hidden = !!r.manual;
  $('demoPill').hidden = !r.demo || !!r.manual;
  $('btnLogLabel').textContent = t(r.entryId ? 'saveChanges' : 'logMeal');
  $('btnDetails').textContent = t('details');

  renderChips(food);
  els('#oilSeg button').forEach((b) => b.classList.toggle('is-active', b.dataset.oil === r.oil));
  recalc();
  icons();
}

function renderChips(food) {
  const r = ui.result;
  const order = ['plate', 'half', 'spoon', 'loaf'];
  const labels = { plate: 'portionPlate', half: 'portionHalf', spoon: 'portionSpoon', loaf: 'portionLoaf' };
  const chips = order.filter((k) => food.portions && food.portions[k]);
  $('portionChips').innerHTML = chips.map((k) => {
    const on = Math.abs(r.grams - food.portions[k]) < 0.5;
    return '<button class="chip' + (on ? ' is-active' : '') + '" data-portion="' + k + '">' + t(labels[k]) + '</button>';
  }).join('');
}

function recalc() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);
  if (!food) return;
  const c = calcFood(food, r.grams, r.oil);
  r.calc = c;
  $('mKcal').textContent = fmt(c.kcal);
  $('mProtein').textContent = fmt(c.protein);
  $('mCarbs').textContent = fmt(c.carbs);
  $('mFat').textContent = fmt(c.fat);
  $('gramsVal').textContent = fmt(r.grams);
  els('#portionChips .chip').forEach((b) => {
    b.classList.toggle('is-active', Math.abs(r.grams - (food.portions[b.dataset.portion] || -1)) < 0.5);
  });
}

function logMeal() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);
  if (!food) return;

  const c = r.calc || calcFood(food, r.grams, r.oil);
  const key = dayKey();
  const list = state.days[key] || (state.days[key] = []);
  const entry = {
    id: r.entryId || uid(),
    foodId: r.foodId,
    name: foodName(food),
    customName: r.customName || null,
    grams: r.grams,
    oil: r.oil,
    kcal: c.kcal, protein: c.protein, carbs: c.carbs, fat: c.fat,
    ts: r.ts || Date.now(),
    meal: r.meal || mealType(new Date()),
    thumb: r.thumb || null
  };

  const at = list.findIndex((e) => e.id === entry.id);
  if (at >= 0) list[at] = entry; else list.push(entry);

  save();
  toast(t(r.entryId ? 'saved' : 'logged', { kcal: fmt(c.kcal) }));
  ui.result = null;
  navigate('home');
  renderHome();
}

/* -------------------------------------------------------------- progress -- */

function bucketsFor(range) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const list = [];

  if (range === 'week' || range === 'month') {
    const span = range === 'week' ? 7 : 30;
    for (let i = span - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      list.push({
        key: dayKey(d),
        date: d,
        label: range === 'week'
          ? fmtDate(d, { weekday: 'short' })
          : String(d.getDate())
      });
    }
    return list;
  }

  if (range === 'year') {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      list.push({
        month: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'),
        date: d,
        label: fmtDate(d, { month: 'short' })
      });
    }
    return list;
  }

  const keys = Object.keys(state.days).filter((k) => (state.days[k] || []).length).sort();
  if (!keys.length) return [];
  const first = dayFromKey(keys[0]);
  let d = new Date(first.getFullYear(), first.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth(), 1);
  let guard = 0;
  while (d <= end && guard < 60) {
    list.push({
      month: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'),
      date: new Date(d),
      label: fmtDate(d, { month: 'short' })
    });
    d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    guard++;
  }
  return list;
}

function bucketStats(b) {
  let kcal = 0, days = 0, p = 0, c = 0, f = 0;

  if (b.key) {
    const list = state.days[b.key] || [];
    if (list.length) {
      const tt = totalsFor(b.key);
      kcal = tt.kcal; days = 1; p = tt.protein; c = tt.carbs; f = tt.fat;
    }
  } else {
    for (const k in state.days) {
      if (k.slice(0, 7) !== b.month) continue;
      const list = state.days[k];
      if (!list || !list.length) continue;
      const tt = totalsFor(k);
      kcal += tt.kcal; days++; p += tt.protein; c += tt.carbs; f += tt.fat;
    }
  }

  return { kcal, days, p, c, f, avg: days ? kcal / days : null };
}

function progressData(range) {
  const buckets = bucketsFor(range);
  let rows = buckets.map((b) => Object.assign({}, b, bucketStats(b)));

  // For month / year / all, do not draw a long empty run before the first log.
  if (range !== 'week') {
    const firstLogged = rows.findIndex((r) => r.days > 0);
    if (firstLogged > 0) rows = rows.slice(firstLogged);
  }
  const logged = rows.reduce((n, r) => n + r.days, 0);
  const sum = rows.reduce((acc, r) => {
    acc.kcal += r.kcal; acc.p += r.p; acc.c += r.c; acc.f += r.f;
    return acc;
  }, { kcal: 0, p: 0, c: 0, f: 0 });
  return { rows, logged, sum, avg: logged ? sum.kcal / logged : 0 };
}

function rangeLabel(rows, range) {
  if (!rows.length) return '';
  const a = rows[0].date;
  const b = rows[rows.length - 1].date;
  if (range === 'year' || range === 'all') {
    const ya = fmtDate(a, { month: 'short', year: 'numeric' });
    const yb = fmtDate(b, { month: 'short', year: 'numeric' });
    return ya === yb ? yb : ya + ' – ' + yb;
  }
  return fmtDate(a, { month: 'short', day: 'numeric' }) + ' – ' + fmtDate(b, { month: 'short', day: 'numeric' });
}

function renderProgress() {
  const s = state.settings;
  const range = ui.progressRange;
  const data = progressData(range);

  $('progRange').textContent = rangeLabel(data.rows, range);
  $('progAvg').textContent = data.logged ? fmt(Math.round(data.avg)) : '—';
  $('progAvg').classList.toggle('is-empty', !data.logged);

  const pill = $('progDelta');
  if (!data.logged) {
    pill.hidden = true;
  } else {
    const diff = Math.round(data.avg - s.kcal);
    pill.hidden = false;
    if (Math.abs(diff) < 25) {
      pill.innerHTML = '<i data-lucide="target"></i>' + t('onTarget');
    } else if (diff < 0) {
      pill.innerHTML = '<i data-lucide="trending-down"></i>' + t('underTarget', { n: fmt(Math.abs(diff)) });
    } else {
      pill.innerHTML = '<i data-lucide="trending-up"></i>' + t('overTarget', { n: fmt(diff) });
    }
  }

  $('progDays').textContent = data.logged
    ? t(data.logged === 1 ? 'dayLogged' : 'daysLogged', { n: fmt(data.logged) })
    : '';

  drawChart(data.rows.map((r) => r.label), data.rows.map((r) => r.avg), s.kcal);

  $('progMacros').innerHTML = MACROS.map((m) => {
    const val = data.logged ? Math.round(data.sum[m.key[0]] / data.logged) : 0;
    return '<div class="macro-card">' +
      '<div class="macro-card-head ' + m.cls + '"><i data-lucide="' + m.icon + '"></i>' + t(m.label) + '</div>' +
      '<div class="macro-card-value">' + fmt(val) + '<small>' + t('gramsShort') + '</small></div>' +
      '</div>';
  }).join('');

  $('coachText').textContent = coachLine(data, s);
  icons();
}

function coachLine(data, s) {
  if (!data.logged) return t('coachEmpty');
  const kcalDiff = data.avg - s.kcal;
  const proteinAvg = data.sum.p / data.logged;
  if (proteinAvg < s.protein * 0.75) return t('coachProtein');
  if (kcalDiff > 300) return t('coachHeavy');
  if (kcalDiff < -500) return t('coachLight');
  return t('coachGood');
}

function drawChart(labels, values, target) {
  const hasData = values.some((v) => v != null);
  $('chartEmpty').classList.toggle('is-on', !hasData);

  if (ui.chart) { ui.chart.destroy(); ui.chart = null; }
  if (!window.Chart || !hasData) return;

  const cssv = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const canvas = $('chart');
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, 'rgba(255,91,58,0.22)');
  gradient.addColorStop(1, 'rgba(255,91,58,0.00)');

  const font = state.settings.lang === 'ar' ? 'Cairo, sans-serif' : 'Outfit, sans-serif';
  const top = Math.max(target * 1.25, ...values.filter((v) => v != null)) * 1.08;

  ui.chart = new window.Chart(canvas, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'target',
          data: labels.map(() => target),
          borderColor: cssv('--chart-target') || 'rgba(17,21,28,0.22)',
          borderWidth: 1.5,
          borderDash: [5, 6],
          pointRadius: 0,
          fill: false,
          tension: 0
        },
        {
          label: 'kcal',
          data: values,
          borderColor: '#FF5B3A',
          borderWidth: 3,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: cssv('--chart-point') || '#F5F1E8',
          pointBorderColor: '#FF5B3A',
          pointBorderWidth: 2,
          spanGaps: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 6, bottom: 0 } },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#11151C',
          borderColor: 'rgba(245,241,232,0.16)',
          borderWidth: 1,
          titleColor: 'rgba(245,241,232,0.60)',
          bodyColor: '#F5F1E8',
          padding: 10,
          displayColors: false,
          callbacks: {
            label: (item) => fmt(Math.round(item.parsed.y)) + ' ' + t('kcalUnit')
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: cssv('--muted') || '#6B6A68',
            font: { size: 11, family: font },
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 7
          }
        },
        y: {
          display: false,
          suggestedMin: 0,
          suggestedMax: top
        }
      }
    }
  });
}

/* -------------------------------------------------------------- settings -- */

function renderSettings() {
  const s = state.settings;

  $('langEnState').textContent = 'English';
  $('langEnState').style.color = s.lang === 'en' ? 'var(--ember)' : 'var(--muted)';

  $('langArState').textContent = s.lang === 'ar' ? 'العربية' : 'Arabic · RTL';
  $('langArState').style.color = s.lang === 'ar' ? 'var(--ember)' : 'var(--muted)';

  els('#themeSeg .seg').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.themeOpt === themePref());
  });

  $('valKcal').textContent = fmt(s.kcal) + ' ' + t('kcalUnit');
  $('valProtein').textContent = fmt(s.protein) + ' ' + t('gramsShort');
  $('valCarbs').textContent = fmt(s.carbs) + ' ' + t('gramsShort');
  $('valFat').textContent = fmt(s.fat) + ' ' + t('gramsShort');
  $('valGoal').textContent = t({ lose: 'goalLose', maintain: 'goalMaintain', build: 'goalBuild' }[s.goal] || 'goalBuild');
}

/* ----------------------------------------------------------------- diary -- */

function renderDiary() {
  const key = dayKey();
  const tot = totalsFor(key);
  $('diaryDate').textContent = fmtDate(new Date(), { weekday: 'long', month: 'short', day: 'numeric' });
  $('diaryTotal').textContent = fmt(tot.kcal);
  $('diaryMacros').innerHTML = MACROS.map((m) =>
    '<div class="diary-macro"><b class="' + m.cls + '">' + fmt(Math.round(tot[m.key])) + '</b><small>' + t(m.label) + '</small></div>'
  ).join('');

  const entries = dayEntries(key);
  const list = $('diaryList');
  if (!entries.length) {
    list.innerHTML = '<div class="empty-card"><p>' + t('diaryEmpty') + '</p><small>' + t('noMealsSub') + '</small></div>';
  } else {
    list.innerHTML = entries.map((e) => {
      const thumb = mealThumbHtml(e);
      return '<div class="meal-card" data-entry="' + e.id + '">' +
        thumb +
        '<span class="meal-main">' +
          '<span class="meal-title">' + esc(entryName(e)) + '</span>' +
          '<span class="meal-sub">' + t(mealKey(e.meal)) + ' · ' + fmtTime(e.ts) + ' · ' + fmt(e.grams) + ' ' + t('gramsShort') + '</span>' +
        '</span>' +
        '<span class="meal-kcal">' + fmt(e.kcal) + '</span>' +
        '<button class="row-del" data-del="' + e.id + '" aria-label="Delete"><i data-lucide="trash-2"></i></button>' +
        '</div>';
    }).join('');
  }
  icons();
}

/* ---------------------------------------------------------------- sheets -- */

function openDishPicker(opts) {
  openSheet(
    '<h2>' + t('searchDish') + '</h2>' +
    '<p class="sub">' + t('altsHint') + '</p>' +
    '<div class="sheet-search"><i data-lucide="search"></i>' +
    '<input id="dishQuery" type="search" autocomplete="off" placeholder="' + esc(t('searchDish')) + '"></div>' +
    '<div id="dishResults"></div>'
  );

  const input = $('dishQuery');
  const results = $('dishResults');

  const draw = (q) => {
    const query = q.trim().toLowerCase();
    const foods = (window.FOODS || []).filter((f) => {
      if (!query) return true;
      return (f.en + ' ' + f.ar + ' ' + f.id).toLowerCase().includes(query);
    }).slice(0, 60);

    if (!foods.length) {
      results.innerHTML = '<p class="sub" style="padding:12px 4px">' + t('noResults') + '</p>';
      return;
    }
    results.innerHTML = foods.map((f) => {
      const kcal = calcFood(f, f.portions.plate || 200, 'little').kcal;
      return '<button class="dish-option" data-dish="' + f.id + '">' +
        '<span><span class="dish-option-name">' + esc(foodName(f)) + '</span>' +
        '<span class="dish-option-meta">' + esc(state.settings.lang === 'ar' ? f.en : f.ar) + ' · <span dir="ltr">' + fmt(f.portions.plate || 200) + ' ' + t('gramsShort') + '</span></span></span>' +
        '<span class="dish-option-kcal">' + fmt(kcal) + '</span>' +
        '</button>';
    }).join('');
  };

  draw('');
  input.addEventListener('input', () => draw(input.value));
  setTimeout(() => input.focus(), 120);

  results.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-dish]');
    if (!btn) return;
    const food = getFood(btn.dataset.dish);
    if (!food) return;
    closeSheet();

    if (opts.forChange && ui.result) {
      ui.result.foodId = food.id;
      ui.result.name = foodName(food);
      ui.result.manual = true;
      ui.result.grams = food.portions.plate || 200;
      renderResult();
    } else {
      openResult({
        foodId: food.id,
        grams: food.portions.plate || 200,
        oil: 'little',
        name: foodName(food),
        confidence: 0.8,
        manual: true,
        image: opts.image || null,
        thumb: null
      });
    }
  });
}

function openDetails() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);
  if (!food) return;

  const oilRow = { none: t('oilNone'), little: t('oilLittle'), lots: t('oilLots') }[r.oil];

  const portions = Object.keys(food.portions || {}).map((k) =>
    '<dt>' + t({ plate: 'portionPlate', half: 'portionHalf', spoon: 'portionSpoon', loaf: 'portionLoaf' }[k]) + '</dt><dd>' + fmt(food.portions[k]) + ' ' + t('gramsShort') + '</dd>'
  ).join('');

  openSheet(
    '<h2>' + t('detailsTitle') + '</h2>' +
    '<p class="sub">' + esc(foodName(food)) + ' · ' + esc(oilRow) + '</p>' +
    '<div class="detail-grid">' +
      '<dt style="color:var(--muted)">' + t('per100') + '</dt><dd></dd>' +
      '<dt>' + t('calories') + '</dt><dd>' + fmt(food.per100.kcal) + ' ' + t('kcalUnit') + '</dd>' +
      '<dt>' + t('protein') + '</dt><dd>' + fmt(food.per100.p) + ' ' + t('gramsShort') + '</dd>' +
      '<dt>' + t('carbs') + '</dt><dd>' + fmt(food.per100.c) + ' ' + t('gramsShort') + '</dd>' +
      '<dt>' + t('fat') + '</dt><dd>' + fmt(food.per100.f) + ' ' + t('gramsShort') + '</dd>' +
      '<dt style="color:var(--muted);grid-column:1/-1;margin-top:10px">' + t('portionWeights') + '</dt>' +
      portions +
    '</div>' +
    '<p class="sub" style="margin-top:16px">' + t('oilNote', { kcal: 36 }) + ' ' + t('sourceNote') + '</p>' +
    '<div class="sheet-actions"><button class="btn-ghost" data-close>' + t('cancel') + '</button></div>'
  );

  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
}

function openMore() {
  const r = ui.result;
  if (!r) return;
  const isEdit = !!r.entryId;

  openSheet(
    '<h2>' + t('more') + '</h2>' +
    '<div class="list" style="margin-top:8px">' +
      '<button class="row" data-more="change"><i data-lucide="search"></i><span>' + t('changeDish') + '</span></button>' +
      '<button class="row" data-more="details"><i data-lucide="info"></i><span>' + t('details') + '</span></button>' +
      (isEdit ? '<button class="row row--danger" data-more="delete"><i data-lucide="trash-2"></i><span>' + t('deleteMeal') + '</span></button>' : '') +
    '</div>'
  );

  $('sheet').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-more]');
    if (!btn) return;
    const action = btn.dataset.more;
    closeSheet();
    if (action === 'change') openDishPicker({ forChange: true });
    if (action === 'details') openDetails();
    if (action === 'delete') {
      removeEntry(r.entryId);
      ui.result = null;
      navigate('home');
    }
  });
}

function openNumSheet(kind) {
  const conf = {
    kcal:    { min: 800, max: 6000, step: 50, title: 'dailyCalories', unit: t('kcalUnit') },
    protein: { min: 30,  max: 400,  step: 5,  title: 'dailyProtein',  unit: t('gramsShort') },
    carbs:   { min: 30,  max: 600,  step: 5,  title: 'dailyCarbs',    unit: t('gramsShort') },
    fat:     { min: 20,  max: 250,  step: 5,  title: 'dailyFat',      unit: t('gramsShort') }
  }[kind];
  if (!conf) return;

  let value = state.settings[kind];

  openSheet(
    '<h2>' + t(conf.title) + '</h2>' +
    '<p class="sub">' + t('targetTitle') + '</p>' +
    '<div class="num-editor">' +
      '<button data-step="-1" aria-label="Less"><i data-lucide="minus"></i></button>' +
      '<input id="numValue" type="number" inputmode="numeric" value="' + value + '" aria-label="' + t(conf.title) + '">' +
      '<button data-step="1" aria-label="More"><i data-lucide="plus"></i></button>' +
    '</div>' +
    '<p class="sub" style="text-align:center;margin:6px 0 0">' + conf.unit + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" data-close>' + t('cancel') + '</button>' +
      '<button class="btn-primary" id="numSave">' + t('save') + '</button>' +
    '</div>'
  );

  const input = $('numValue');
  const setVal = (v) => {
    value = clamp(Math.round(v / conf.step) * conf.step, conf.min, conf.max);
    input.value = value;
  };

  $('sheet').querySelectorAll('[data-step]').forEach((b) => {
    b.addEventListener('click', () => setVal(value + Number(b.dataset.step) * conf.step));
  });
  input.addEventListener('change', () => setVal(Number(input.value) || conf.min));
  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
  $('numSave').addEventListener('click', () => {
    state.settings[kind] = clamp(Number(input.value) || conf.min, conf.min, conf.max);
    save();
    closeSheet();
    renderSettings();
    renderHome();
  });
}

function openGoalSheet() {
  const goals = [
    { id: 'lose', label: 'goalLose' },
    { id: 'maintain', label: 'goalMaintain' },
    { id: 'build', label: 'goalBuild' }
  ];
  const current = state.settings.goal;

  openSheet(
    '<h2>' + t('goalTitle') + '</h2>' +
    '<div class="list" style="margin-top:8px">' +
      goals.map((g) =>
        '<button class="row" data-goal="' + g.id + '"><span>' + t(g.label) + '</span>' +
        (g.id === current ? '<span class="row-value is-lime"><i data-lucide="check"></i></span>' : '') +
        '</button>'
      ).join('') +
    '</div>'
  );

  $('sheet').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-goal]');
    if (!btn) return;
    state.settings.goal = btn.dataset.goal;
    save();
    closeSheet();
    renderSettings();
  });
}

function confirmSheet(title, text, onYes) {
  openSheet(
    '<h2>' + esc(title) + '</h2>' +
    '<p class="sub">' + esc(text) + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" data-close>' + t('cancel') + '</button>' +
      '<button class="btn-primary" id="confirmYes" style="background:var(--ember)">' + t('reset') + '</button>' +
    '</div>'
  );
  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
  $('confirmYes').addEventListener('click', () => { closeSheet(); onYes(); });
}

/* ------------------------------------------------------------- mutations -- */

function removeEntry(id) {
  const key = dayKey();
  const list = state.days[key] || [];
  const at = list.findIndex((e) => e.id === id);
  if (at >= 0) {
    list.splice(at, 1);
    if (!list.length) delete state.days[key];
    save();
    toast(t('deleted'));
  }
  renderHome();
  renderDiary();
}

function editEntry(id) {
  const e = (state.days[dayKey()] || []).find((x) => x.id === id);
  if (!e) return;
  openResult({
    entryId: e.id,
    foodId: e.foodId,
    grams: e.grams,
    oil: e.oil,
    name: entryName(e),
    customName: e.customName,
    confidence: 1,
    manual: true,
    image: e.thumb || null,
    thumb: e.thumb || null,
    ts: e.ts,
    meal: e.meal
  });
}

function setLang(lang) {
  state.settings.lang = lang;
  save();
  applyLang();
}

/* ----------------------------------------------------------------- theme -- */

const THEME_MQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function themePref() {
  const p = state.settings && state.settings.theme;
  return p === 'light' || p === 'night' ? p : 'auto';
}

function resolvedTheme() {
  const p = themePref();
  if (p === 'night') return 'night';
  if (p === 'light') return 'light';
  return THEME_MQ && THEME_MQ.matches ? 'night' : 'light';
}

function applyTheme() {
  const next = resolvedTheme();
  const html = document.documentElement;
  const changed = html.dataset.theme !== next;
  html.dataset.theme = next;
  html.style.colorScheme = next === 'night' ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'night' ? '#11151C' : '#F5F1E8');
  if (changed && ui.view === 'progress') renderProgress();
  if (changed && ui.view === 'diary') renderDiary();
}

function setTheme(pref) {
  state.settings.theme = pref === 'light' || pref === 'night' ? pref : 'auto';
  save();
  applyTheme();
  renderSettings();
}

if (THEME_MQ) {
  const onScheme = () => { if (themePref() === 'auto') applyTheme(); };
  if (THEME_MQ.addEventListener) THEME_MQ.addEventListener('change', onScheme);
  else if (THEME_MQ.addListener) THEME_MQ.addListener(onScheme);
}

function applyLang() {
  const lang = state.settings.lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  els('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  $('camDemo').textContent = t('demoNote');
  showView(ui.view);
  renderHome();
}

/* ------------------------------------------------------------ demo seed -- */

function demoEntry(foodId, grams, oil, when) {
  const food = getFood(foodId);
  if (!food) return null;
  const c = calcFood(food, grams, oil);
  return {
    id: uid(),
    foodId: foodId,
    name: food.en,
    customName: null,
    grams: grams,
    oil: oil,
    kcal: c.kcal, protein: c.protein, carbs: c.carbs, fat: c.fat,
    ts: when.getTime(),
    meal: mealType(when),
    thumb: null
  };
}

function seedDemo() {
  const plan = [
    [0, [['ful-egg', 350, 'little', 8], ['koshari', 400, 'little', 14]]],
    [1, [['tamia', 120, 'little', 8], ['ful', 300, 'little', 9], ['kabsa', 400, 'little', 14], ['yogurt', 170, 'none', 18]]],
    [2, [['bechamel', 350, 'little', 14], ['salad', 150, 'little', 14], ['shawarma-chicken', 250, 'little', 20]]],
    [3, [['ful-egg', 350, 'little', 8], ['mahshi', 250, 'little', 14], ['chicken-grill', 250, 'little', 20]]],
    [4, [['kofta', 200, 'little', 14], ['rice', 250, 'none', 14], ['baba', 150, 'little', 14], ['baladi', 90, 'none', 14]]],
    [5, [['mandi', 400, 'little', 14], ['fattoush', 200, 'little', 14], ['dates', 40, 'none', 18]]],
    [6, [['koshari', 400, 'little', 14], ['tamia', 120, 'little', 14], ['kunafa', 150, 'little', 21]]]
  ];

  plan.forEach(([off, meals]) => {
    const base = new Date();
    base.setDate(base.getDate() - off);
    const key = dayKey(base);
    if ((state.days[key] || []).length) return; // never overwrite a real day
    state.days[key] = meals.map(([id, grams, oil, hour]) => {
      const when = new Date(base);
      when.setHours(hour, 30, 0, 0);
      return demoEntry(id, grams, oil, when);
    }).filter(Boolean);
  });

  save();
}

/* ----------------------------------------------------------------- events -- */

function bindEvents() {
  $('btnProfile').addEventListener('click', () => navigate('settings'));
  $('btnAdd').addEventListener('click', () => { setCamTab('food'); navigate('camera'); });
  $('btnDiaryAdd').addEventListener('click', () => { setCamTab('food'); navigate('camera'); });
  $('btnAddMealHome').addEventListener('click', () => { setCamTab('food'); navigate('camera'); });
  $('btnSettingsTop').addEventListener('click', () => navigate('settings'));
  $('btnSettingsBack').addEventListener('click', () => navigate('home'));

  els('.tab').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.nav)));

  $('camClose').addEventListener('click', () => navigate('home'));
  $('camFlash').addEventListener('click', toggleTorch);
  els('#camTabs .seg').forEach((b) => b.addEventListener('click', () => setCamTab(b.dataset.camtab)));
  $('phBack').addEventListener('click', () => setCamTab('food'));
  $('btnShutter').addEventListener('click', shoot);
  $('btnGallery').addEventListener('click', () => $('fileGallery').click());
  $('btnFlip').addEventListener('click', () => {
    ui.facing = ui.facing === 'environment' ? 'user' : 'environment';
    stopPreview();
    startPreview();
  });

  $('fileCamera').addEventListener('change', onFilePicked);
  $('fileGallery').addEventListener('change', onFilePicked);

  $('resBack').addEventListener('click', () => navigate('home'));
  $('resMore').addEventListener('click', openMore);
  $('btnChangeDish').addEventListener('click', () => openDishPicker({ forChange: true }));
  $('btnLog').addEventListener('click', logMeal);
  $('btnDetails').addEventListener('click', openDetails);

  $('gMinus').addEventListener('click', () => {
    ui.result.grams = clamp(ui.result.grams - 10, 5, 2000);
    recalc();
  });
  $('gPlus').addEventListener('click', () => {
    ui.result.grams = clamp(ui.result.grams + 10, 5, 2000);
    recalc();
  });

  $('portionChips').addEventListener('click', (ev) => {
    const chip = ev.target.closest('[data-portion]');
    if (!chip || !ui.result) return;
    const food = getFood(ui.result.foodId);
    const grams = food && food.portions[chip.dataset.portion];
    if (!grams) return;
    ui.result.grams = grams;
    recalc();
  });

  $('oilSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-oil]');
    if (!btn || !ui.result) return;
    ui.result.oil = btn.dataset.oil;
    els('#oilSeg button').forEach((b) => b.classList.toggle('is-active', b === btn));
    recalc();
  });

  $('btnEditName').addEventListener('click', () => {
    if (!ui.result) return;
    const input = $('dishNameInput');
    input.value = ui.result.name || '';
    input.hidden = false;
    $('dishName').hidden = true;
    $('btnEditName').hidden = true;
    input.focus();
    input.select();
  });

  const commitName = () => {
    if (!ui.result) return;
    const input = $('dishNameInput');
    const value = input.value.trim();
    if (value) {
      ui.result.name = value;
      ui.result.customName = value;
      $('dishName').textContent = value;
    }
    input.hidden = true;
    $('dishName').hidden = false;
    $('btnEditName').hidden = false;
  };
  $('dishNameInput').addEventListener('blur', commitName);
  $('dishNameInput').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { ev.preventDefault(); commitName(); }
  });

  $('mealList').addEventListener('click', (ev) => {
    const card = ev.target.closest('[data-entry]');
    if (card) editEntry(card.dataset.entry);
  });

  $('diaryList').addEventListener('click', (ev) => {
    const del = ev.target.closest('[data-del]');
    if (del) { ev.stopPropagation(); removeEntry(del.dataset.del); return; }
    const card = ev.target.closest('[data-entry]');
    if (card) editEntry(card.dataset.entry);
  });

  els('#progTabs .seg').forEach((b) => b.addEventListener('click', () => {
    ui.progressRange = b.dataset.range;
    els('#progTabs .seg').forEach((x) => x.classList.toggle('is-active', x === b));
    renderProgress();
  }));

  $('langEn').addEventListener('click', () => setLang('en'));
  $('langAr').addEventListener('click', () => setLang('ar'));

  els('#themeSeg .seg').forEach((b) => {
    b.addEventListener('click', () => setTheme(b.dataset.themeOpt));
  });

  els('[data-num]').forEach((b) => b.addEventListener('click', () => openNumSheet(b.dataset.num)));
  $('rowGoal').addEventListener('click', openGoalSheet);
  $('rowReminders').addEventListener('click', () => toast(t('soon')));

  $('rowResetToday').addEventListener('click', () => {
    confirmSheet(t('resetToday'), t('resetTodayQ'), () => {
      delete state.days[dayKey()];
      save();
      renderHome();
      renderDiary();
      toast(t('deleted'));
    });
  });

  $('rowResetAll').addEventListener('click', () => {
    confirmSheet(t('resetAll'), t('resetAllQ'), () => {
      state = { settings: Object.assign({}, DEFAULT_SETTINGS), days: {} };
      save();
      applyTheme();
      applyLang();
      toast(t('deleted'));
    });
  });

  $('sheetBackdrop').addEventListener('click', (ev) => {
    if (ev.target === $('sheetBackdrop')) closeSheet();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !$('sheetBackdrop').hidden) closeSheet();
  });

  window.addEventListener('popstate', () => {
    const v = (location.hash || '').replace('#', '');
    showView(VIEWS.includes(v) ? v : 'home');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPreview();
    else if (ui.view === 'camera' && ui.camTab === 'food') startPreview();
  });
}

async function onFilePicked(ev) {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  try {
    const dataUrl = await readFile(file);
    handlePhoto(dataUrl);
  } catch (e) {
    toast(t('noResults'));
  }
}

async function toggleTorch() {
  const track = ui.stream && ui.stream.getVideoTracks()[0];
  if (!track) { toast(t('camEmpty')); return; }
  const caps = track.getCapabilities ? track.getCapabilities() : {};
  if (!caps || !caps.torch) { toast(t('noFlash')); return; }
  ui.torch = !ui.torch;
  try {
    await track.applyConstraints({ advanced: [{ torch: ui.torch }] });
  } catch (e) {
    ui.torch = false;
  }
}

/* ------------------------------------------------------------------- init -- */

function init() {
  const params = new URLSearchParams(location.search);
  if (params.get('seed') === 'demo') seedDemo();

  bindEvents();

  applyTheme();
  document.documentElement.lang = state.settings.lang;
  document.documentElement.dir = state.settings.lang === 'ar' ? 'rtl' : 'ltr';
  els('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });

  const hash = (location.hash || '').replace('#', '');
  showView(VIEWS.includes(hash) ? hash : 'home');
  icons();

  if (params.get('seed') === 'demo') {
    toast(state.settings.lang === 'ar' ? 'اتحمّلت بيانات تجريبية — امسحها من الإعدادات' : 'Demo data loaded — clear it in Settings');
  }
}

init();
