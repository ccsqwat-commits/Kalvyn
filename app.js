/* ==========================================================================
   Kalvyn - single file build
   --------------------------------------------------------------------------
   This one file replaces app.js and nothing else. index.html, styles.css and
   the two data files on the repo stay exactly as they are.

   Why it is safe to keep the old foods.js and images.js in place: they load
   BEFORE app.js (index.html order: foods.js, images.js, recognize.js, app.js),
   so the two assignments below run after them and win. app.js never reads the
   old globals again - it reads window.FOODS / window.DISH_IMAGES, which by then
   hold the audited data. Delete the old files and this still works, because
   the data lives here.

   The motion styles ride along at the top and are injected as a <style> tag
   appended to <head>, after the linked styles.css, so styles.css does not need
   to be touched either.
   ========================================================================== */

/* ---- dish data (audited: portions, units, calories, macros, names) ---- */
/* ==========================================================================
   Kalvyn - local food database
   --------------------------------------------------------------------------
   Everything the app knows about food lives in this one file.

   Each dish:
     id        short unique name, no spaces (used by the log)
     en / ar   dish name in English and in Arabic
     cuisine   'egypt' | 'gulf' | 'levant' | 'basic' | 'fruit'
     per100    calories, protein, carbs, fat for 100 g (or 100 ml for a drink),
               cooked / as served
     unit      'ml' for the drinks and soups. Left out means grams.
     oil       grams of oil per 100 that these numbers already contain.
               THIS IS THE WHOLE OIL RULE: no oil field, no oil row. A dish
               that is fried or that carries its fat inside it (tameya, feteer,
               bechamel, kunafa) has no field either, because there is no
               choice to offer: the oil is the dish. Only the 42 dishes where
               the cook decides the amount carry it.
     piece     the weight of one piece, for fruit and anything you count.
               pieceName / pieceName2 / pieceNameN are how that piece is
               written: one, two, three or more.
     portions  real weights: plate, half, spoon, loaf, piece, skewer, slice,
               cup, halfCup, bowl, bunch. Leave a key out and its chip is
               hidden. Every key listed here shows up as a chip.
     photo     true = this dish can be returned by the demo recognizer

   Values are typical averages for home cooking, not lab measurements.
   A plate of ful at home is not the same as a plate of ful at a restaurant:
   that is why the app lets you change the weight and the oil.

   Drinks and soups are per 100 ml, not per 100 g. Milk and soup are close
   enough to 1 g/ml that the numbers are the same either way.

   TO ADD A DISH: copy one block, change the values, save. That is all.
   ========================================================================== */

window.FOODS = [



  /* ---------------------------- Egypt ---------------------------------- */
  {
    id: 'ful', en: 'Ful medames', ar: 'فول مدمس', cuisine: 'egypt',
    per100: { kcal: 110, p: 7, c: 14, f: 3.5 },
    oil: 3,
    portions: { plate: 300, half: 150, spoon: 30 },
    photo: true
  },
  {
    id: 'ful-egg', en: 'Ful with egg', ar: 'فول بالبيض', cuisine: 'egypt',
    per100: { kcal: 165, p: 9.5, c: 14, f: 7.5 },
    oil: 4,
    portions: { plate: 350, half: 175 },
    photo: true
  },
  {
    id: 'tamia', en: 'Ta\'meya (falafel)', ar: 'طعمية', cuisine: 'egypt',
    per100: { kcal: 285, p: 8, c: 24, f: 17 },
    piece: 30,
    counts: [1, 2],
    pieceName: 'قرص', pieceName2: 'قرصين', pieceNameN: 'أقراص',
    portions: { plate: 120, half: 60, spoon: 30 },
    photo: true
  },
  {
    id: 'koshari', en: 'Koshari', ar: 'كشري', cuisine: 'egypt',
    per100: { kcal: 165, p: 5.5, c: 31, f: 1.8 },
    portions: { plate: 400, half: 200 },
    photo: true
  },
  {
    id: 'molokhia', en: 'Molokhia', ar: 'ملوخية', cuisine: 'egypt',
    per100: { kcal: 95, p: 5, c: 6, f: 5.5 },
    oil: 2.5,
    portions: { plate: 250, half: 125, spoon: 40 },
    photo: true
  },
  {
    id: 'rice', en: 'Rice with vermicelli', ar: 'رز بالشعرية', cuisine: 'egypt',
    per100: { kcal: 160, p: 3.4, c: 33, f: 2.3 },
    oil: 2,
    portions: { plate: 250, half: 125, spoon: 30 },
  },
  {
    id: 'baladi', en: 'Baladi bread', ar: 'عيش بلدي', cuisine: 'egypt',
    per100: { kcal: 265, p: 9, c: 52, f: 1.5 },
    portions: { loaf: 90, half: 45 }
  },
  {
    id: 'fino', en: 'Fino bread', ar: 'عيش فينو', cuisine: 'egypt',
    per100: { kcal: 285, p: 9, c: 54, f: 2.5 },
    portions: { loaf: 60, half: 30 }
  },
  {
    id: 'feteer', en: 'Feteer meshaltet', ar: 'فطير مشلتت', cuisine: 'egypt',
    per100: { kcal: 420, p: 8, c: 45, f: 24 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'hawawshi', en: 'Hawawshi', ar: 'حواوشي', cuisine: 'egypt',
    per100: { kcal: 280, p: 14, c: 24, f: 15 },
    piece: 180,
    counts: [1, 2],
    pieceName: 'رغيف', pieceName2: 'رغيفين', pieceNameN: 'أرغفة',
    photo: true
  },
  {
    id: 'chicken-grill', en: 'Grilled chicken', ar: 'فراخ مشوية', cuisine: 'egypt',
    per100: { kcal: 190, p: 27, c: 1, f: 9 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'chicken-breast', en: 'Grilled chicken breast', ar: 'صدور فراخ مشوية', cuisine: 'egypt',
    per100: { kcal: 165, p: 31, c: 0, f: 3.6 },
    portions: { plate: 180, half: 90 }
  },
  {
    id: 'kofta', en: 'Kofta', ar: 'كفتة', cuisine: 'egypt',
    per100: { kcal: 255, p: 17, c: 4, f: 19 },
    portions: { plate: 200, half: 100, skewer: 80 },
    photo: true
  },
  {
    id: 'shawarma-chicken', en: 'Chicken shawarma', ar: 'شاورما فراخ', cuisine: 'egypt',
    per100: { kcal: 195, p: 18, c: 8, f: 10 },
    portions: { plate: 250, half: 125 },
    photo: true
  },
  {
    id: 'shawarma-beef', en: 'Beef shawarma', ar: 'شاورما لحمة', cuisine: 'egypt',
    per100: { kcal: 245, p: 17, c: 8, f: 16 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'liver', en: 'Alexandrian liver', ar: 'كبدة إسكندراني', cuisine: 'egypt',
    per100: { kcal: 175, p: 20, c: 6, f: 8 },
    oil: 3,
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'bechamel', en: 'Pasta bechamel', ar: 'مكرونة بشاميل', cuisine: 'egypt',
    per100: { kcal: 225, p: 9, c: 23, f: 11 },
    portions: { plate: 350, half: 175 },
    photo: true
  },
  {
    id: 'mahshi', en: 'Stuffed vine leaves', ar: 'محشي ورق عنب', cuisine: 'egypt',
    per100: { kcal: 155, p: 4, c: 20, f: 6.5 },
    oil: 3,
    portions: { plate: 250, half: 125 },
    photo: true
  },
  {
    id: 'mahshi-pepper', en: 'Stuffed peppers', ar: 'محشي فلفل', cuisine: 'egypt',
    per100: { kcal: 140, p: 5, c: 18, f: 5.5 },
    oil: 2.5,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'salad', en: 'Baladi salad', ar: 'سلطة بلدي', cuisine: 'egypt',
    per100: { kcal: 50, p: 1.2, c: 6, f: 4.5 },
    oil: 4,
    portions: { plate: 150, half: 75, spoon: 30 },
  },
  {
    id: 'baba', en: 'Baba ghanoush', ar: 'بابا غنوج', cuisine: 'egypt',
    per100: { kcal: 130, p: 2.5, c: 8, f: 10 },
    oil: 5,
    portions: { plate: 150, half: 75, spoon: 30 }
  },
  {
    id: 'tahini', en: 'Tahini sauce', ar: 'طحينة', cuisine: 'egypt',
    per100: { kcal: 380, p: 10, c: 8, f: 32 },
    portions: { spoon: 20 },
  },
  {
    id: 'om-ali', en: 'Om Ali', ar: 'أم علي', cuisine: 'egypt',
    per100: { kcal: 260, p: 5, c: 30, f: 13 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'basbousa', en: 'Basbousa', ar: 'بسبوسة', cuisine: 'egypt',
    per100: { kcal: 350, p: 5, c: 55, f: 12 },
    portions: { piece: 50, plate: 140 },
  },
  {
    id: 'kunafa', en: 'Kunafa', ar: 'كنافة', cuisine: 'egypt',
    per100: { kcal: 380, p: 7, c: 45, f: 20 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'rice-milk', en: 'Rice pudding', ar: 'رز بلبن', cuisine: 'egypt',
    per100: { kcal: 165, p: 4, c: 27, f: 4.5 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'fish-fried', en: 'Fried fish', ar: 'سمك مقلي', cuisine: 'egypt',
    per100: { kcal: 230, p: 20, c: 8, f: 13 },
    portions: { plate: 200, half: 100 },
    photo: true
  },
  {
    id: 'fish-grill', en: 'Grilled fish', ar: 'سمك مشوي', cuisine: 'egypt',
    per100: { kcal: 130, p: 22, c: 0, f: 4.5 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'sayadiya', en: 'Sayadiya rice', ar: 'رز صيادية', cuisine: 'egypt',
    per100: { kcal: 175, p: 5, c: 30, f: 3.5 },
    oil: 2.5,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'egg-fried', en: 'Fried egg', ar: 'بيض مقلي', cuisine: 'egypt',
    per100: { kcal: 200, p: 13.5, c: 1, f: 15 },
    oil: 6,
    piece: 52,
    counts: [1, 2],
    pieceName: 'بيضة', pieceName2: 'بيضتين', pieceNameN: 'بيض',
  },
  {
    id: 'egg-boiled', en: 'Boiled egg', ar: 'بيض مسلوق', cuisine: 'egypt',
    per100: { kcal: 155, p: 13, c: 1.1, f: 10.5 },
    piece: 55,
    counts: [1, 2],
    pieceName: 'بيضة', pieceName2: 'بيضتين', pieceNameN: 'بيض',
  },
  {
    id: 'omelette', en: 'Omelette', ar: 'أومليت', cuisine: 'egypt',
    per100: { kcal: 185, p: 12, c: 2, f: 14 },
    oil: 6,
    piece: 120,
    counts: [1, 2],
    pieceName: 'أومليت', pieceName2: 'أومليتين', pieceNameN: 'أومليت',
  },
  {
    id: 'domiati', en: 'Domiati cheese', ar: 'جبنة دمياطي', cuisine: 'egypt',
    per100: { kcal: 290, p: 17, c: 2, f: 24 },
    piece: 30,
    counts: [1, 2],
    pieceName: 'قطعة', pieceName2: 'قطعتين', pieceNameN: 'قطع',
    portions: { spoon: 20 },
  },
  {
    id: 'white-cheese', en: 'White cheese', ar: 'جبنة بيضاء', cuisine: 'egypt',
    per100: { kcal: 255, p: 15, c: 3, f: 20 },
    piece: 30,
    counts: [1, 2],
    pieceName: 'قطعة', pieceName2: 'قطعتين', pieceNameN: 'قطع',
    portions: { spoon: 20 },
  },
  {
    id: 'yogurt', en: 'Plain yogurt', ar: 'زبادي', cuisine: 'egypt',
    per100: { kcal: 60, p: 4, c: 5, f: 2.8 },
    piece: 170,
    counts: [1, 2],
    pieceName: 'علبة', pieceName2: 'علبتين', pieceNameN: 'علب',
    portions: { spoon: 30 },
  },
  {
    id: 'bamya', en: 'Bamya stew', ar: 'بامية', cuisine: 'egypt',
    per100: { kcal: 95, p: 3, c: 8, f: 5.5 },
    oil: 3,
    portions: { plate: 250, half: 125, spoon: 40 }
  },
  {
    id: 'taro', en: 'Taro in greens (qolqas)', ar: 'قلقاس بالسلق', cuisine: 'egypt',
    per100: { kcal: 130, p: 2.5, c: 24, f: 3.2 },
    oil: 2.5,
    portions: { plate: 300, half: 150, spoon: 40 }
  },
  {
    id: 'khebeiza', en: 'Mallow stew (khebeiza)', ar: 'خبيزة', cuisine: 'egypt',
    per100: { kcal: 85, p: 3.5, c: 5, f: 5.5 },
    oil: 3,
    portions: { plate: 250, half: 125, spoon: 40 }
  },
  {
    id: 'fasolia', en: 'White bean stew', ar: 'فاصوليا بيضاء', cuisine: 'egypt',
    per100: { kcal: 120, p: 6, c: 15, f: 4 },
    oil: 2.5,
    portions: { plate: 250, half: 125, spoon: 40 }
  },
  {
    id: 'besara', en: 'Besara', ar: 'بصارة', cuisine: 'egypt',
    per100: { kcal: 130, p: 7, c: 17, f: 3.5 },
    oil: 2.5,
    portions: { plate: 300, half: 150, spoon: 40 }
  },
  {
    id: 'fattah', en: 'Fattah', ar: 'فتة', cuisine: 'egypt',
    per100: { kcal: 215, p: 8, c: 25, f: 9 },
    oil: 4,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'eggplant', en: 'Fried aubergine', ar: 'بتنجان مقلي', cuisine: 'egypt',
    per100: { kcal: 200, p: 1.5, c: 9, f: 17 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'fries', en: 'French fries', ar: 'بطاطس محمرة', cuisine: 'egypt',
    per100: { kcal: 312, p: 3.4, c: 41, f: 15 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'pasta', en: 'Pasta with sauce', ar: 'مكرونة بالصوص', cuisine: 'egypt',
    per100: { kcal: 160, p: 5, c: 28, f: 3.5 },
    oil: 2,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'mahshi-cabbage', en: 'Stuffed cabbage (mahshi koromb)', ar: 'محشي كرومب', cuisine: 'egypt',
    per100: { kcal: 105, p: 4, c: 12, f: 4.5 },
    oil: 3,
    portions: { plate: 300, half: 150, piece: 70 }
  },
  {
    id: 'mahshi-eggplant', en: 'Stuffed aubergine', ar: 'محشي باذنجان', cuisine: 'egypt',
    per100: { kcal: 125, p: 4, c: 12, f: 7 },
    oil: 3,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'mesakaa', en: 'Mesakaa (aubergine and mince)', ar: 'مسقعة', cuisine: 'egypt',
    per100: { kcal: 115, p: 4.5, c: 11, f: 6 },
    oil: 4,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'reqaq', en: 'Reqaq with meat', ar: 'رقاق باللحمة', cuisine: 'egypt',
    per100: { kcal: 215, p: 8, c: 24, f: 9.5 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'hamam-mahshi', en: 'Stuffed pigeon', ar: 'حمام محشي', cuisine: 'egypt',
    per100: { kcal: 195, p: 17, c: 6, f: 11 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'mombar', en: 'Mombar (stuffed sausage casing)', ar: 'ممبار', cuisine: 'egypt',
    per100: { kcal: 235, p: 8, c: 21, f: 13 },
    portions: { plate: 200, piece: 60, half: 100 }
  },
  {
    id: 'kaware', en: 'Kaware (trotters stew)', ar: 'كوارع', cuisine: 'egypt',
    per100: { kcal: 185, p: 18, c: 1, f: 12 },
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'fesikh', en: 'Fesikh (salted mullet)', ar: 'فسيخ', cuisine: 'egypt',
    per100: { kcal: 250, p: 24, c: 1, f: 17 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'ringa', en: 'Smoked herring (ringa)', ar: 'رنجة', cuisine: 'egypt',
    per100: { kcal: 235, p: 22, c: 0.5, f: 15 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'kebab', en: 'Kebab', ar: 'كباب', cuisine: 'egypt',
    per100: { kcal: 255, p: 20, c: 2, f: 19 },
    portions: { plate: 200, skewer: 80, half: 100 }
  },
  {
    id: 'cane-juice', en: 'Sugarcane juice', ar: 'عصير قصب', cuisine: 'egypt',
    per100: { kcal: 70, p: 0.2, c: 17, f: 0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: 'tamarind', en: 'Tamarind drink', ar: 'تمر هندي', cuisine: 'egypt',
    per100: { kcal: 52, p: 0.3, c: 13, f: 0.1 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: 'lentil-soup', en: 'Lentil soup', ar: 'شوربة عدس', cuisine: 'egypt',
    per100: { kcal: 72, p: 4, c: 11, f: 2 },
    oil: 1.5,
    unit: 'ml',
    portions: { bowl: 300, cup: 240 },
  },
  {
    id: 'lisan-asfour', en: 'Orzo with rice (lisan asfour)', ar: 'لسان عصفور', cuisine: 'egypt',
    per100: { kcal: 155, p: 5, c: 25, f: 3.5 },
    oil: 2.5,
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'roz-moaammar', en: 'Moaammar rice', ar: 'أرز معمر', cuisine: 'egypt',
    per100: { kcal: 185, p: 6, c: 23, f: 7 },
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'batatas-oven', en: 'Roast potatoes', ar: 'بطاطس بالفرن', cuisine: 'egypt',
    per100: { kcal: 135, p: 2.5, c: 21, f: 4.5 },
    oil: 4,
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'batata-sweet-roast', en: 'Roast sweet potato', ar: 'بطاطا حلوة مشوية', cuisine: 'egypt',
    per100: { kcal: 90, p: 2, c: 21, f: 0.2 },
    portions: { plate: 250, half: 125 },
    photo: true
  },
  {
    id: 'batata-sweet-boil', en: 'Boiled sweet potato', ar: 'بطاطا حلوة مسلوقة', cuisine: 'egypt',
    per100: { kcal: 76, p: 1.4, c: 18, f: 0.1 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'batata-sweet-fry', en: 'Fried sweet potato', ar: 'بطاطا حلوة مقلية', cuisine: 'egypt',
    per100: { kcal: 245, p: 2.5, c: 32, f: 11 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'batatas-boil', en: 'Boiled potatoes', ar: 'بطاطس مسلوقة', cuisine: 'egypt',
    per100: { kcal: 87, p: 2, c: 20, f: 0.1 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'ful-oil', en: 'Ful in hot oil', ar: 'فول بالزيت الحار', cuisine: 'egypt',
    per100: { kcal: 150, p: 7, c: 14, f: 7 },
    portions: { plate: 300, half: 150, spoon: 30 }
  },
  {
    id: 'kebda-baladi', en: 'Pan-fried liver (baladi)', ar: 'كبدة بلدي', cuisine: 'egypt',
    per100: { kcal: 195, p: 20, c: 4, f: 10.5 },
    oil: 4,
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'bory-fish', en: 'Grilled bory fish', ar: 'سمك بوري مشوي', cuisine: 'egypt',
    per100: { kcal: 165, p: 20, c: 0, f: 9 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'tilapia', en: 'Grilled tilapia', ar: 'سمك بلطي مشوي', cuisine: 'egypt',
    per100: { kcal: 128, p: 26, c: 0, f: 2.7 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'sardine', en: 'Sardines', ar: 'سردين', cuisine: 'egypt',
    per100: { kcal: 210, p: 20, c: 0.5, f: 14 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'duck-mahshi', en: 'Stuffed duck', ar: 'بط محشي', cuisine: 'egypt',
    per100: { kcal: 255, p: 16, c: 8, f: 17 },
    portions: { plate: 250, half: 125 }
  },
  {
    id: 'sogaa', en: 'Alexandrian sausage (sogok)', ar: 'سجق إسكندراني', cuisine: 'egypt',
    per100: { kcal: 295, p: 14, c: 6, f: 24 },
    portions: { plate: 200, half: 100 },
  },
  {
    id: 'romi-cheese', en: 'Romi cheese', ar: 'جبنة رومي', cuisine: 'egypt',
    per100: { kcal: 380, p: 25, c: 2, f: 30 },
    portions: { piece: 30, slice: 20 },
  },
  {
    id: 'basturma', en: 'Basturma', ar: 'بسطرمة', cuisine: 'egypt',
    per100: { kcal: 255, p: 30, c: 2, f: 14 },
    portions: { plate: 100, slice: 20 }
  },
  {
    id: 'halawa', en: 'Halawa tahinia', ar: 'حلاوة طحينية', cuisine: 'egypt',
    per100: { kcal: 505, p: 12, c: 55, f: 27 },
    portions: { piece: 30, plate: 60 }
  },
  {
    id: 'sahlab', en: 'Sahlab', ar: 'سحلب', cuisine: 'egypt',
    per100: { kcal: 95, p: 2, c: 18, f: 1.5 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: 'karkade', en: 'Hibiscus (karkade)', ar: 'كركديه', cuisine: 'egypt',
    per100: { kcal: 40, p: 0, c: 10, f: 0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: 'torshi', en: 'Pickles (torshi)', ar: 'طرشي', cuisine: 'egypt',
    per100: { kcal: 32, p: 1, c: 5.5, f: 0.3 },
    portions: { spoon: 30, plate: 100 }
  },
  {
    id: 'ghorayeba', en: 'Ghorayeba', ar: 'غريبة', cuisine: 'egypt',
    per100: { kcal: 480, p: 6, c: 58, f: 25 },
    portions: { piece: 20, plate: 60 }
  },
  {
    id: 'egga', en: 'Vegetable eggah', ar: 'عجة بالخضار', cuisine: 'egypt',
    per100: { kcal: 165, p: 9, c: 8, f: 11 },
    oil: 5,
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'chicken-pane', en: 'Breaded chicken (panée)', ar: 'فراخ بانيه', cuisine: 'egypt',
    per100: { kcal: 250, p: 20, c: 14, f: 13 },
    portions: { plate: 200, half: 100, piece: 90 }
  },
  /* ----------------------------- Gulf ---------------------------------- */
  {
    id: 'kabsa', en: 'Chicken kabsa', ar: 'كبسة فراخ', cuisine: 'gulf',
    per100: { kcal: 200, p: 10, c: 25, f: 6.5 },
    oil: 3,
    portions: { plate: 400, half: 200 },
    photo: true
  },
  {
    id: 'mandi', en: 'Lamb mandi', ar: 'مندي لحم', cuisine: 'gulf',
    per100: { kcal: 210, p: 11, c: 24, f: 8 },
    portions: { plate: 400, half: 200 },
    photo: true
  },
  {
    id: 'machboos', en: 'Machboos', ar: 'مجبوس', cuisine: 'gulf',
    per100: { kcal: 195, p: 10, c: 26, f: 6 },
    oil: 3,
    portions: { plate: 400, half: 200 }
  },
  {
    id: 'harees', en: 'Harees', ar: 'هريس', cuisine: 'gulf',
    per100: { kcal: 140, p: 6, c: 18, f: 4.5 },
    portions: { plate: 300, half: 150, spoon: 40 }
  },
  {
    id: 'jareesh', en: 'Jareesh', ar: 'جريش', cuisine: 'gulf',
    per100: { kcal: 130, p: 5, c: 20, f: 3 },
    oil: 2.5,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'saleeg', en: 'Saleeg', ar: 'سليق', cuisine: 'gulf',
    per100: { kcal: 150, p: 6, c: 22, f: 3.5 },
    portions: { plate: 350, half: 175 }
  },
  {
    id: 'mutabbaq', en: 'Mutabbaq', ar: 'مطبق', cuisine: 'gulf',
    per100: { kcal: 245, p: 9, c: 27, f: 11 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'sambusa', en: 'Sambusa', ar: 'سمبوسة', cuisine: 'gulf',
    per100: { kcal: 290, p: 7, c: 28, f: 16 },
    portions: { piece: 35, plate: 105 },
  },
  {
    id: 'luqaimat', en: 'Luqaimat', ar: 'لقيمات', cuisine: 'gulf',
    per100: { kcal: 330, p: 4, c: 50, f: 12 },
    portions: { piece: 10, plate: 100 },
  },
  {
    id: 'dates', en: 'Dates', ar: 'تمر', cuisine: 'gulf',
    per100: { kcal: 314, p: 2.5, c: 75, f: 0.4 },
    piece: 8,
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { plate: 40, half: 20 }
  },
  {
    id: 'basmati', en: 'Basmati rice', ar: 'رز بسمتي', cuisine: 'gulf',
    per100: { kcal: 150, p: 3, c: 32, f: 2.2 },
    oil: 2,
    portions: { plate: 250, half: 125, spoon: 30 },
  },
  {
    id: 'shakshuka', en: 'Shakshuka', ar: 'شكشوكة', cuisine: 'gulf',
    per100: { kcal: 105, p: 5, c: 6, f: 6.5 },
    oil: 5,
    portions: { plate: 250, half: 125 },
    photo: true
  },
  {
    id: 'lamb-chops', en: 'Grilled lamb chops', ar: 'ريش غنم', cuisine: 'gulf',
    per100: { kcal: 290, p: 24, c: 0, f: 21 },
    portions: { piece: 60, plate: 200 },
  },
  {
    id: 'biryani', en: 'Chicken biryani', ar: 'برياني فراخ', cuisine: 'gulf',
    per100: { kcal: 190, p: 9, c: 26, f: 5.5 },
    oil: 3,
    portions: { plate: 350, half: 175 },
    photo: true
  },
  /* ------------------------ Levant / North Africa ----------------------- */
  {
    id: 'hummus', en: 'Hummus', ar: 'حمص', cuisine: 'levant',
    per100: { kcal: 165, p: 8, c: 14, f: 10 },
    oil: 4,
    portions: { plate: 150, half: 75, spoon: 30 }
  },
  {
    id: 'fattoush', en: 'Fattoush', ar: 'فتوش', cuisine: 'levant',
    per100: { kcal: 85, p: 1.5, c: 10, f: 5.5 },
    oil: 5,
    portions: { plate: 200, half: 100 },
    photo: true
  },
  {
    id: 'tabbouleh', en: 'Tabbouleh', ar: 'تبولة', cuisine: 'levant',
    per100: { kcal: 110, p: 2, c: 14, f: 5.5 },
    oil: 5,
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'kibbeh', en: 'Kibbeh', ar: 'كبة', cuisine: 'levant',
    per100: { kcal: 235, p: 12, c: 15, f: 14 },
    portions: { piece: 50, plate: 120 },
  },
  {
    id: 'halloumi', en: 'Grilled halloumi', ar: 'حلوم مشوي', cuisine: 'levant',
    per100: { kcal: 320, p: 22, c: 2, f: 25 },
    portions: { piece: 30, plate: 80 },
  },
  {
    id: 'labneh', en: 'Labneh', ar: 'لبنة', cuisine: 'levant',
    per100: { kcal: 150, p: 8, c: 6, f: 11 },
    portions: { plate: 100, half: 50, spoon: 30 }
  },
  {
    id: 'tawook', en: 'Shish tawook', ar: 'شيش طاووق', cuisine: 'levant',
    per100: { kcal: 175, p: 25, c: 2, f: 7.5 },
    portions: { plate: 220, half: 110, skewer: 110 },
    photo: true
  },
  {
    id: 'mansaf', en: 'Mansaf', ar: 'منسف', cuisine: 'levant',
    per100: { kcal: 200, p: 10, c: 22, f: 8 },
    oil: 4,
    portions: { plate: 400, half: 200 }
  },
  {
    id: 'maqluba', en: 'Maqluba', ar: 'مقلوبة', cuisine: 'levant',
    per100: { kcal: 180, p: 9, c: 22, f: 6 },
    oil: 4,
    portions: { plate: 350, half: 175 },
    photo: true
  },
  {
    id: 'musakhan', en: 'Musakhan', ar: 'مسخن', cuisine: 'levant',
    per100: { kcal: 235, p: 13, c: 22, f: 11 },
    oil: 6,
    portions: { plate: 350, half: 175 }
  },
  {
    id: 'couscous', en: 'Couscous', ar: 'كسكسي', cuisine: 'levant',
    per100: { kcal: 150, p: 4.5, c: 28, f: 2.7 },
    oil: 2.5,
    portions: { plate: 300, half: 150 },
  },
  {
    id: 'tagine', en: 'Chicken tagine', ar: 'طاجن دجاج', cuisine: 'levant',
    per100: { kcal: 160, p: 13, c: 8, f: 8.5 },
    oil: 3,
    portions: { plate: 300, half: 150 }
  },
  {
    id: 'harira', en: 'Harira soup', ar: 'حريرة', cuisine: 'levant',
    per100: { kcal: 75, p: 4, c: 9, f: 2.5 },
    unit: 'ml',
    oil: 1.5,
    portions: { bowl: 300, cup: 240 }
  },
  {
    id: 'baklava', en: 'Baklava', ar: 'بقلاوة', cuisine: 'levant',
    per100: { kcal: 430, p: 6, c: 45, f: 26 },
    portions: { piece: 30, plate: 80 },
  },
  {
    id: 'muhalabia', en: 'Muhalabia', ar: 'مهلبية', cuisine: 'levant',
    per100: { kcal: 130, p: 3, c: 21, f: 4 },
    portions: { plate: 180, half: 90 }
  },
  /* ------------------------ Basics and extras -------------------------- */
  {
    id: 'olive-oil', en: 'Olive oil', ar: 'زيت زيتون', cuisine: 'basic',
    per100: { kcal: 884, p: 0, c: 0, f: 100 },
    portions: { spoon: 14 }
  },
  {
    id: 'ghee', en: 'Ghee (samna)', ar: 'سمنة', cuisine: 'basic',
    per100: { kcal: 900, p: 0, c: 0, f: 100 },
    portions: { spoon: 14 },
  },
  {
    id: 'sugar', en: 'Sugar', ar: 'سكر', cuisine: 'basic',
    per100: { kcal: 400, p: 0, c: 100, f: 0 },
    portions: { spoon: 12 }
  },
  {
    id: 'milk', en: 'Full-fat milk', ar: 'لبن كامل', cuisine: 'basic',
    per100: { kcal: 62, p: 3.2, c: 4.8, f: 3.3 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  /* ------------------------------ Fruit -------------------------------- */
  {
    id: 'apple', en: 'Apple', ar: 'تفاح', cuisine: 'fruit',
    per100: { kcal: 52, p: 0.3, c: 14, f: 0.2 },
    piece: 180,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'banana', en: 'Banana', ar: 'موز', cuisine: 'fruit',
    per100: { kcal: 89, p: 1.1, c: 22.8, f: 0.3 },
    piece: 118,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'orange', en: 'Orange', ar: 'برتقال', cuisine: 'fruit',
    per100: { kcal: 47, p: 0.9, c: 11.8, f: 0.1 },
    piece: 140,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'mandarin', en: 'Mandarin', ar: 'يوسفي', cuisine: 'fruit',
    per100: { kcal: 53, p: 0.8, c: 13.3, f: 0.3 },
    piece: 70,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'mango', en: 'Mango', ar: 'مانجو', cuisine: 'fruit',
    per100: { kcal: 60, p: 0.8, c: 15, f: 0.4 },
    piece: 200,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'strawberry', en: 'Strawberry', ar: 'فراولة', cuisine: 'fruit',
    per100: { kcal: 32, p: 0.7, c: 7.7, f: 0.3 },
    piece: 12,
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'grapes', en: 'Grapes', ar: 'عنب', cuisine: 'fruit',
    per100: { kcal: 69, p: 0.7, c: 18.1, f: 0.2 },
    piece: 5,
    counts: [10, 20],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { bunch: 150 },
  },
  {
    id: 'watermelon', en: 'Watermelon', ar: 'بطيخ', cuisine: 'fruit',
    per100: { kcal: 30, p: 0.6, c: 7.6, f: 0.15 },
    portions: { slice: 300, cup: 150 }
  },
  {
    id: 'cantaloupe', en: 'Cantaloupe melon', ar: 'شمام', cuisine: 'fruit',
    per100: { kcal: 34, p: 0.8, c: 8.2, f: 0.2 },
    portions: { slice: 200, cup: 160 }
  },
  {
    id: 'guava', en: 'Guava', ar: 'جوافة', cuisine: 'fruit',
    per100: { kcal: 68, p: 2.6, c: 14.3, f: 1 },
    piece: 100,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'pomegranate', en: 'Pomegranate', ar: 'رمان', cuisine: 'fruit',
    per100: { kcal: 83, p: 1.7, c: 18.7, f: 1.2 },
    piece: 140,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { cup: 175 }
  },
  {
    id: 'fig', en: 'Fig', ar: 'تين', cuisine: 'fruit',
    per100: { kcal: 74, p: 0.8, c: 19.2, f: 0.3 },
    piece: 50,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'prickly-pear', en: 'Prickly pear', ar: 'تين شوكي', cuisine: 'fruit',
    per100: { kcal: 41, p: 0.7, c: 9.6, f: 0.5 },
    piece: 100,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'peach', en: 'Peach', ar: 'خوخ', cuisine: 'fruit',
    per100: { kcal: 39, p: 0.9, c: 9.5, f: 0.3 },
    piece: 150,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'apricot', en: 'Apricot', ar: 'مشمش', cuisine: 'fruit',
    per100: { kcal: 48, p: 1.4, c: 11.1, f: 0.4 },
    piece: 35,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'plum', en: 'Plum', ar: 'برقوق', cuisine: 'fruit',
    per100: { kcal: 46, p: 0.7, c: 11.4, f: 0.3 },
    piece: 66,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'pear', en: 'Pear', ar: 'كمثرى', cuisine: 'fruit',
    per100: { kcal: 57, p: 0.4, c: 15.2, f: 0.1 },
    piece: 178,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'kiwi', en: 'Kiwi', ar: 'كيوي', cuisine: 'fruit',
    per100: { kcal: 61, p: 1.1, c: 14.7, f: 0.5 },
    piece: 69,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'pineapple', en: 'Pineapple', ar: 'أناناس', cuisine: 'fruit',
    per100: { kcal: 50, p: 0.5, c: 13.1, f: 0.1 },
    portions: { slice: 80, cup: 165 }
  },
  {
    id: 'grapefruit', en: 'Grapefruit', ar: 'جريب فروت', cuisine: 'fruit',
    per100: { kcal: 42, p: 0.8, c: 10.7, f: 0.1 },
    piece: 250,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { half: 125 }
  },
  {
    id: 'lemon', en: 'Lemon', ar: 'ليمون', cuisine: 'fruit',
    per100: { kcal: 29, p: 1.1, c: 9.3, f: 0.3 },
    piece: 58,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'cherry', en: 'Cherry', ar: 'كرز', cuisine: 'fruit',
    per100: { kcal: 63, p: 1.1, c: 16, f: 0.2 },
    piece: 8,
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { cup: 138 }
  },
  {
    id: 'persimmon', en: 'Persimmon', ar: 'كاكا', cuisine: 'fruit',
    per100: { kcal: 70, p: 0.6, c: 18.6, f: 0.2 },
    piece: 168,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'custard-apple', en: 'Custard apple', ar: 'قشطة', cuisine: 'fruit',
    per100: { kcal: 101, p: 1.7, c: 25.2, f: 0.6 },
    piece: 200,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'loquat', en: 'Loquat', ar: 'أكيدنيا', cuisine: 'fruit',
    per100: { kcal: 47, p: 0.4, c: 12.1, f: 0.2 },
    piece: 15,
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'mulberry', en: 'Mulberry', ar: 'توت', cuisine: 'fruit',
    per100: { kcal: 43, p: 1.4, c: 9.8, f: 0.4 },
    portions: { cup: 140 }
  },
  {
    id: 'jujube', en: 'Jujube', ar: 'عناب', cuisine: 'fruit',
    per100: { kcal: 79, p: 1.2, c: 20.2, f: 0.2 },
    piece: 14,
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'quince', en: 'Quince', ar: 'سفرجل', cuisine: 'fruit',
    per100: { kcal: 57, p: 0.4, c: 15.3, f: 0.1 },
    piece: 92,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'papaya', en: 'Papaya', ar: 'بابايا', cuisine: 'fruit',
    per100: { kcal: 43, p: 0.5, c: 10.8, f: 0.3 },
    portions: { slice: 150, cup: 145 }
  },
  {
    id: 'avocado', en: 'Avocado', ar: 'أفوكادو', cuisine: 'fruit',
    per100: { kcal: 160, p: 2, c: 8.5, f: 14.7 },
    piece: 136,
    counts: [1, 2],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { half: 68 }
  }

];

/* ---- dish photos: Wikimedia Commons, licence-checked ---- */
/* Kalvyn - dish photos
   Every entry: thumb (250px), hero (960px), and the credit line for the
   licences that need one. CC0 and public domain dishes have no credit field.
   Images are served from Wikimedia's CDN; nothing is bundled with the app.
   Full credits: Settings > Credits. */

window.DISH_IMAGES = {
  apple: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Whole_apple_and_bitten_apple.jpg/250px-Whole_apple_and_bitten_apple.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Whole_apple_and_bitten_apple.jpg/960px-Whole_apple_and_bitten_apple.jpg', credit: 'صورة: Lucíola Correia · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Whole_apple_and_bitten_apple.jpg' },
  apricot: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Apricots.jpg/250px-Apricots.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Apricots.jpg/960px-Apricots.jpg', credit: 'صورة: Fir0002 · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Apricots.jpg' },
  avocado: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Liat_Portal_for_Foodie_Disorder_-_Avocado_halves.jpg/250px-Liat_Portal_for_Foodie_Disorder_-_Avocado_halves.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Liat_Portal_for_Foodie_Disorder_-_Avocado_halves.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Avocado_halves.jpg', credit: 'صورة: HaJunkiyada · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Avocado_halves.jpg' },
  baba: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Baba_Ghanoush.jpg/250px-Baba_Ghanoush.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Baba_Ghanoush.jpg/960px-Baba_Ghanoush.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Baba_Ghanoush.jpg' },
  baklava: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Baklava_-_Turkish_special%2C_80-ply.JPEG/250px-Baklava_-_Turkish_special%2C_80-ply.JPEG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Baklava_-_Turkish_special%2C_80-ply.JPEG/960px-Baklava_-_Turkish_special%2C_80-ply.JPEG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Baklava_-_Turkish_special,_80-ply.JPEG' },
  baladi: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Baladi_bread.JPG/250px-Baladi_bread.JPG', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Baladi_bread.JPG/960px-Baladi_bread.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Baladi_bread.JPG' },
  bamya: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bamya_%28stew_with_veal%29.jpg/250px-Bamya_%28stew_with_veal%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bamya_%28stew_with_veal%29.jpg/960px-Bamya_%28stew_with_veal%29.jpg', credit: 'صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bamya_(stew_with_veal).jpg' },
  banana: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Cavendish_banana_from_Maracaibo.jpg/250px-Cavendish_banana_from_Maracaibo.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Cavendish_banana_from_Maracaibo.jpg/960px-Cavendish_banana_from_Maracaibo.jpg', credit: 'صورة: Wilfredo Rodríguez (Wilfredor) · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Cavendish_banana_from_Maracaibo.jpg' },
  basbousa: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Basboosa.jpg/250px-Basboosa.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Basboosa.jpg/960px-Basboosa.jpg', credit: 'صورة: stu_spivack · CC BY-SA 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Basboosa.jpg' },
  basmati: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Basmati_rice_in_pot.jpg/250px-Basmati_rice_in_pot.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Basmati_rice_in_pot.jpg/960px-Basmati_rice_in_pot.jpg', credit: 'صورة: Anselm Schüler · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Basmati_rice_in_pot.jpg' },
  'batata-sweet-roast': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Roasted_Sweet_Potato_%2893004%29.jpg/250px-Roasted_Sweet_Potato_%2893004%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Roasted_Sweet_Potato_%2893004%29.jpg/960px-Roasted_Sweet_Potato_%2893004%29.jpg', credit: 'صورة: Nizil Shah · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Roasted_Sweet_Potato_(93004).jpg' },
  'batatas-boil': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Boiled%2C_floury_potatoes_%285299865427%29.jpg/250px-Boiled%2C_floury_potatoes_%285299865427%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Boiled%2C_floury_potatoes_%285299865427%29.jpg', credit: 'صورة: benjgibbs · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Boiled,_floury_potatoes_(5299865427).jpg' },
  'batatas-oven': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Roasted_potatoes_in_bowl.jpg/250px-Roasted_potatoes_in_bowl.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Roasted_potatoes_in_bowl.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Roasted_potatoes_in_bowl.jpg' },
  bechamel: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Macarona_bechamel.jpg/250px-Macarona_bechamel.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Macarona_bechamel.jpg/960px-Macarona_bechamel.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Macarona_bechamel.jpg' },
  besara: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Bissara_%28Moroccan_Dip%29.JPG/250px-Bissara_%28Moroccan_Dip%29.JPG', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Bissara_%28Moroccan_Dip%29.JPG/960px-Bissara_%28Moroccan_Dip%29.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bissara_(Moroccan_Dip).JPG' },
  biryani: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/A_home_made_plate_of_mutton_biryani_served_with_chicken_kassa_cooked_in_the_bengali_style.jpg/250px-A_home_made_plate_of_mutton_biryani_served_with_chicken_kassa_cooked_in_the_bengali_style.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/A_home_made_plate_of_mutton_biryani_served_with_chicken_kassa_cooked_in_the_bengali_style.jpg/960px-A_home_made_plate_of_mutton_biryani_served_with_chicken_kassa_cooked_in_the_bengali_style.jpg', credit: 'صورة: Subhrajyoti07 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:A_home_made_plate_of_mutton_biryani_served_with_chicken_kassa_cooked_in_the_bengali_style.jpg' },
  'cane-juice': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Sugarcane_juice_Flavours.jpg/250px-Sugarcane_juice_Flavours.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Sugarcane_juice_Flavours.jpg/960px-Sugarcane_juice_Flavours.jpg', credit: 'صورة: Sayhi2kojo · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Sugarcane_juice_Flavours.jpg' },
  cantaloupe: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Cantaloupe_cut_and_whole.jpg/250px-Cantaloupe_cut_and_whole.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Cantaloupe_cut_and_whole.jpg/960px-Cantaloupe_cut_and_whole.jpg', credit: 'صورة: Atomicbre at English Wikipedia · CC BY 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Cantaloupe_cut_and_whole.jpg' },
  cherry: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Cherry_Stella444.jpg/250px-Cherry_Stella444.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Cherry_Stella444.jpg/960px-Cherry_Stella444.jpg', credit: 'صورة: Benjamint444, edited by Fir0002 · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Cherry_Stella444.jpg' },
  'chicken-grill': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Grilled_chicken_and_risotto.jpg/250px-Grilled_chicken_and_risotto.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Grilled_chicken_and_risotto.jpg/960px-Grilled_chicken_and_risotto.jpg', credit: 'صورة: Infrogmation of New Orleans · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Grilled_chicken_and_risotto.jpg' },
  couscous: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/%D9%85%D8%B3%D9%81%D9%88%D9%81_%D8%AA%D9%88%D9%86%D8%B3%D9%8A_%D8%A8%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%86_%D9%88%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%A8.jpg/250px-%D9%85%D8%B3%D9%81%D9%88%D9%81_%D8%AA%D9%88%D9%86%D8%B3%D9%8A_%D8%A8%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%86_%D9%88%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%A8.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/%D9%85%D8%B3%D9%81%D9%88%D9%81_%D8%AA%D9%88%D9%86%D8%B3%D9%8A_%D8%A8%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%86_%D9%88%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%A8.jpg/960px-%D9%85%D8%B3%D9%81%D9%88%D9%81_%D8%AA%D9%88%D9%86%D8%B3%D9%8A_%D8%A8%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%86_%D9%88%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%A8.jpg', credit: 'صورة: Habib M\'henni · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:%D9%85%D8%B3%D9%81%D9%88%D9%81_%D8%AA%D9%88%D9%86%D8%B3%D9%8A_%D8%A8%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%86_%D9%88%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%A8.jpg' },
  'custard-apple': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Cherimoya_fruit_basket.jpg/250px-Cherimoya_fruit_basket.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Cherimoya_fruit_basket.jpg/960px-Cherimoya_fruit_basket.jpg', credit: 'صورة: Marcelo RosaMelo · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Cherimoya_fruit_basket.jpg' },
  dates: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Mazafati_dates_-_whole%2C_halved_and_seed.jpg/250px-Mazafati_dates_-_whole%2C_halved_and_seed.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Mazafati_dates_-_whole%2C_halved_and_seed.jpg/960px-Mazafati_dates_-_whole%2C_halved_and_seed.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mazafati_dates_-_whole,_halved_and_seed.jpg' },
  domiati: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Domiati_cheese.jpg/250px-Domiati_cheese.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Domiati_cheese.jpg/960px-Domiati_cheese.jpg', credit: 'صورة: MartinKassemJ120 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Domiati_cheese.jpg' },
  'egg-boiled': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Boiled_Egg_-_Crossection.jpg/250px-Boiled_Egg_-_Crossection.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Boiled_Egg_-_Crossection.jpg/960px-Boiled_Egg_-_Crossection.jpg', credit: 'صورة: Ramesh NG · CC BY-SA 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Boiled_Egg_-_Crossection.jpg' },
  'egg-fried': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Fried_egg_sunny_side_up_6.jpg/250px-Fried_egg_sunny_side_up_6.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Fried_egg_sunny_side_up_6.jpg/960px-Fried_egg_sunny_side_up_6.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fried_egg_sunny_side_up_6.jpg' },
  fattoush: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Fattoush.JPG/250px-Fattoush.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Fattoush.JPG/960px-Fattoush.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fattoush.JPG' },
  fesikh: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Fesikh-Desouk.JPG/250px-Fesikh-Desouk.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Fesikh-Desouk.JPG/960px-Fesikh-Desouk.JPG', credit: 'صورة: Faris knight · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fesikh-Desouk.JPG' },
  feteer: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Egyptian-food-16.jpg/250px-Egyptian-food-16.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Egyptian-food-16.jpg/960px-Egyptian-food-16.jpg', credit: 'صورة: Mohamed Ouda · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Egyptian-food-16.jpg' },
  fig: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Fig_%28Ficus_carica%29_fruit_halved.jpg/250px-Fig_%28Ficus_carica%29_fruit_halved.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Fig_%28Ficus_carica%29_fruit_halved.jpg/960px-Fig_%28Ficus_carica%29_fruit_halved.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fig_(Ficus_carica)_fruit_halved.jpg' },
  'fish-fried': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Fried_Fish_2.jpg/250px-Fried_Fish_2.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Fried_Fish_2.jpg/960px-Fried_Fish_2.jpg', credit: 'صورة: Gaurav Dhwaj Khadka · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fried_Fish_2.jpg' },
  'fish-grill': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/140531_Forellen_auf_dem_Grill.jpg/250px-140531_Forellen_auf_dem_Grill.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/140531_Forellen_auf_dem_Grill.jpg/960px-140531_Forellen_auf_dem_Grill.jpg', credit: 'صورة: Ansgar Koreng · CC BY-SA 3.0 de · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:140531_Forellen_auf_dem_Grill.jpg' },
  ful: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Ful_Mudammas.jpg/250px-Ful_Mudammas.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Ful_Mudammas.jpg/960px-Ful_Mudammas.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Ful_Mudammas.jpg' },
  'ful-egg': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/EgFoodFulWithEgg.jpg/250px-EgFoodFulWithEgg.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/EgFoodFulWithEgg.jpg', credit: 'صورة: Roland Unger · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:EgFoodFulWithEgg.jpg' },
  ghee: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/250px-Butterschmalz-3.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/960px-Butterschmalz-3.jpg', credit: 'صورة: Rainer Z · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Butterschmalz-3.jpg' },
  ghorayeba: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gurabija_%28%D0%B3%D1%83%D1%80%D0%B0%D0%B1%D0%B8%D1%98%D0%B0%2CQurabiya%3B_Cuisine_of_Serbia%29.jpg/250px-Gurabija_%28%D0%B3%D1%83%D1%80%D0%B0%D0%B1%D0%B8%D1%98%D0%B0%2CQurabiya%3B_Cuisine_of_Serbia%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gurabija_%28%D0%B3%D1%83%D1%80%D0%B0%D0%B1%D0%B8%D1%98%D0%B0%2CQurabiya%3B_Cuisine_of_Serbia%29.jpg/960px-Gurabija_%28%D0%B3%D1%83%D1%80%D0%B0%D0%B1%D0%B8%D1%98%D0%B0%2CQurabiya%3B_Cuisine_of_Serbia%29.jpg', credit: 'صورة: Petar Milošević · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Gurabija_(%D0%B3%D1%83%D1%80%D0%B0%D0%B1%D0%B8%D1%98%D0%B0,Qurabiya;_Cuisine_of_Serbia).jpg' },
  grapefruit: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Citrus_paradisi_%28Grapefruit%2C_pink%29_white_bg.jpg/250px-Citrus_paradisi_%28Grapefruit%2C_pink%29_white_bg.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Citrus_paradisi_%28Grapefruit%2C_pink%29_white_bg.jpg/960px-Citrus_paradisi_%28Grapefruit%2C_pink%29_white_bg.jpg', credit: 'صورة: א (Aleph) · CC BY-SA 2.5 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Citrus_paradisi_(Grapefruit,_pink)_white_bg.jpg' },
  grapes: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/2019-10-11_00_15_02_A_bunch_of_Dayka_Hackett_Flavor_Grown_Fresh_and_Delicious_Red_Seedless_Table_Grapes_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/250px-thumbnail.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/2019-10-11_00_15_02_A_bunch_of_Dayka_Hackett_Flavor_Grown_Fresh_and_Delicious_Red_Seedless_Table_Grapes_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-thumbnail.jpg', credit: 'صورة: Famartin · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:2019-10-11_00_15_02_A_bunch_of_Dayka_Hackett_Flavor_Grown_Fresh_and_Delicious_Red_Seedless_Table_Grapes_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg' },
  guava: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Goiaba_vermelha.jpg/250px-Goiaba_vermelha.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Goiaba_vermelha.jpg/960px-Goiaba_vermelha.jpg', credit: 'صورة: Rodrigo.Argenton · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Goiaba_vermelha.jpg' },
  halawa: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/%D8%AD%D9%84%D8%A7%D9%88%D8%A9_%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9_%281%29.jpg/250px-%D8%AD%D9%84%D8%A7%D9%88%D8%A9_%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9_%281%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/%D8%AD%D9%84%D8%A7%D9%88%D8%A9_%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9_%281%29.jpg/960px-%D8%AD%D9%84%D8%A7%D9%88%D8%A9_%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9_%281%29.jpg', credit: 'صورة: Mohammed Qays Kazem · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:%D8%AD%D9%84%D8%A7%D9%88%D8%A9_%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9_(1).jpg' },
  halloumi: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Grilled_Halloumi.jpg/250px-Grilled_Halloumi.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Grilled_Halloumi.jpg/960px-Grilled_Halloumi.jpg', credit: 'صورة: Hmioannou · CC BY 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Grilled_Halloumi.jpg' },
  harees: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Al_fanar_harees_%287797136886%29.jpg/250px-Al_fanar_harees_%287797136886%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Al_fanar_harees_%287797136886%29.jpg/960px-Al_fanar_harees_%287797136886%29.jpg', credit: 'صورة: Krista · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Al_fanar_harees_(7797136886).jpg' },
  harira: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Liat_Portal_for_Foodie_Disorder_-_Harira_soup.jpg/250px-Liat_Portal_for_Foodie_Disorder_-_Harira_soup.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Liat_Portal_for_Foodie_Disorder_-_Harira_soup.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Harira_soup.jpg', credit: 'صورة: HaJunkiyada · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Harira_soup.jpg' },
  hawawshi: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Egyptian_meatloaf_1.jpg/250px-Egyptian_meatloaf_1.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Egyptian_meatloaf_1.jpg/960px-Egyptian_meatloaf_1.jpg', credit: 'صورة: Mkevy · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Egyptian_meatloaf_1.jpg' },
  hummus: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Homemade_hummus_and_pita_03.jpg/250px-Homemade_hummus_and_pita_03.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Homemade_hummus_and_pita_03.jpg/960px-Homemade_hummus_and_pita_03.jpg', credit: 'صورة: Satdeep Gill · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Homemade_hummus_and_pita_03.jpg' },
  jujube: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Indian_jujube_%28fruit%29.jpg/250px-Indian_jujube_%28fruit%29.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Indian_jujube_%28fruit%29.jpg/960px-Indian_jujube_%28fruit%29.jpg', credit: 'صورة: Augustus Binu : flickr · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Indian_jujube_(fruit).jpg' },
  kaware: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/%D9%83%D9%88%D8%A7%D8%B1%D8%B9.jpg/250px-%D9%83%D9%88%D8%A7%D8%B1%D8%B9.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/%D9%83%D9%88%D8%A7%D8%B1%D8%B9.jpg/960px-%D9%83%D9%88%D8%A7%D8%B1%D8%B9.jpg', credit: 'صورة: TARO EATandART · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:%D9%83%D9%88%D8%A7%D8%B1%D8%B9.jpg' },
  kebab: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Lula_kebab_2.jpg/250px-Lula_kebab_2.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Lula_kebab_2.jpg/960px-Lula_kebab_2.jpg', credit: 'صورة: Lesya Dolyk · CC BY-SA 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Lula_kebab_2.jpg' },
  'kebda-baladi': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Fried_cow_liver.jpg/250px-Fried_cow_liver.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Fried_cow_liver.jpg', credit: 'صورة: Shoodho · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fried_cow_liver.jpg' },
  kibbeh: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Fried_lamb_kibbeh_1.JPG/250px-Fried_lamb_kibbeh_1.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Fried_lamb_kibbeh_1.JPG/960px-Fried_lamb_kibbeh_1.JPG', credit: 'صورة: Dr. Bernd Gross · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fried_lamb_kibbeh_1.JPG' },
  kiwi: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg/250px-Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg/960px-Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg', credit: 'صورة: Luc Viatour · CC BY-SA 2.5 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Kiwi_(Actinidia_chinensis)_1_Luc_Viatour.jpg' },
  kofta: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/EgFoodKofta.jpg/250px-EgFoodKofta.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/EgFoodKofta.jpg', credit: 'صورة: Roland Unger · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:EgFoodKofta.jpg' },
  koshari: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Egyptian_food_Koshary.jpg/250px-Egyptian_food_Koshary.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Egyptian_food_Koshary.jpg/960px-Egyptian_food_Koshary.jpg', credit: 'صورة: Dina Said · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg' },
  kunafa: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Kunafa%2C_Bangalore_%282025%29_07.jpg/250px-Kunafa%2C_Bangalore_%282025%29_07.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Kunafa%2C_Bangalore_%282025%29_07.jpg/960px-Kunafa%2C_Bangalore_%282025%29_07.jpg', credit: 'صورة: Gpkp · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Kunafa,_Bangalore_(2025)_07.jpg' },
  labneh: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Labneh_%285196911587%29.jpg/250px-Labneh_%285196911587%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Labneh_%285196911587%29.jpg/960px-Labneh_%285196911587%29.jpg', credit: 'صورة: Leslie Seaton from Seattle, WA, USA · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Labneh_(5196911587).jpg' },
  'lamb-chops': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Liat_Portal_for_Foodie_Disorder_-_Homemade_Lamb_Chops_with_Rice_and_Grilled_Vegetables.jpg/250px-Liat_Portal_for_Foodie_Disorder_-_Homemade_Lamb_Chops_with_Rice_and_Grilled_Vegetables.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Liat_Portal_for_Foodie_Disorder_-_Homemade_Lamb_Chops_with_Rice_and_Grilled_Vegetables.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Homemade_Lamb_Chops_with_Rice_and_Grilled_Vegetables.jpg', credit: 'صورة: HaJunkiyada · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Homemade_Lamb_Chops_with_Rice_and_Grilled_Vegetables.jpg' },
  lemon: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Lemon.jpg/250px-Lemon.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Lemon.jpg/960px-Lemon.jpg', credit: 'صورة: André Karwath aka Aka · CC BY-SA 2.5 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Lemon.jpg' },
  'lentil-soup': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Homemade_Lentil_Soup_-_Lavash_2025-02-10.jpg/250px-Homemade_Lentil_Soup_-_Lavash_2025-02-10.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Homemade_Lentil_Soup_-_Lavash_2025-02-10.jpg/960px-Homemade_Lentil_Soup_-_Lavash_2025-02-10.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Homemade_Lentil_Soup_-_Lavash_2025-02-10.jpg' },
  'lisan-asfour': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lemon_chicken_orzo_soup.jpg/250px-Lemon_chicken_orzo_soup.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lemon_chicken_orzo_soup.jpg/960px-Lemon_chicken_orzo_soup.jpg', credit: 'صورة: Karen and Brad Emerson · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Lemon_chicken_orzo_soup.jpg' },
  liver: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Alexandria_delight_Liver_sandwiches.jpg/250px-Alexandria_delight_Liver_sandwiches.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Alexandria_delight_Liver_sandwiches.jpg/960px-Alexandria_delight_Liver_sandwiches.jpg', credit: 'صورة: Bastique · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Alexandria_delight_Liver_sandwiches.jpg' },
  loquat: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Loquat_%28Eriobotrya_japonica%29_in_China.jpg/250px-Loquat_%28Eriobotrya_japonica%29_in_China.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Loquat_%28Eriobotrya_japonica%29_in_China.jpg/960px-Loquat_%28Eriobotrya_japonica%29_in_China.jpg', credit: 'صورة: Dinkun Chen · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Loquat_(Eriobotrya_japonica)_in_China.jpg' },
  luqaimat: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Lokma_Galata_Bridge.JPG/250px-Lokma_Galata_Bridge.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Lokma_Galata_Bridge.JPG/960px-Lokma_Galata_Bridge.JPG', credit: 'صورة: Benreis · CC BY 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Lokma_Galata_Bridge.JPG' },
  mahshi: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Dolma_food_jordan_2025_%282%29.jpg/250px-Dolma_food_jordan_2025_%282%29.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Dolma_food_jordan_2025_%282%29.jpg/960px-Dolma_food_jordan_2025_%282%29.jpg', credit: 'صورة: Justwiki · CC BY 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Dolma_food_jordan_2025_(2).jpg' },
  mandarin: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Mandarin_Oranges_%28Citrus_Reticulata%29.jpg/250px-Mandarin_Oranges_%28Citrus_Reticulata%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Mandarin_Oranges_%28Citrus_Reticulata%29.jpg/960px-Mandarin_Oranges_%28Citrus_Reticulata%29.jpg', credit: 'صورة: Joe Ravi · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mandarin_Oranges_(Citrus_Reticulata).jpg' },
  mandi: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Chicken_Mandi_Rice_%D9%85%D9%86%D8%AF%D9%8A_%D8%AF%D8%AC%D8%A7%D8%AC.JPG/250px-Chicken_Mandi_Rice_%D9%85%D9%86%D8%AF%D9%8A_%D8%AF%D8%AC%D8%A7%D8%AC.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Chicken_Mandi_Rice_%D9%85%D9%86%D8%AF%D9%8A_%D8%AF%D8%AC%D8%A7%D8%AC.JPG/960px-Chicken_Mandi_Rice_%D9%85%D9%86%D8%AF%D9%8A_%D8%AF%D8%AC%D8%A7%D8%AC.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Mandi_Rice_%D9%85%D9%86%D8%AF%D9%8A_%D8%AF%D8%AC%D8%A7%D8%AC.JPG' },
  mango: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mangos_-_single_and_halved.jpg/250px-Mangos_-_single_and_halved.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mangos_-_single_and_halved.jpg/960px-Mangos_-_single_and_halved.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mangos_-_single_and_halved.jpg' },
  mansaf: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Mansaf_1.jpg/250px-Mansaf_1.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Mansaf_1.jpg/960px-Mansaf_1.jpg', credit: 'صورة: Abdulla aljammal · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mansaf_1.jpg' },
  maqluba: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Makluba.JPG/250px-Makluba.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Makluba.JPG/960px-Makluba.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Makluba.JPG' },
  milk: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Glass_of_Milk_%2833657535532%29.jpg/250px-Glass_of_Milk_%2833657535532%29.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Glass_of_Milk_%2833657535532%29.jpg/960px-Glass_of_Milk_%2833657535532%29.jpg', credit: 'صورة: NIAID · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Glass_of_Milk_(33657535532).jpg' },
  molokhia: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Molokheya_Egypt%2C_2012.JPG/250px-Molokheya_Egypt%2C_2012.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Molokheya_Egypt%2C_2012.JPG/960px-Molokheya_Egypt%2C_2012.JPG', credit: 'صورة: Habib M\'henni · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Molokheya_Egypt,_2012.JPG' },
  mombar: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Egyptian_food_%28mombar%29.jpg/250px-Egyptian_food_%28mombar%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Egyptian_food_%28mombar%29.jpg/960px-Egyptian_food_%28mombar%29.jpg', credit: 'صورة: Ahmed Elsayed45 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Egyptian_food_(mombar).jpg' },
  muhalabia: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Turkish_muhallebi.jpg/250px-Turkish_muhallebi.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Turkish_muhallebi.jpg/960px-Turkish_muhallebi.jpg', credit: 'صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Turkish_muhallebi.jpg' },
  mulberry: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Mulberry_fruit_%281%29.jpg/250px-Mulberry_fruit_%281%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Mulberry_fruit_%281%29.jpg/960px-Mulberry_fruit_%281%29.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mulberry_fruit_(1).jpg' },
  musakhan: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Musakhan_served_in_Jerusalem%2C_Israel.jpg/250px-Musakhan_served_in_Jerusalem%2C_Israel.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Musakhan_served_in_Jerusalem%2C_Israel.jpg/960px-Musakhan_served_in_Jerusalem%2C_Israel.jpg', credit: 'صورة: Tom Bahar · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Musakhan_served_in_Jerusalem,_Israel.jpg' },
  'olive-oil': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/2023_Oliwa_z_oliwek_Garda_DOP_%281%29.jpg/250px-2023_Oliwa_z_oliwek_Garda_DOP_%281%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/2023_Oliwa_z_oliwek_Garda_DOP_%281%29.jpg/960px-2023_Oliwa_z_oliwek_Garda_DOP_%281%29.jpg', credit: 'صورة: Jacek Halicki · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:2023_Oliwa_z_oliwek_Garda_DOP_(1).jpg' },
  'om-ali': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg/250px-Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg', credit: 'صورة: روتانا · CC BY 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg' },
  omelette: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/FoodOmelete.jpg/250px-FoodOmelete.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/FoodOmelete.jpg/960px-FoodOmelete.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:FoodOmelete.jpg' },
  orange: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/250px-Oranges_-_whole-halved-segment.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/960px-Oranges_-_whole-halved-segment.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Oranges_-_whole-halved-segment.jpg' },
  papaya: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Brassicales_-_Carica_papaya_-_4.jpg/250px-Brassicales_-_Carica_papaya_-_4.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Brassicales_-_Carica_papaya_-_4.jpg', credit: 'صورة: Emőke Dénes · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Brassicales_-_Carica_papaya_-_4.jpg' },
  peach: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Autumn_Red_peaches.jpg/250px-Autumn_Red_peaches.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Autumn_Red_peaches.jpg/960px-Autumn_Red_peaches.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Autumn_Red_peaches.jpg' },
  pear: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Four_pears.jpg/250px-Four_pears.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Four_pears.jpg/960px-Four_pears.jpg', credit: 'صورة: Rhododendrites · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Four_pears.jpg' },
  persimmon: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Fuyu_Persimmon_%28Diospyros_Kaki%29.jpg/250px-Fuyu_Persimmon_%28Diospyros_Kaki%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Fuyu_Persimmon_%28Diospyros_Kaki%29.jpg/960px-Fuyu_Persimmon_%28Diospyros_Kaki%29.jpg', credit: 'صورة: Joe Ravi · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fuyu_Persimmon_(Diospyros_Kaki).jpg' },
  pineapple: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Pineapple_fruit_2.jpg/250px-Pineapple_fruit_2.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Pineapple_fruit_2.jpg/960px-Pineapple_fruit_2.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Pineapple_fruit_2.jpg' },
  plum: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Red-Plums.jpg/250px-Red-Plums.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Red-Plums.jpg/960px-Red-Plums.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Red-Plums.jpg' },
  pomegranate: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Pomegranate_%28opened%29.jpg/250px-Pomegranate_%28opened%29.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Pomegranate_%28opened%29.jpg/960px-Pomegranate_%28opened%29.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Pomegranate_(opened).jpg' },
  'prickly-pear': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Hint_inciri_-_Indian_fig_-_Opuntia_ficus-indica_02.JPG/250px-Hint_inciri_-_Indian_fig_-_Opuntia_ficus-indica_02.JPG', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Hint_inciri_-_Indian_fig_-_Opuntia_ficus-indica_02.JPG/960px-Hint_inciri_-_Indian_fig_-_Opuntia_ficus-indica_02.JPG', credit: 'صورة: Zeynel Cebeci · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Hint_inciri_-_Indian_fig_-_Opuntia_ficus-indica_02.JPG' },
  quince: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Quince_%2810895s%29.jpg/250px-Quince_%2810895s%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Quince_%2810895s%29.jpg/960px-Quince_%2810895s%29.jpg', credit: 'صورة: Rhododendrites · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Quince_(10895s).jpg' },
  rice: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Arabic_rice.jpg/250px-Arabic_rice.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Arabic_rice.jpg/960px-Arabic_rice.jpg', credit: 'صورة: El Mono Español · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Arabic_rice.jpg' },
  'rice-milk': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Rice_pudding_cinnamon.jpg/250px-Rice_pudding_cinnamon.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Rice_pudding_cinnamon.jpg/960px-Rice_pudding_cinnamon.jpg', credit: 'صورة: Ross Berteig · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Rice_pudding_cinnamon.jpg' },
  ringa: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kipper.JPG/250px-Kipper.JPG', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kipper.JPG/960px-Kipper.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Kipper.JPG' },
  'romi-cheese': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Rumi%2C_similar_to_Parmigiano.jpg/250px-Rumi%2C_similar_to_Parmigiano.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Rumi%2C_similar_to_Parmigiano.jpg/960px-Rumi%2C_similar_to_Parmigiano.jpg', credit: 'صورة: Sharon Hahn Darlin · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Rumi,_similar_to_Parmigiano.jpg' },
  sahlab: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Sahlab_with_crushed_pistachio_and_cinnamon.jpg/250px-Sahlab_with_crushed_pistachio_and_cinnamon.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Sahlab_with_crushed_pistachio_and_cinnamon.jpg/960px-Sahlab_with_crushed_pistachio_and_cinnamon.jpg', credit: 'صورة: Maor X · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Sahlab_with_crushed_pistachio_and_cinnamon.jpg' },
  salad: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Salata_baladi.jpg/250px-Salata_baladi.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Salata_baladi.jpg/960px-Salata_baladi.jpg', credit: 'صورة: أحمد ناجي · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Salata_baladi.jpg' },
  saleeg: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/The_Hijazi_Saleeg.jpg/250px-The_Hijazi_Saleeg.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/The_Hijazi_Saleeg.jpg/960px-The_Hijazi_Saleeg.jpg', credit: 'صورة: Sayom · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:The_Hijazi_Saleeg.jpg' },
  sambusa: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Indian_Samosa_by_clumsy_home_chef.jpg/250px-Indian_Samosa_by_clumsy_home_chef.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Indian_Samosa_by_clumsy_home_chef.jpg/960px-Indian_Samosa_by_clumsy_home_chef.jpg', credit: 'صورة: ClumsyHomeChef · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Indian_Samosa_by_clumsy_home_chef.jpg' },
  sayadiya: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Fish_Sayadieh.jpg/250px-Fish_Sayadieh.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Fish_Sayadieh.jpg/960px-Fish_Sayadieh.jpg', credit: 'صورة: young shanahan · CC BY 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Fish_Sayadieh.jpg' },
  shakshuka: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Shakshuka_by_Calliopejen1.jpg/250px-Shakshuka_by_Calliopejen1.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Shakshuka_by_Calliopejen1.jpg/960px-Shakshuka_by_Calliopejen1.jpg', credit: 'صورة: Calliopejen1 · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg' },
  'shawarma-chicken': { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Chicken_Shawarma_%2894298%29.jpg/250px-Chicken_Shawarma_%2894298%29.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Chicken_Shawarma_%2894298%29.jpg/960px-Chicken_Shawarma_%2894298%29.jpg', credit: 'صورة: Dr. Chinchu C. · CC BY 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Shawarma_(94298).jpg' },
  strawberry: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_halved.jpg/250px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_halved.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_halved.jpg/960px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_halved.jpg', credit: 'صورة: Ivar Leidus · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Garden_strawberry_(Fragaria_%C3%97_ananassa)_halved.jpg' },
  sugar: { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Bowl_of_white_sugar_without_background.jpg/250px-Bowl_of_white_sugar_without_background.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Bowl_of_white_sugar_without_background.jpg/960px-Bowl_of_white_sugar_without_background.jpg', credit: 'صورة: Douglas P Perkins · CC BY 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bowl_of_white_sugar_without_background.jpg' },
  tabbouleh: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flickr_-_cyclonebill_-_Tabbouleh.jpg/250px-Flickr_-_cyclonebill_-_Tabbouleh.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flickr_-_cyclonebill_-_Tabbouleh.jpg/960px-Flickr_-_cyclonebill_-_Tabbouleh.jpg', credit: 'صورة: cyclonebill · CC BY-SA 2.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Tabbouleh.jpg' },
  tagine: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg/250px-Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg/960px-Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg', credit: 'صورة: Timothy A. Gonsalves · CC BY 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg' },
  tahini: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Tahini_Sauce.jpg/250px-Tahini_Sauce.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Tahini_Sauce.jpg/960px-Tahini_Sauce.jpg', credit: 'صورة: Azure Dragon of the East · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Tahini_Sauce.jpg' },
  tamarind: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Tamarind_drink.jpg/250px-Tamarind_drink.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Tamarind_drink.jpg/960px-Tamarind_drink.jpg', creditUrl: 'https://commons.wikimedia.org/wiki/File:Tamarind_drink.jpg' },
  tamia: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Falafel_1.JPG/250px-Falafel_1.JPG', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Falafel_1.JPG/960px-Falafel_1.JPG', creditUrl: 'https://commons.wikimedia.org/wiki/File:Falafel_1.JPG' },
  tawook: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Tavuk_%C5%9Ei%C5%9F.jpg/250px-Tavuk_%C5%9Ei%C5%9F.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Tavuk_%C5%9Ei%C5%9F.jpg/960px-Tavuk_%C5%9Ei%C5%9F.jpg', credit: 'صورة: Garrett Ziegler · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Tavuk_%C5%9Ei%C5%9F.jpg' },
  torshi: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg/250px-Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg/960px-Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg', credit: 'صورة: Abdulsalam Al Dabbagh · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Variety_of_Iraqi_Torshi_(Pickles),_Olives,_and_Jams._01.jpg' },
  watermelon: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Watermelon_yellow_2024_G1.jpg/250px-Watermelon_yellow_2024_G1.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Watermelon_yellow_2024_G1.jpg/960px-Watermelon_yellow_2024_G1.jpg', credit: 'صورة: George Chernilevsky · CC BY 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Watermelon_yellow_2024_G1.jpg' },
  'white-cheese': { thumb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/White_cheese.jpg/250px-White_cheese.jpg', hero: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/White_cheese.jpg/960px-White_cheese.jpg', credit: 'صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:White_cheese.jpg' },
  yogurt: { thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Joghurt.jpg/250px-Joghurt.jpg', hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Joghurt.jpg/960px-Joghurt.jpg', credit: 'صورة: Rainer Zenz · CC BY-SA 3.0 · ويكيميديا كومنز', creditUrl: 'https://commons.wikimedia.org/wiki/File:Joghurt.jpg' },

  /* --- added in the final photo pass --- */
  baladi: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Eish_baladi.jpg/250px-Eish_baladi.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Eish_baladi.jpg/960px-Eish_baladi.jpg", credit: "صورة: dustinpsmith · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Eish_baladi.jpg" },
  domiati: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Domiati_cheese.jpg/250px-Domiati_cheese.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Domiati_cheese.jpg/960px-Domiati_cheese.jpg", credit: "صورة: MartinKassemJ120 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Domiati_cheese.jpg" },
  'romi-cheese': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Rumi%2C_similar_to_Parmigiano.jpg/250px-Rumi%2C_similar_to_Parmigiano.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Rumi%2C_similar_to_Parmigiano.jpg/960px-Rumi%2C_similar_to_Parmigiano.jpg", credit: "صورة: Sharon Hahn Darlin · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Rumi,_similar_to_Parmigiano.jpg" },
  torshi: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg/250px-Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg/960px-Variety_of_Iraqi_Torshi_%28Pickles%29%2C_Olives%2C_and_Jams._01.jpg", credit: "صورة: Abdulsalam Al Dabbagh · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Variety_of_Iraqi_Torshi_(Pickles),_Olives,_and_Jams._01.jpg" },
  tamarind: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Es_Asem_Jawa_%28Javanese_Tamarind_Juice%29.jpg/250px-Es_Asem_Jawa_%28Javanese_Tamarind_Juice%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Es_Asem_Jawa_%28Javanese_Tamarind_Juice%29.jpg/960px-Es_Asem_Jawa_%28Javanese_Tamarind_Juice%29.jpg", credit: "صورة: Gunawan Kartapranata · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Es_Asem_Jawa_(Javanese_Tamarind_Juice).jpg" },
  'chicken-breast': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Grilled_Chicken_Breasts_%2828905381261%29.jpg/250px-Grilled_Chicken_Breasts_%2828905381261%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Grilled_Chicken_Breasts_%2828905381261%29.jpg/960px-Grilled_Chicken_Breasts_%2828905381261%29.jpg", credit: "صورة: Sharon Chen from Austin, United States · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Grilled_Chicken_Breasts_(28905381261).jpg" },
  'shawarma-beef': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Shawarma%2C_Rostov-on-Don%2C_Russia.jpg/250px-Shawarma%2C_Rostov-on-Don%2C_Russia.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Shawarma%2C_Rostov-on-Don%2C_Russia.jpg/960px-Shawarma%2C_Rostov-on-Don%2C_Russia.jpg", credit: "صورة: Vyacheslav Argenberg · CC BY 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Shawarma,_Rostov-on-Don,_Russia.jpg" },
  'mahshi-pepper': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Speca_te_mbushura_%28_Stuffes_peppers%29.jpg/250px-Speca_te_mbushura_%28_Stuffes_peppers%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Speca_te_mbushura_%28_Stuffes_peppers%29.jpg/960px-Speca_te_mbushura_%28_Stuffes_peppers%29.jpg", credit: "صورة: Tahir Qalliu · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Speca_te_mbushura_(_Stuffes_peppers).jpg" },
  khebeiza: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Ninnouwi_%28jute_mallow_soup%29.jpg/250px-Ninnouwi_%28jute_mallow_soup%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Ninnouwi_%28jute_mallow_soup%29.jpg/960px-Ninnouwi_%28jute_mallow_soup%29.jpg", credit: "صورة: Crop Trust · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Ninnouwi_(jute_mallow_soup).jpg" },
  fasolia: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Etli_kuru_fasulye.jpg/250px-Etli_kuru_fasulye.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Etli_kuru_fasulye.jpg/960px-Etli_kuru_fasulye.jpg", credit: "صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Etli_kuru_fasulye.jpg" },
  fattah: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Hummus_Fatteh_with_Meat.jpg/250px-Hummus_Fatteh_with_Meat.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Hummus_Fatteh_with_Meat.jpg/960px-Hummus_Fatteh_with_Meat.jpg", credit: "صورة: روتانا · CC BY 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Hummus_Fatteh_with_Meat.jpg" },
  eggplant: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Fried_eggplant_dish_at_Spicy_Moon_Bowery.jpg/250px-Fried_eggplant_dish_at_Spicy_Moon_Bowery.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Fried_eggplant_dish_at_Spicy_Moon_Bowery.jpg/960px-Fried_eggplant_dish_at_Spicy_Moon_Bowery.jpg", credit: "صورة: Sdkb · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried_eggplant_dish_at_Spicy_Moon_Bowery.jpg" },
  fries: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Plate_of_chips_at_the_Chalet_Cafe%2C_Cowfold%2C_West_Sussex%2C_England.jpg/250px-Plate_of_chips_at_the_Chalet_Cafe%2C_Cowfold%2C_West_Sussex%2C_England.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Plate_of_chips_at_the_Chalet_Cafe%2C_Cowfold%2C_West_Sussex%2C_England.jpg/960px-Plate_of_chips_at_the_Chalet_Cafe%2C_Cowfold%2C_West_Sussex%2C_England.jpg", credit: "صورة: Acabashi · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Plate_of_chips_at_the_Chalet_Cafe,_Cowfold,_West_Sussex,_England.jpg" },
  pasta: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Making_tomato_sauce_for_pasta_dish.jpg/250px-Making_tomato_sauce_for_pasta_dish.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Making_tomato_sauce_for_pasta_dish.jpg/960px-Making_tomato_sauce_for_pasta_dish.jpg", credit: "صورة: Iain Cameron from Ellon, Scotland · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Making_tomato_sauce_for_pasta_dish.jpg" },
  'mahshi-cabbage': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg/250px-02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg/960px-02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg", credit: "صورة: Silar · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg" },
  'mahshi-eggplant': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Stuffed_Eggplant_curry.jpg/250px-Stuffed_Eggplant_curry.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Stuffed_Eggplant_curry.jpg/960px-Stuffed_Eggplant_curry.jpg", credit: "صورة: Tanyadesigan · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Stuffed_Eggplant_curry.jpg" },
  mesakaa: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/MussakasMeMelitsanesKePatates01.JPG/250px-MussakasMeMelitsanesKePatates01.JPG", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/MussakasMeMelitsanesKePatates01.JPG/960px-MussakasMeMelitsanesKePatates01.JPG", credit: "صورة: Robert Kindermann aka RobertK · CC BY-SA 2.5 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:MussakasMeMelitsanesKePatates01.JPG" },
  'hamam-mahshi': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Hamam-makshi.jpg/250px-Hamam-makshi.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Hamam-makshi.jpg/960px-Hamam-makshi.jpg", credit: "صورة: Kedata kobita · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Hamam-makshi.jpg" },
  'roz-moaammar': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Grynkaka.JPG/250px-Grynkaka.JPG", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Grynkaka.JPG/960px-Grynkaka.JPG", credit: "صورة: Johnny Blästa · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Grynkaka.JPG" },
  'batata-sweet-fry': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Sweet_Potato_Fries_3.jpg/250px-Sweet_Potato_Fries_3.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Sweet_Potato_Fries_3.jpg/960px-Sweet_Potato_Fries_3.jpg", creditUrl: "https://commons.wikimedia.org/wiki/File:Sweet_Potato_Fries_3.jpg" },
  'ful-oil': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ful_medames.jpg/250px-Ful_medames.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ful_medames.jpg/960px-Ful_medames.jpg", credit: "صورة: Zachbe at en.wikipedia · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Ful_medames.jpg" },
  'bory-fish': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Plated_grilled_fish_%28cropped%29.jpg/250px-Plated_grilled_fish_%28cropped%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Plated_grilled_fish_%28cropped%29.jpg/960px-Plated_grilled_fish_%28cropped%29.jpg", creditUrl: "https://commons.wikimedia.org/wiki/File:Plated_grilled_fish_(cropped).jpg" },
  tilapia: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Grilled_Tilapia_with_salad_and_shito_on_the_side.jpg/250px-Grilled_Tilapia_with_salad_and_shito_on_the_side.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Grilled_Tilapia_with_salad_and_shito_on_the_side.jpg/960px-Grilled_Tilapia_with_salad_and_shito_on_the_side.jpg", credit: "صورة: Maame1Yaa · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Grilled_Tilapia_with_salad_and_shito_on_the_side.jpg" },
  sardine: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Faro_%286101145762%29.jpg/250px-Faro_%286101145762%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Faro_%286101145762%29.jpg/960px-Faro_%286101145762%29.jpg", credit: "صورة: Jos Dielis · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Faro_(6101145762).jpg" },
  'duck-mahshi': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Nanjing_roast_duck_before_adding_sauce_%2820240614082330%29.jpg/250px-Nanjing_roast_duck_before_adding_sauce_%2820240614082330%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Nanjing_roast_duck_before_adding_sauce_%2820240614082330%29.jpg/960px-Nanjing_roast_duck_before_adding_sauce_%2820240614082330%29.jpg", credit: "صورة: N509FZ · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Nanjing_roast_duck_before_adding_sauce_(20240614082330).jpg" },
  sogaa: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sucuk-1.jpg/250px-Sucuk-1.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sucuk-1.jpg/960px-Sucuk-1.jpg", credit: "صورة: Rainer Zenz · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Sucuk-1.jpg" },
  basturma: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Turkish_pastirma.jpg/250px-Turkish_pastirma.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Turkish_pastirma.jpg/960px-Turkish_pastirma.jpg", credit: "صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Turkish_pastirma.jpg" },
  karkade: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Chai_torsh_-_Hibiscus_tea.png/250px-Chai_torsh_-_Hibiscus_tea.png", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Chai_torsh_-_Hibiscus_tea.png/960px-Chai_torsh_-_Hibiscus_tea.png", credit: "صورة: MRG90 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Chai_torsh_-_Hibiscus_tea.png" },
  kabsa: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Kabsa_%286486384335%29.jpg/250px-Kabsa_%286486384335%29.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Kabsa_%286486384335%29.jpg/960px-Kabsa_%286486384335%29.jpg", credit: "صورة: Sammy Six · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Kabsa_(6486384335).jpg" },
  machboos: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Kabsa.jpg/250px-Kabsa.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Kabsa.jpg/960px-Kabsa.jpg", creditUrl: "https://commons.wikimedia.org/wiki/File:Kabsa.jpg" },
  mutabbaq: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Murtabak.jpg/250px-Murtabak.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Murtabak.jpg/960px-Murtabak.jpg", credit: "صورة: Mojackjutaily · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Murtabak.jpg" },
  'chicken-pane': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Whole_Wheat_Panko_Breaded_Chicken_Tenders.jpg/250px-Whole_Wheat_Panko_Breaded_Chicken_Tenders.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Whole_Wheat_Panko_Breaded_Chicken_Tenders.jpg/960px-Whole_Wheat_Panko_Breaded_Chicken_Tenders.jpg", credit: "صورة: Kelly Sue · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Whole_Wheat_Panko_Breaded_Chicken_Tenders.jpg" },
  egga: { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Vegetable_Omelette_with_slice_of_bread_and_chutney.JPG/250px-Vegetable_Omelette_with_slice_of_bread_and_chutney.JPG", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Vegetable_Omelette_with_slice_of_bread_and_chutney.JPG/960px-Vegetable_Omelette_with_slice_of_bread_and_chutney.JPG", credit: "صورة: TriptaG · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Vegetable_Omelette_with_slice_of_bread_and_chutney.JPG" },
  'batata-sweet-boil': { thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Boiled_sweet_Potatoes_and_carrot_with_vegetable_fish_sauce.jpg/250px-Boiled_sweet_Potatoes_and_carrot_with_vegetable_fish_sauce.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Boiled_sweet_Potatoes_and_carrot_with_vegetable_fish_sauce.jpg/960px-Boiled_sweet_Potatoes_and_carrot_with_vegetable_fish_sauce.jpg", credit: "صورة: Halima Waziri · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Boiled_sweet_Potatoes_and_carrot_with_vegetable_fish_sauce.jpg" },
};

/* ---- motion + press feedback, injected so styles.css can stay as it is ---- */
(function () {
  try {
    var s = document.createElement('style');
    s.id = 'kv-motion';
    s.textContent = "\n/* ==========================================================================\n   Motion: how one screen becomes another, and how a tap feels\n   --------------------------------------------------------------------------\n   Screens are swapped inside document.startViewTransition (see showView in\n   app.js). The leaving screen and the arriving one are played against each\n   other, and the direction of the move rides on <html data-nav=\"...\">:\n     fwd  \u00b7 along the tabs towards the right (home \u2192 diary \u2192 progress \u2192 profile)\n     back \u00b7 along them the other way\n     push \u00b7 into a screen that sits on top of the app (result, camera, settings)\n     pop  \u00b7 back out of one\n     fade \u00b7 a swap with no direction, such as a language change\n   The bar at the bottom has its own snapshot and never moves, so only the\n   screen travels. Everything here sits inside a no-preference block: a phone\n   set to reduce motion keeps the instant swap it had.\n   ========================================================================== */\n\n.tabbar { view-transition-name: tabbar; }\n\n@media (prefers-reduced-motion: no-preference) {\n  ::view-transition-group(root) {\n    animation-duration: 380ms;\n    animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1);\n  }\n\n  ::view-transition-old(root),\n  ::view-transition-new(root) {\n    animation-duration: 380ms;\n    animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1);\n    mix-blend-mode: normal;\n  }\n\n  /* the bar is the same bar on both screens: it must not slide with them */\n  ::view-transition-group(tabbar) { animation: none; }\n  ::view-transition-old(tabbar),\n  ::view-transition-new(tabbar) { animation: none; }\n\n  /* moving along the tabs: the whole screen travels, both stay solid */\n  html[data-nav=\"fwd\"]::view-transition-old(root) { animation-name: kv-slide-out-left; }\n  html[data-nav=\"fwd\"]::view-transition-new(root) { animation-name: kv-slide-in-right; }\n  html[data-nav=\"back\"]::view-transition-old(root) { animation-name: kv-slide-out-right; }\n  html[data-nav=\"back\"]::view-transition-new(root) { animation-name: kv-slide-in-left; }\n\n  /* going deeper: the screen comes up over the app, which settles back */\n  html[data-nav=\"push\"]::view-transition-old(root) { animation-name: kv-settle-back; }\n  html[data-nav=\"push\"]::view-transition-new(root) { animation-name: kv-slide-in-up; }\n  html[data-nav=\"pop\"]::view-transition-old(root) { animation-name: kv-slide-out-down; }\n  html[data-nav=\"pop\"]::view-transition-new(root) { animation-name: kv-rise-forward; }\n\n  html[data-nav=\"fade\"]::view-transition-old(root) { animation-name: kv-fade-out; }\n  html[data-nav=\"fade\"]::view-transition-new(root) { animation-name: kv-fade-in; }\n}\n\n/* Arabic reads right to left, so travelling \"forward\" means travelling left. */\nhtml[dir=\"rtl\"][data-nav=\"fwd\"]::view-transition-old(root) { animation-name: kv-slide-out-right; }\nhtml[dir=\"rtl\"][data-nav=\"fwd\"]::view-transition-new(root) { animation-name: kv-slide-in-left; }\nhtml[dir=\"rtl\"][data-nav=\"back\"]::view-transition-old(root) { animation-name: kv-slide-out-left; }\nhtml[dir=\"rtl\"][data-nav=\"back\"]::view-transition-new(root) { animation-name: kv-slide-in-right; }\n\n@keyframes kv-slide-in-right {\n  from { transform: translate3d(100%, 0, 0); }\n  to   { transform: none; }\n}\n@keyframes kv-slide-out-left {\n  from { transform: none; }\n  to   { transform: translate3d(-100%, 0, 0); }\n}\n@keyframes kv-slide-in-left {\n  from { transform: translate3d(-100%, 0, 0); }\n  to   { transform: none; }\n}\n@keyframes kv-slide-out-right {\n  from { transform: none; }\n  to   { transform: translate3d(100%, 0, 0); }\n}\n@keyframes kv-slide-in-up {\n  from { transform: translate3d(0, 100%, 0); }\n  to   { transform: none; }\n}\n@keyframes kv-slide-out-down {\n  from { transform: none; }\n  to   { transform: translate3d(0, 100%, 0); }\n}\n/* the app behind a screen that is coming up over it */\n@keyframes kv-settle-back {\n  from { transform: none; opacity: 1; }\n  to   { transform: scale(0.94); opacity: 0.55; }\n}\n@keyframes kv-rise-forward {\n  from { transform: scale(0.94); opacity: 0.55; }\n  to   { transform: none; opacity: 1; }\n}\n@keyframes kv-fade-in {\n  from { opacity: 0; transform: scale(0.99); }\n  to   { opacity: 1; transform: none; }\n}\n@keyframes kv-fade-out {\n  from { opacity: 1; transform: none; }\n  to   { opacity: 0; transform: scale(0.99); }\n}\n\n/* --------------------------------------------------------------------------\n   Press: everything you can tap answers the finger, then lets go\n   -------------------------------------------------------------------------- */\n\nbutton,\n.row,\n.tab,\n.chip,\n.seg,\n.choice,\n.meal-card,\n.dish-option,\n.entry-card,\n.pick-chip,\n.alt-chip,\n.icon-btn,\n.rnd,\n.fab,\n.round-btn {\n  touch-action: manipulation;\n  -webkit-user-select: none;\n  user-select: none;\n}\n\nbutton {\n  transition: transform 160ms cubic-bezier(0.22, 0.61, 0.36, 1),\n              background-color 160ms ease,\n              border-color 160ms ease,\n              color 160ms ease,\n              box-shadow 160ms ease,\n              opacity 160ms ease;\n}\n\n@media (prefers-reduced-motion: no-preference) {\n  button:active { transform: scale(0.97); }\n  .tab:active,\n  .icon-btn:active,\n  .round-btn:active,\n  .rnd:active { transform: scale(0.9); }\n  .fab:active { transform: scale(0.94); }\n  .btn-primary:active { transform: scale(0.975); }\n  .meal-card:active,\n  .dish-option:active,\n  .entry-card:active,\n  .choice:active,\n  .pick-chip:active,\n  .alt-chip:active,\n  .row:active { transform: scale(0.985); }\n  .chip:active,\n  .seg:active { transform: scale(0.955); }\n  .chip.is-active:active,\n  .seg.is-active:active { transform: scale(0.93); }\n}\n\n/* --------------------------------------------------------------------------\n   The result screen: the photo settles, the four numbers arrive in turn\n   -------------------------------------------------------------------------- */\n\n@media (prefers-reduced-motion: no-preference) {\n  .result-hero img { animation: kv-hero-in 520ms cubic-bezier(0.22, 0.61, 0.36, 1) both; }\n  .metric { animation: kv-rise 380ms cubic-bezier(0.22, 0.61, 0.36, 1) both; }\n  .metric:nth-child(2) { animation-delay: 45ms; }\n  .metric:nth-child(3) { animation-delay: 90ms; }\n  .metric:nth-child(4) { animation-delay: 135ms; }\n}\n\n@keyframes kv-hero-in {\n  from { opacity: 0.4; transform: scale(1.04); }\n  to   { opacity: 1; transform: none; }\n}\n\n@keyframes kv-rise {\n  from { opacity: 0; transform: translate3d(0, 8px, 0); }\n  to   { opacity: 1; transform: none; }\n}\n\n/* The sheet already slides up; this makes its backdrop land with it. */\n@media (prefers-reduced-motion: no-preference) {\n  .sheet-backdrop:not([hidden]) { animation: kv-fade-in 200ms ease both; }\n}\n";
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();

/* ==================== app ==================== */
'use strict';

/* ==========================================================================
   Kalvyn — app logic
   Plain JavaScript, no build step, no server. Everything lives in localStorage.
   ========================================================================== */

const STORE_KEY = 'kalorie.v1';
const RING_LEN = 2 * Math.PI * 104;
const VIEWS = ['home', 'camera', 'result', 'progress', 'settings', 'diary', 'profile', 'onboarding', 'credits'];

const DEFAULT_SETTINGS = {
  lang: 'ar',     // his audience is Egyptian, and the model answers in Arabic
  theme: 'auto',   // auto | light | night
  kcal: 2000,
  protein: 150,
  carbs: 220,
  fat: 65,
  goal: 'build',
  name: '',        // what he typed on step 1, if anything
  body: null,      // the onboarding answers, once they exist
  geminiKey: ''    // his own Gemini key: this phone only, never in the code
};

/* ------------------------------------------------------------ plan maths --
   Mifflin-St Jeor for the resting rate, an activity multiplier for maintenance,
   then a deficit or a surplus from the rate the person picked. Protein and fat
   are grams per kilo of body weight, carbs take whatever is left. Nothing here
   is a lookup table: change a number and every figure moves with it.
   ------------------------------------------------------------------------- */

const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 };
const KCAL_PER_KG = 7700;

const SPLITS = {
  2: { name: 'splitFull', days: ['full', 'full'] },
  3: { name: 'splitFull', days: ['full', 'full', 'full'] },
  4: { name: 'splitUL', days: ['upper', 'lower', 'upper', 'lower'], options: ['splitUL', 'splitAP', 'splitTL'] },
  5: { name: 'splitPPLUL', days: ['push', 'pull', 'legs', 'upper', 'lower'] },
  6: { name: 'splitPPL2', days: ['push', 'pull', 'legs', 'push', 'pull', 'legs'] }
};

const SPLIT_DAYS = {
  splitUL: ['upper', 'lower', 'upper', 'lower'],
  splitAP: ['ant', 'post', 'ant', 'post'],
  splitTL: ['torso', 'limbs', 'torso', 'limbs']
};

const PROTEIN_PER_KG = 2.0;   // 1.8 to 2.2 g/kg is the useful band
const FAT_PER_KG = 0.9;       // 0.8 to 1 g/kg

function computePlan(body) {
  const w = Number(body.weight) || 0;
  const h = Number(body.height) || 0;
  const age = Number(body.age) || 0;
  const bmr = Math.round(10 * w + 6.25 * h - 5 * age + (body.sex === 'female' ? -161 : 5));
  const tdee = Math.round(bmr * (ACTIVITY[body.activity] || 1.55));

  const rate = Number(body.rate) || 0;
  let delta = 0;
  if (body.goal === 'lose') delta = -Math.round((KCAL_PER_KG * rate) / 7);
  if (body.goal === 'gain') delta = Math.round((KCAL_PER_KG * rate) / 7);

  const kcal = Math.max(1200, Math.round((tdee + delta) / 10) * 10);

  // Grams per kilo, but never so much that carbs would be squeezed out: a very
  // heavy person would otherwise get a plan that does not add up. The caps only
  // bite on the far end of the range.
  const protein = Math.min(Math.round(PROTEIN_PER_KG * w), Math.round((kcal * 0.40) / 4));
  const fat = Math.min(Math.round(FAT_PER_KG * w), Math.round((kcal * 0.35) / 9));
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));

  const days = Number(body.days) || 4;
  const scheme = days === 4 ? (body.scheme && SPLIT_DAYS[body.scheme] ? body.scheme : 'splitUL')
                            : (SPLITS[days] ? SPLITS[days].name : 'splitUL');
  const splitDays = days === 4 ? SPLIT_DAYS[scheme] : (SPLITS[days] ? SPLITS[days].days : SPLIT_DAYS.splitUL);

  return { bmr, tdee, delta, kcal, protein, carbs, fat, days, scheme, splitDays };
}

/* Write the computed plan into the settings, so Settings and Profile read the
   same numbers and the diary compares against them. */
function applyPlan(body) {
  const plan = computePlan(body);
  state.settings.name = String(body.name || '').trim();
  state.settings.body = body;
  state.settings.kcal = plan.kcal;
  state.settings.protein = plan.protein;
  state.settings.carbs = plan.carbs;
  state.settings.fat = plan.fat;
  state.settings.goal = body.goal === 'gain' ? 'build' : (body.goal === 'lose' ? 'lose' : 'maintain');
  save();
  return plan;
}

/* Oil is a property of the dish, not of the app. A dish carries food.oil: the
   grams of oil per 100 that its listed numbers already contain (the home-cooked
   "light oil" version). No food.oil means no oil row at all. The three steps
   are multiples of that dish's own oil. To make "lots" heavier, change 2. */
const OIL_STEPS = { none: 0, little: 1, lots: 2 };
const OIL_KCAL_PER_G = 9;
const SPOON_G = 14;          // one tablespoon of oil, in grams

const PKEY = {
  plate: 'portionPlate', half: 'portionHalf', spoon: 'portionSpoon', loaf: 'portionLoaf',
  piece: 'portionPiece', skewer: 'portionSkewer', slice: 'portionSlice', bunch: 'portionBunch',
  bowl: 'portionBowl', cup: 'portionCup', halfCup: 'portionHalfCup'
};
const CHIP_ORDER = ['plate', 'cup', 'halfCup', 'bowl', 'piece', 'skewer', 'slice', 'bunch', 'half', 'spoon', 'loaf'];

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
    addMealTitle: 'Add a meal',
    addMealSub: 'Photograph it, or find it in the list.',
    entryPhoto: 'Photograph the dish',
    entryPhotoSub: 'The camera opens straight away',
    entryList: 'Search the food list',
    entryListSub: '{n} dishes, or add your own',
    greetingMorning: 'Good morning, Captain',
    greetingAfternoon: 'Good afternoon, Captain',
    greetingEvening: 'Good evening, Captain',
    kcalLeft: 'kcal left today',
    kcalEaten: 'kcal eaten today',
    ofTargetOver: 'of {n} · {d} over',
    kcalOver: 'kcal over today',
    ofTarget: 'of {n}',
    protein: 'Protein', carbs: 'Carbs', fat: 'Fat',
    todaysMeals: "Today's meals",
    noMeals: 'Nothing logged yet',
    noMealsSub: 'Tap + and photograph your first plate',
    navHome: 'Home', navDiary: 'Diary', navProgress: 'Progress', navProfile: 'Profile',
    food: 'Food', barcode: 'Barcode', label: 'Label',
    analyzing: 'Reading the plate...',
    camHint: 'Shoot from above, whole plate in frame',
    camEmpty: 'Camera preview is off',
    camEmptySub: 'Tap the red button to open your camera',
    demoNote: 'No AI yet: you pick the dish from the list',
    backToPhoto: 'Back to photo',
    barcodeTitle: 'Barcode scanning is not in this version',
    barcodeText: 'The tab is here so the flow is ready. For now, photograph the plate from the Food tab.',
    labelTitle: 'Label reading is not in this version',
    labelText: 'Reading a label needs the same AI step as the plate photo. For now, log the dish from the Food tab.',
    match: '{n}% match',
    demoPill: 'DEMO',
    estPill: 'ESTIMATE',
    gramsEst: 'estimated',
    aiEstimateNote: 'These numbers are the model\'s estimate for this dish, not from the food list.',
    sampleMatch: 'Sample match',
    editName: 'Edit name',
    calories: 'Calories',
    gramsShort: 'g',
    portionPlate: '1 plate', portionHalf: '½ plate', portionSpoon: 'Spoon', portionLoaf: 'Loaf',
    portionPiece: 'Piece', portionSkewer: 'Skewer', portionSlice: 'Slice', portionBunch: 'Bunch',
    portionBowl: 'Bowl', portionCup: 'Cup', portionHalfCup: 'Half cup', portionServing: 'Serving',
    mlShort: 'ml', per100ml: 'Per 100 ml', oilSpoons: 'about {n} spoon',
    cookedQ: 'How was it cooked?',
    oilNone: 'No oil', oilLittle: 'A little oil', oilLots: 'Lots of oil',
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
    creditsTitle: 'Credits', creditsNote: 'Dish photos come from Wikimedia Commons. Each one is used under the licence written next to it.',
    cancel: 'Cancel', save: 'Save', reset: 'Erase',
    resetTodayQ: 'This clears every meal logged today. Sure?',
    resetAllQ: 'This clears every day, the dishes you added and your settings. Your AI key stays saved. Sure?',
    detailsTitle: 'What is inside', per100: 'Per 100 g', portionWeights: 'Portion weights',
    sourceNote: 'Typical home-cooking averages, not lab data. Edit foods.js to change them.',
    oilNote: 'Each oil step moves about {kcal} kcal per 100 {u} for this dish.',
    mealBreakfast: 'Breakfast', mealLunch: 'Lunch', mealDinner: 'Dinner', mealSnack: 'Snack',
    altTitle: 'Other guesses', altsHint: 'Pick the dish. If it is not right, change it.',
    deleteMeal: 'Delete this meal', startOver: 'Start over', more: 'Options',
    goalTitle: 'Your goal', targetTitle: 'Daily target',
    kcalUnit: 'kcal', today: 'Today',
    storageFull: 'Storage is full — clear some old days.',
    noFlash: 'This camera has no flash control'
  },
  ar: {
    tagline: 'اعرف بتاكل إيه',
    addMeal: 'ضيف وجبة',
    addMealTitle: 'ضيف وجبة',
    addMealSub: 'صوّر الطبق، أو دوّر عليه في القايمة.',
    entryPhoto: 'صوّر الطبق',
    entryPhotoSub: 'الكاميرا تفتح على طول',
    entryList: 'دوّر في قايمة الأكل',
    entryListSub: '{n} طبق، أو ضيف أكل من عندك',
    greetingMorning: 'صباح الخير يا كابتن',
    greetingAfternoon: 'مساء الخير يا كابتن',
    greetingEvening: 'مساء الخير يا كابتن',
    kcalLeft: 'سعرة فاضلة النهاردة',
    kcalOver: 'سعرة زيادة النهاردة',
    kcalEaten: 'سعرة اتاكلت النهاردة',
    ofTargetOver: 'من {n} · زيادة {d}',
    ofTarget: 'من {n}',
    protein: 'بروتين', carbs: 'كارب', fat: 'دهون',
    todaysMeals: 'أكل النهاردة',
    noMeals: 'لسه مفيش حاجة متسجلة',
    noMealsSub: 'دوس + وصوّر أول طبق',
    navHome: 'الرئيسية', navDiary: 'اليوميات', navProgress: 'التقدم', navProfile: 'حسابي',
    food: 'أكل', barcode: 'باركود', label: 'ملصق',
    analyzing: 'بقرا الطبق...',
    camHint: 'صوّر من فوق والطبق كله في الكادر',
    camEmpty: 'الكاميرا لسه مقفولة',
    camEmptySub: 'دوس الزرار الأحمر وهيفتح كاميرا الموبايل',
    demoNote: 'لسه مفيش AI: انت اللي بتختار الطبق من القايمة',
    backToPhoto: 'ارجع للصورة',
    barcodeTitle: 'الباركود لسه مش في النسخة دي',
    barcodeText: 'التاب موجود عشان يبقى فيه مكان للباركود بعدين. دلوقتي صوّر الطبق من تاب "أكل".',
    labelTitle: 'قراءة الملصق لسه مش في النسخة دي',
    labelText: 'قراءة الملصق محتاجة نفس خطوة الـ AI بتاعة الصورة. دلوقتي سجّل الطبق من تاب "أكل".',
    match: 'تطابق {n}%',
    demoPill: 'ديمو',
    estPill: 'تقدير',
    gramsEst: 'تقدير',
    aiEstimateNote: 'الأرقام دي تقدير الموديل للطبق، مش من قايمة الأكل. عدّل الجرامات لو شايفها بعيدة.',
    sampleMatch: 'تطابق تجريبي',
    editName: 'تعديل الاسم',
    calories: 'سعرات',
    gramsShort: 'جم',
    portionPlate: 'طبق', portionHalf: 'نص طبق', portionSpoon: 'معلقة', portionLoaf: 'رغيف',
    portionPiece: 'قطعة', portionSkewer: 'سيخ', portionSlice: 'شريحة', portionBunch: 'عنقود',
    portionBowl: 'طبق', portionCup: 'كوباية', portionHalfCup: 'نص كوباية', portionServing: 'حصة',
    mlShort: 'مل', per100ml: 'في 100 مل', oilSpoons: 'حوالي {n} معلقة',
    cookedQ: 'إزاي اتطبخ؟',
    oilNone: 'بدون زيت', oilLittle: 'زيت خفيف', oilLots: 'زيت كتير',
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
    creditsTitle: 'المصادر', creditsNote: 'صور الأطباق من ويكيميديا كومنز، وكل صورة مستخدمة بالترخيص المكتوب جنبها.',
    cancel: 'إلغاء', save: 'احفظ', reset: 'امسح',
    resetTodayQ: 'هتمسح كل الوجبات المسجلة النهاردة. متأكد؟',
    resetAllQ: 'هتمسح كل الأيام والأطباق اللي ضفتها والإعدادات. مفتاح الذكاء الاصطناعي هيفضل محفوظ. متأكد؟',
    detailsTitle: 'اللي جوّه الطبق', per100: 'في 100 جم', portionWeights: 'أوزان الحصص',
    sourceNote: 'متوسطات للطبخ البيتي، مش قياسات معمل. عدّلها من foods.js.',
    oilNote: 'كل درجة زيت بتغيّر الطبق ده بحوالي {kcal} سعرة في كل 100 {u}.',
    mealBreakfast: 'فطار', mealLunch: 'غداء', mealDinner: 'عشا', mealSnack: 'سناك',
    altTitle: 'توقعات تانية', altsHint: 'اختار الطبق. ولو مش صح غيّره.',
    deleteMeal: 'امسح الوجبة دي', startOver: 'ابدأ من جديد', more: 'خيارات',
    goalTitle: 'هدفك', targetTitle: 'الهدف اليومي',
    kcalUnit: 'سعرة', today: 'النهاردة',
    storageFull: 'المساحة اتملت — امسح أيام قديمة.',
    noFlash: 'الكاميرا دي مفيهاش تحكم في الفلاش'
  }
};
/* ------------------------------------------------- onboarding and profile --
   Copy for the onboarding flow, the split names and the profile page. Added with
   a guard so nothing that already exists in the dictionary above gets replaced.
   ------------------------------------------------------------------------- */

(function (add) {
  ['en', 'ar'].forEach((L) => {
    Object.keys(add[L]).forEach((k) => { if (!(k in I18N[L])) I18N[L][k] = add[L][k]; });
  });
})({
  en: {
    obStep: 'Step', obOf: 'of', obNext: 'Continue', obSkip: 'Skip',
    obS1t: 'First, about you', obS1s: 'Targets are personal. Two numbers and we can work them out.',
    obMale: 'Male', obFemale: 'Female', obAge: 'Age', obYears: 'years',
    obName: 'Name', obOptional: 'optional', obNamePh: 'e.g. Mohamed',
    obS2t: 'Your height and weight', obS2s: 'What the scale says today. You can change it any time.',
    obHeight: 'Height', obWeight: 'Weight',
    obS3t: 'Where are you going?', obS3s: 'This sets the direction of your calories.',
    obLose: 'Lose fat', obLoseS: 'A steady drop', obKeep: 'Stay the same', obKeepS: 'Hold your weight',
    obGain: 'Build muscle', obGainS: 'A slow climb',
    obRate: 'How fast?', obRateS: 'Per week',
    obS4t: 'How active are you?', obS4s: 'Your day, not your workouts. Training days come next.',
    obA1: 'Sitting most of the day', obA1s: 'Desk, car, little walking',
    obA2: 'Lightly active', obA2s: 'Some walking most days',
    obA3: 'Moderately active', obA3s: 'On your feet a good part of the day',
    obA4: 'Very active', obA4s: 'Physical work or long walks daily',
    obA5: 'Extremely active', obA5s: 'Hard physical work, every day',
    obDays: 'Training days a week', obDaysS: 'How many days you actually go.',
    obS5t: 'Your split', obS5s: 'Four days a week, and you pick the shape of it.',
    obScheme: 'Scheme', obSchemeNote: 'Only at four days',
    obRT: 'Your daily targets', obRS: 'Built from your numbers, and yours to change later.',
    obKcal: 'kcal', obKcalSub: 'a day', obStart: 'Start',
    pfEdit: 'Edit my data', pfMyPlan: 'My plan', pfSplit: 'Training split',
    pfGoal: 'Goal', pfAbout: 'About me', pfDay: 'Day',
    splitFull: 'Full body', splitUL: 'Upper / Lower', splitAP: 'Anterior / Posterior', splitTL: 'Torso / Limbs',
    splitPPLUL: 'Push Pull Legs + Upper / Lower', splitPPL2: 'Push Pull Legs twice',
    dayUpper: 'Upper', dayLower: 'Lower', dayPush: 'Push', dayPull: 'Pull', dayLegs: 'Legs',
    dayFull: 'Full body', dayAnt: 'Anterior', dayPost: 'Posterior', dayTorso: 'Torso', dayLimbs: 'Limbs',
    unitCm: 'cm', unitKg: 'kg'
  },
  ar: {
    obStep: 'خطوة', obOf: 'من', obNext: 'كمل', obSkip: 'تخطي',
    obS1t: 'خلينا نعرفك', obS1s: 'الأهداف بتبقى على مقاسك. رقمين وبنحسبهم.',
    obMale: 'راجل', obFemale: 'ست', obAge: 'السن', obYears: 'سنة',
    obName: 'الاسم', obOptional: 'اختياري', obNamePh: 'مثلاً محمد',
    obS2t: 'طولك ووزنك', obS2s: 'اللي الميزان بيقوله النهاردة. تقدر تغيره في أي وقت.',
    obHeight: 'الطول', obWeight: 'الوزن',
    obS3t: 'رايح على فين؟', obS3s: 'ده اللي بيحدد اتجاه السعرات.',
    obLose: 'أخس', obLoseS: 'نزول ثابت', obKeep: 'أثبت', obKeepS: 'حافظ على وزنك',
    obGain: 'أزود عضل', obGainS: 'زيادة بطيئة',
    obRate: 'بسرعة قد إيه؟', obRateS: 'في الأسبوع',
    obS4t: 'نشاطك قد إيه؟', obS4s: 'يومك العادي، مش التمرين. أيام التمرين جاية.',
    obA1: 'قاعد أغلب اليوم', obA1s: 'مكتب وعربية ومشي قليل',
    obA2: 'نشاط خفيف', obA2s: 'مشي شوية كل يوم',
    obA3: 'نشاط متوسط', obA3s: 'واقف على رجلك جزء كبير من اليوم',
    obA4: 'نشيط', obA4s: 'شغل جسماني أو مشي طويل كل يوم',
    obA5: 'نشيط جدًا', obA5s: 'شغل تقيل كل يوم',
    obDays: 'بتتمرن كام يوم في الأسبوع؟', obDaysS: 'الأيام اللي بتروحها فعلًا.',
    obS5t: 'خطة التمرين', obS5s: 'أربع أيام في الأسبوع، وانت تختار شكلها.',
    obScheme: 'الشكل', obSchemeNote: 'في الأربع أيام بس',
    obRT: 'أهدافك اليومية', obRS: 'محسوبة من أرقامك، وتقدر تغيرها بعدين.',
    obKcal: 'سعرة', obKcalSub: 'في اليوم', obStart: 'ابدأ',
    pfEdit: 'عدّل بياناتي', pfMyPlan: 'خطتي', pfSplit: 'خطة التمرين',
    pfGoal: 'الهدف', pfAbout: 'عني', pfDay: 'يوم',
    splitFull: 'جسم كامل', splitUL: 'علوي / سفلي', splitAP: 'أمامي / خلفي', splitTL: 'جذع / أطراف',
    splitPPLUL: 'دفع سحب رجل + علوي / سفلي', splitPPL2: 'دفع سحب رجل مرتين',
    dayUpper: 'علوي', dayLower: 'سفلي', dayPush: 'دفع', dayPull: 'سحب', dayLegs: 'رجل',
    dayFull: 'جسم كامل', dayAnt: 'أمامي', dayPost: 'خلفي', dayTorso: 'جذع', dayLimbs: 'أطراف',
    unitCm: 'سم', unitKg: 'كجم'
  }
});


/* ------------------------------------- food list, picker and the camera --
   Same guard: these never replace a key that already exists.
   ------------------------------------------------------------------------- */
(function (add) {
  ['en', 'ar'].forEach((L) => {
    Object.keys(add[L]).forEach((k) => { if (!(k in I18N[L])) I18N[L][k] = add[L][k]; });
  });
})({
  en: {
    pickTitle: 'Which dish is this?',
    pickSub: 'The app cannot see the photo yet, so you pick the dish and the numbers follow.',
    pickOr: 'Quick picks',
    pickSearch: 'Search the list or add a food',
    addFood: 'Add a food',
    addFoodSub: 'Name it and give the calories for one plate. It stays on your phone.',
    foodNameAr: 'Name in Arabic',
    foodNameEn: 'Name in English (optional)',
    foodKcal: 'Calories in one plate',
    foodGrams: 'Portion size (g or ml)',
    foodUnit: 'Measured in', foodUnitG: 'Grams', foodUnitMl: 'Millilitres',
    foodPiece: 'One piece weighs, in grams (optional)',
    foodMacros: 'Protein, carbs and fat are optional',
    editFood: 'Edit this food',
    deleteFood: 'Delete',
    foodAdded: 'Added to your list',
    foodDeleted: 'Deleted',
    needName: 'Give it a name first',
    needKcal: 'Add the calories for one plate',
    customTag: 'mine',
    save: 'Save'
  },
  ar: {
    pickTitle: 'ايه الطبق ده؟',
    pickSub: 'التطبيق لسه مش شايف الصورة، فانت اللي بتختار الطبق وإحنا نحسب.',
    pickOr: 'اختيارات سريعة',
    pickSearch: 'دوّر في القايمة أو ضيف أكل',
    addFood: 'ضيف أكل',
    addFoodSub: 'اكتب اسمه والسعرات بتاعة الصحن. هيفضل محفوظ على الموبايل.',
    foodNameAr: 'الاسم بالعربي',
    foodNameEn: 'الاسم بالإنجليزي (اختياري)',
    foodKcal: 'سعرات الصحن',
    foodGrams: 'حجم الحصة (جرام أو مللي)',
    foodUnit: 'بيتقاس بـ', foodUnitG: 'جرام', foodUnitMl: 'مللي',
    foodPiece: 'وزن الحبة الواحدة بالجرام (اختياري)',
    foodMacros: 'البروتين والكارب والدهون اختياري',
    editFood: 'عدّل الأكل ده',
    deleteFood: 'امسح',
    foodAdded: 'اتضاف للقايمة',
    foodDeleted: 'اتمسح',
    needName: 'اكتبله اسم الأول',
    needKcal: 'اكتب سعرات الصحن',
    customTag: 'بتاعي',
    save: 'احفظ'
  }
});

/* ------------------------------------------- photo recognition (v7) --
   Same guard again. These keys only ever fill gaps.
   ------------------------------------------------------------------------- */
(function (add) {
  ['en', 'ar'].forEach((L) => {
    Object.keys(add[L]).forEach((k) => { if (!(k in I18N[L])) I18N[L][k] = add[L][k]; });
  });
})({
  en: {
    aiOn: 'On', aiOff: 'Off',
    aiSheetTitle: 'Photo recognition',
    aiSheetSub: 'Kalvyn sends the photo to Google Gemini, and Gemini names the dish. Your key stays inside this browser on this phone. It is never saved in the code.',
    aiKeyLabel: 'Your Gemini key',
    aiKeyPh: 'Paste the key here',
    aiKeyHelp: 'Get one free at',
    aiKeyWarn: 'Anyone holding this phone can read this key. Keep it to yourself.',
    aiKeySave: 'Save the key', aiKeyClear: 'Remove the key',
    aiSaved: 'Saved. The next photo names the dish by itself.',
    aiCleared: 'Key removed. You pick the dish again.',
    aiKeyShort: 'That key looks too short.',
    aiOffNote: 'No key saved, so you pick the dish yourself.',
    camAiHint: 'The AI names the dish from the photo',
    unsureTitle: 'Not sure about this one',
    unsureSub: 'The photo was not clear enough to confirm the dish. Closest guesses:',
    failedTitle: 'Could not read the plate',
    failedSub: 'Pick the dish yourself and the numbers follow.',
    altSwitch: 'Switch to this',
    errKey: 'The key was refused. Check it in Settings.',
    errQuota: 'Too many photos for now. Try again in a minute.',
    errNetwork: 'No connection. Pick the dish yourself.',
    errTimeout: 'The AI took too long. Pick the dish yourself.',
    errServer: 'The AI did not answer. Pick the dish yourself.',
    errBusy: 'Google is busy right now. Try again in a bit.',
    errBad: 'The AI answer did not make sense. Pick the dish yourself.',
    readingSlow: 'Still reading, the connection is slow...',
    photoUnreadable: 'This photo cannot be opened by the browser. Shoot it with the red button inside the app, or set the phone camera to JPEG.'
  },
  ar: {
    aiOn: 'شغّال', aiOff: 'مقفول',
    aiSheetTitle: 'التعرّف على الصورة',
    aiSheetSub: 'كالفن بيبعت الصورة لجوجل Gemini وهو اللي يقولك اسم الطبق. المفتاح بيتحفظ جوه المتصفح على الموبايل ده بس، ومش بيتحفظ في الكود.',
    aiKeyLabel: 'مفتاح Gemini بتاعك',
    aiKeyPh: 'الصق المفتاح هنا',
    aiKeyHelp: 'هاته ببلاش من',
    aiKeyWarn: 'أي حد شايل الموبايل ده يقدر يشوف المفتاح. خليه معاك.',
    aiKeySave: 'احفظ المفتاح', aiKeyClear: 'امسح المفتاح',
    aiSaved: 'اتحفظ. أول صورة جاية هتقولك الطبق لوحده.',
    aiCleared: 'المفتاح اتمسح. هتختار الطبق بنفسك تاني.',
    aiKeyShort: 'المفتاح ده شكله ناقص.',
    aiOffNote: 'مفيش مفتاح محفوظ، فانت اللي هتختار الطبق.',
    camAiHint: 'الـ AI بيقولك الطبق من الصورة',
    unsureTitle: 'مش متأكد من الطبق ده',
    unsureSub: 'الصورة مش واضحة كفاية أتأكد منها. أقرب احتمالات:',
    failedTitle: 'مقدرتش أقرا الطبق',
    failedSub: 'اختار الطبق بنفسك والسعرات هتتحسب.',
    altSwitch: 'غيّر لهذا',
    errKey: 'المفتاح مرفوض. راجعه من الإعدادات.',
    errQuota: 'صور كتير في وقت قصير. جرّب تاني بعد دقيقة.',
    errNetwork: 'مفيش نت. اختار الطبق بنفسك.',
    errTimeout: 'الـ AI اتأخر. اختار الطبق بنفسك.',
    errServer: 'الـ AI مردّش. اختار الطبق بنفسك.',
    errBusy: 'جوجل مشغولة دلوقتي، جرّب بعد شوية.',
    errBad: 'رد الـ AI مش مفهوم. اختار الطبق بنفسك.',
    readingSlow: 'لسه بقرا، النت بطيء شوية...',
    photoUnreadable: 'الصورة دي المتصفح مش قادر يفتحها. صوّر بالزرار الأحمر من جوه التطبيق، أو غيّر صيغة كاميرا الموبايل لـ JPEG.'
  }
});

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
  if (h >= 5 && h < 11) return 'breakfast';
  if (h >= 11 && h < 16) return 'lunch';
  if (h >= 16 && h < 21) return 'dinner';
  return 'snack';                    // 21:00 to 04:59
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
  if (!s.days || typeof s.days !== 'object' || Array.isArray(s.days)) s.days = {};
  Object.keys(s.days).forEach((k) => {
    s.days[k] = Array.isArray(s.days[k]) ? s.days[k].filter((e) => e && typeof e === 'object') : [];
  });
  ['kcal', 'protein', 'carbs', 'fat'].forEach((k) => {
    const n = Number(s.settings[k]);
    s.settings[k] = (isFinite(n) && n > 0) ? n : DEFAULT_SETTINGS[k];
  });
  s.custom = Array.isArray(s.custom) ? s.custom : [];
  s.ai = Array.isArray(s.ai) ? s.ai : [];
  return s;
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    toast(t('storageFull'));
  }
}

/* The list he can pick from: the built-in dishes plus anything he added himself. */
function allFoods() {
  return (window.FOODS || []).concat(state.custom || [], state.ai || []);
}

const getFood = (id) => allFoods().find((f) => f.id === id) || null;

/* Arabic search should not care about hamza, taa marbuta, alef maqsura or diacritics. */
function normText(v) {
  return String(v == null ? '' : v)
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640\u200c-\u200f]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(/\s+/g, ' ')
    .trim();
}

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
  return (state.days[key] || []).filter((e) => e && typeof e === 'object').sort((a, b) => (a.ts || 0) - (b.ts || 0));
}

function totalsFor(key) {
  const t0 = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  for (const e of state.days[key] || []) {
    if (!e || typeof e !== 'object') continue;
    t0.kcal += Number(e.kcal) || 0;
    t0.protein += Number(e.protein) || 0;
    t0.carbs += Number(e.carbs) || 0;
    t0.fat += Number(e.fat) || 0;
  }
  return t0;
}

/* Calories and macros for a weight and an oil choice. */
function calcFood(food, grams, oil) {
  const f = grams / 100;
  const r1 = (n) => Math.round(n * 10) / 10;
  const base = hasOil(food) ? food.oil : 0;
  const mult = OIL_STEPS[oil] == null ? 1 : OIL_STEPS[oil];
  const d = base * (mult - 1);                 // grams of oil added or removed, per 100
  return {
    kcal: Math.max(0, Math.round((food.per100.kcal + OIL_KCAL_PER_G * d) * f)),
    protein: Math.max(0, r1(food.per100.p * f)),
    carbs: Math.max(0, r1(food.per100.c * f)),
    fat: Math.max(0, r1((food.per100.f + d) * f))
  };
}

function hasOil(food) { return !!food && typeof food.oil === 'number' && food.oil > 0; }
function unitWord(food) { return food && food.unit === 'ml' ? t('mlShort') : t('gramsShort'); }
const plain = (n) => String(Math.round(Number(n || 0) * 10) / 10);

/* The portion a dish opens on. */
function defPortion(food) {
  const p = (food && food.portions) || {};
  if (p.plate) return p.plate;
  if (p.slice) return p.slice;
  if (p.bunch) return p.bunch;
  if (p.bowl) return p.bowl;
  if (p.skewer) return p.skewer;
  if (p.cup) return p.cup;
  if (p.loaf) return p.loaf;
  if (food && food.piece) return ((food.counts && food.counts[0]) || 1) * food.piece;
  if (p.piece) return p.piece;
  if (p.spoon) return p.spoon;
  if (p.half) return p.half;
  // Last resort only. Every dish in foods.js carries a portion, so this is the
  // guard for a dish someone types in by hand, not a value a built-in dish hits.
  return 100;
}

function portionLabel(food, k) {
  if (k === 'piece' && food.pieceName) return food.pieceName;
  if (k === 'plate' && food.unit === 'ml') return t('portionServing');
  return t(PKEY[k] || 'portionPlate');
}

/* "حبة", "حبتين", "5 حبات" or "2.5 سيخ" */
function countText(food, key, n) {
  n = Math.round(n * 10) / 10;
  if (key === 'piece' && food.pieceName) {
    if (n === 1) return food.pieceName;
    if (n === 2) return food.pieceName2 || food.pieceName;
    return plain(n) + ' ' + (food.pieceNameN || food.pieceName);
  }
  return plain(n) + ' ' + portionLabel(food, key);
}

function spoonsText(food, grams, step) {
  const g = food.oil * (grams / 100) * OIL_STEPS[step];
  const n = Math.round((g / SPOON_G) * 2) / 2;
  if (n <= 0) return '—';
  return t('oilSpoons', { n: plain(n) });
}

function parseNum(v) {
  const s = String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u066B,]/g, '.');
  return parseFloat(s);
}

/* ----------------------------------------------------------------- toast -- */

let toastTimer = null;
function toast(msg, ms) {
  const n = $('toast');
  n.textContent = msg;
  n.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => n.classList.remove('is-on'), ms || 2400);
}

/* ----------------------------------------------------------------- sheet -- */


/* --------------------------------------------------------------------------
   Dish photos. The map lives in images.js: thumb, hero, and the credit line
   for the licences that need one. A dish with no entry gets the monogram.
   -------------------------------------------------------------------------- */
const DISH_IMAGES = window.DISH_IMAGES || {};
const CUISINE_ORDER = ['egypt', 'gulf', 'levant', 'basic', 'fruit'];
const CUISINE_LABEL = {
  egypt: { en: 'Egyptian', ar: 'مصري' },
  gulf: { en: 'Gulf', ar: 'خليجي' },
  levant: { en: 'Levantine', ar: 'شامي' },
  basic: { en: 'Basics', ar: 'أساسيات' },
  fruit: { en: 'Fruits', ar: 'فواكه' }
};

function dishImage(id) { return DISH_IMAGES[id] || null; }

function cuisineLabel(c) {
  const l = CUISINE_LABEL[c] || CUISINE_LABEL.basic;
  return state.settings.lang === 'ar' ? l.ar : l.en;
}

function dishThumbHtml(f) {
  const im = dishImage(f.id);
  if (im) {
    return '<span class="dish-thumb"><img src="' + esc(im.thumb) + '" alt="" width="46" height="46" loading="lazy"></span>';
  }
  const initial = (foodName(f) || '?').trim().charAt(0);
  return '<span class="dish-thumb is-empty is-' + esc(f.cuisine || 'basic') + '"><span>' + esc(initial) + '</span></span>';
}

function dishGroupHtml(label, list, render) {
  return '<h3 class="dish-group"><span>' + esc(label) + '</span>' +
    '<span class="dish-group-n">' + list.length + '</span></h3>' + list.map(render).join('');
}

function openSheet(html) {
  ui.sheetHandler = null;          // one handler at a time, never stacked
  $('sheet').innerHTML = '<div class="sheet-handle"></div>' + html;
  $('sheetBackdrop').hidden = false;
  icons();
  return $('sheet');
}

function closeSheet() {
  ui.sheetHandler = null;
  $('sheetBackdrop').hidden = true;
  $('sheet').innerHTML = '';
}

/* -------------------------------------------------------------- routing -- */

/* Screens change with a movement instead of a cut. The browser snapshots the
   screen that is leaving, we swap the DOM, and it plays the two against each
   other in the direction the move really has: sideways between the four tabs,
   up into a deeper screen (settings, credits, result, camera) and back down out
   of it. A phone that asks for reduced motion, or a browser without the API,
   gets the instant swap it always had. */
const TAB_ORDER = ['home', 'diary', 'progress', 'profile'];
const DEEP_VIEWS = ['settings', 'credits', 'result', 'camera', 'onboarding'];
const REDUCED_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
let viewTransition = null;
// The first screen is painted, not travelled to: a transition before the page has
// painted once has nothing to snapshot and the browser aborts it.
let paintedOnce = false;
requestAnimationFrame(() => requestAnimationFrame(() => { paintedOnce = true; }));

function navKind(from, to) {
  if (from === to) return 'fade';
  const a = TAB_ORDER.indexOf(from);
  const b = TAB_ORDER.indexOf(to);
  if (a >= 0 && b >= 0) return b > a ? 'fwd' : 'back';
  if (DEEP_VIEWS.indexOf(to) >= 0 && DEEP_VIEWS.indexOf(from) < 0) return 'push';
  if (DEEP_VIEWS.indexOf(from) >= 0 && DEEP_VIEWS.indexOf(to) < 0) return 'pop';
  return 'fade';
}

function showView(view) {
  if (view === 'result' && !ui.result) view = 'home';   // Back must never land on a dead result
  if (ui.view === 'camera' && view !== 'camera') stopPreview();
  const from = ui.view;

  const apply = () => {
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
    if (view === 'profile') renderProfile();
    if (view === 'onboarding') renderOnboarding();
    if (view === 'camera') renderCamera();

    window.scrollTo(0, 0);
    icons();
  };

  const canAnimate = !REDUCED_MOTION && paintedOnce && document.visibilityState === 'visible' &&
    typeof document.startViewTransition === 'function' && !viewTransition;
  if (!canAnimate) { apply(); return; }

  const root = document.documentElement;
  root.dataset.nav = navKind(from, view);
  try {
    viewTransition = document.startViewTransition(apply);
    viewTransition.finished.catch(() => {}).then(() => {
      viewTransition = null;
      delete root.dataset.nav;
    });
  } catch (e) {
    viewTransition = null;
    delete root.dataset.nav;
    apply();
  }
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

  // The ring fills as he eats: empty at the start of the day, full at the goal.
  // The number inside is what he has eaten, and the goal sits under it.
  const eaten = Math.max(0, Math.round(tot.kcal));
  const over = eaten > s.kcal;

  $('kcalLeft').textContent = fmt(eaten);
  $('kcalLeftLabel').textContent = t('kcalEaten');
  $('kcalTarget').textContent = over
    ? t('ofTargetOver', { n: fmt(s.kcal), d: fmt(eaten - s.kcal) })
    : t('ofTarget', { n: fmt(s.kcal) });

  const frac = over ? 1 : clamp(eaten / s.kcal, 0, 1);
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
  // No photo of his own plate: use the dish photo from the list, so a logged
  // meal looks like the dish he picked instead of a coloured letter tile.
  const dish = dishImage(e.foodId);
  if (dish) return '<img class="meal-thumb" src="' + esc(dish.thumb) + '" alt="" loading="lazy">';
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
      '<span class="meal-sub">' + fmtTime(e.ts) + ' · ' + fmt(e.grams) + ' ' + unitWord(getFood(e.foodId)) + '</span>' +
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
  if (food) $('camDemo').textContent = t(recognitionReady() ? 'camAiHint' : 'demoNote');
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

/* ------------------------------------------------------------- the photo --
   One decode, one resize, and everything after it uses that same image: the
   preview, the payload for the model, and the little thumbnail saved with the
   meal. A phone camera photo is 12 megapixels and several megabytes; sent as it
   is, the upload alone can outlast any timeout on mobile data. And when the
   browser cannot read the file at all (HEIC from the system camera is the usual
   case), nothing is sent and nothing broken is shown.
   ------------------------------------------------------------------------- */

const PHOTO = { maxEdge: 512, quality: 0.8, minBytes: 1500 };

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.width && img.height ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/* Draw the image into a canvas at a sane size and hand back a real JPEG data
   URL, or null. A canvas that failed to allocate returns "data:," which is
   truthy and useless, so the shape is checked rather than trusted. */
function toJpeg(img, maxEdge, quality) {
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let out = '';
  try {
    ctx.drawImage(img, 0, 0, w, h);
    out = canvas.toDataURL('image/jpeg', quality);
  } catch (e) {
    out = '';
  }
  canvas.width = 0;
  canvas.height = 0;
  if (!out || out.indexOf('data:image/jpeg;base64,') !== 0 || out.length < PHOTO.minBytes) return null;
  return out;
}

async function preparePhoto(dataUrl) {
  const img = await loadImage(dataUrl);
  if (!img) return null;
  const photo = toJpeg(img, PHOTO.maxEdge, PHOTO.quality);
  if (!photo) return null;
  const thumb = toJpeg(img, 240, 0.7);
  return { photo: photo, thumb: thumb || null, bytes: Math.round(photo.length * 0.75) };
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

function setAnalyzingLabel(key) {
  const row = $('camAnalyzing');
  const span = row && row.querySelector('.cam-analyzing-row span');
  if (span) span.textContent = t(key);
}

async function handlePhoto(dataUrl) {
  if (ui.busy) return;
  ui.busy = true;

  stopPreview();

  const prepared = await preparePhoto(dataUrl);
  if (!prepared) {
    ui.busy = false;
    $('camAnalyzing').hidden = true;
    toast(t('photoUnreadable'), 7000);
    return;
  }

  $('camShot').src = prepared.photo;
  $('camShot').hidden = false;
  $('camEmpty').hidden = true;

  const forced = new URLSearchParams(location.search).get('dish');
  const hero = prepared.photo;
  const thumb = prepared.thumb;

  /* ---- a key is saved: the model names the dish, nobody asks him --------- */
  if (recognitionReady()) {
    $('camAnalyzing').hidden = false;
    setAnalyzingLabel('analyzing');
    animateProgress();
    // A vision call on mobile data is not instant. Say so instead of sitting silent.
    const slow = setTimeout(() => setAnalyzingLabel('readingSlow'), 9000);

    let res = null;
    let err = null;
    try {
      res = await recognizePlate(hero);
    } catch (e) {
      err = e;
    }

    clearTimeout(slow);
    finishProgress();
    await new Promise((r) => setTimeout(r, 220));
    $('camAnalyzing').hidden = true;
    ui.busy = false;

    // 1. the model named a dish: that is the answer, straight away
    if (res && res.dish) {
      const inList = matchFood(res.dish);          // the list's numbers win
      const food = inList || makeAiFood(res);      // otherwise the model's own
      openResult({
        foodId: food.id,
        grams: res.portionGrams || defPortion(food),
        oil: 'little',                             // the model's per-100 g already counts the fat
        name: foodName(food),
        confidence: typeof res.confidence === 'number' ? res.confidence : null,
        ai: true,
        estimate: !inList,                         // the numbers are the model's
        estGrams: !!res.portionGrams,               // the weight is always its guess
        image: hero,
        thumb: thumb,
        meta: res.meta || null,
        model: res.model || '',
        alternatives: altIds(res.alternatives)
      });
      return;
    }

    // 2. the model saw food but cannot name it: its guesses go one tap away
    if (res && res.unsure) {
      openResult({
        foodId: null, oil: 'little', ai: true, pickReason: 'unsure',
        image: hero, thumb: thumb,
        alternatives: altIds(res.alternatives)
      });
      return;
    }

    // 3. the call failed: the photo stays, he picks the dish, nothing breaks.
    // The status, when there is one, rides along so the next failure can be read.
    const code = err && err.status >= 400 ? ' (' + err.status + ')' : '';
    toast(t(errorKey(err)) + code, 5000);
    openResult({ foodId: null, oil: 'little', ai: true, pickReason: 'failed', image: hero, thumb: thumb, diag: diagLine(err) });
    return;
  }

  /* ---- no key: exactly the v6 flow, he picks the dish ------------------- */
  ui.busy = false;
  const food = forced ? getFood(forced) : null;
  if (!food) {
    openResult({ foodId: null, image: hero, thumb: thumb, demo: true, oil: 'little', pickReason: 'nokey' });
    return;
  }

  openResult({
    foodId: food.id,
    grams: defPortion(food),
    oil: 'little',
    name: foodName(food),
    confidence: null,
    demo: true,
    image: hero,
    thumb: thumb,
    alternatives: []
  });
}

/* The dish list is the numbers we trust. If the model's name is a dish we
   already have, its per-100 g values are used and nothing is called an
   estimate. Matching ignores hamza, taa marbuta and diacritics, the same way
   search does, and accepts a longer name that contains a listed one
   ("سمك بلطي مشوي على الفحم" -> "سمك بلطي مشوي"). */
function matchFood(name) {
  const q = normText(name);
  if (!q) return null;
  const foods = window.FOODS || [];
  const exact = foods.find((f) => normText(f.ar) === q || normText(f.en) === q);
  if (exact) return exact;
  let best = null;
  foods.forEach((f) => {
    const n = normText(f.ar);
    if (n.length >= 5 && q.indexOf(n) >= 0 && (!best || n.length > normText(best.ar).length)) best = f;
  });
  return best;
}

/* A dish the list does not have: the model's name, the model's numbers, kept
   on the phone so an entry logged from it still opens later. */
function makeAiFood(res) {
  const grams = Math.round(clamp(res.portionGrams || 250, 20, 1500));
  const food = {
    id: 'ai-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    en: res.dish, ar: res.dish, cuisine: 'custom', ai: true,
    per100: { kcal: res.per100.kcal, p: res.per100.p, c: res.per100.c, f: res.per100.f },
    portions: { plate: grams, half: Math.max(20, Math.round(grams / 2)) }
  };
  state.ai = Array.isArray(state.ai) ? state.ai : [];
  state.ai.unshift(food);
  state.ai = state.ai.slice(0, 30);
  save();
  return food;
}

/* The model's other guesses, kept only where they are a dish he can tap. */
function altIds(list) {
  return (list || []).map((a) => {
    const f = matchFood(a && a.dish);
    return f ? { foodId: f.id, confidence: a.confidence } : null;
  }).filter(Boolean);
}

/* One small line under the heading when a call fails: the model, the status and
   the first part of the API's own words, so the next failure can be read
   instead of guessed at. Empty when there is nothing useful to say. */
function diagLine(e) {
  if (!e) return '';
  const d = e.diag || {};
  const bits = [];
  if (d.model) bits.push(d.model);
  if (d.status) bits.push('HTTP ' + d.status);
  else if (e.code) bits.push(e.code);
  if (d.body) bits.push(String(d.body).replace(/\s+/g, ' ').slice(0, 200));
  if (d.usage) bits.push('tokens ' + (d.usage.in || 0) + '+' + (d.usage.out || 0) + ' thoughts ' + (d.usage.thoughts || 0));
  if (d.trail) bits.push(String(d.trail).replace(/\s+/g, ' '));
  return bits.join(' \u00b7 ');
}

/* Which sentence he reads when the call fails. */
function errorKey(e) {
  const c = e && e.code;
  if (c === 'key') return 'errKey';
  if (c === 'quota') return 'errQuota';
  if (c === 'network') return 'errNetwork';
  if (c === 'timeout') return 'errTimeout';
  if (c === 'busy') return 'errBusy';
  if (c === 'server' || c === 'model') return 'errServer';
  return 'errBad';
}

/* ---------------------------------------------------------------- result -- */

function openResult(opts) {
  ui.result = Object.assign({ entryId: null, customName: null, manual: false }, opts);
  const food = getFood(ui.result.foodId);
  if (food && !ui.result.grams) ui.result.grams = defPortion(food);
  renderResult();
  navigate('result');
}

function renderResult() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);

  const img = $('resultImg');
  const valid = typeof r.image === 'string' && r.image.indexOf('data:image/') === 0;
  const photo = valid ? null : dishImage(r.foodId);
  if (valid) { img.src = r.image; img.style.visibility = 'visible'; }
  else if (photo) { img.src = photo.hero; img.style.visibility = 'visible'; }
  else { img.removeAttribute('src'); img.style.visibility = 'hidden'; }

  // The credit line belongs to the dish photo, never to the user's own shot.
  const credit = $('resultCredit');
  if (credit) {
    if (photo && photo.credit) {
      credit.hidden = false;
      credit.innerHTML = '<a href="' + esc(photo.creditUrl || '') + '" target="_blank" rel="noopener">' + esc(photo.credit) + '</a>';
    } else {
      credit.hidden = true;
      credit.textContent = '';
    }
  }

  if (!food) { renderPickState(); return; }
  setResultMode(false);

  $('dishName').textContent = r.name || foodName(food);
  $('dishNameInput').hidden = true;
  $('dishName').hidden = false;
  $('btnEditName').hidden = false;
  $('btnEditName').textContent = t('editName');

  // A percentage exists only when the model sent one. No number, no badge.
  const hasConf = typeof r.confidence === 'number';
  $('matchPct').textContent = r.demo ? t('sampleMatch') : (hasConf ? t('match', { n: Math.round(r.confidence * 100) }) : '');
  $('matchBadge').hidden = !!r.manual || (!r.demo && !hasConf);
  $('demoPill').hidden = !r.demo || !!r.manual;

  // In AI mode the name is the answer, and tapping it is the correction.
  $('dishName').classList.toggle('is-tappable', !!r.ai);
  $('dishName').setAttribute('aria-label', r.ai ? t('changeDish') : '');
  $('btnLogLabel').textContent = t(r.entryId ? 'saveChanges' : 'logMeal');
  $('btnDetails').textContent = t('details');

  // Which numbers are ours and which are the model's. Two separate things: the
  // dish's per-100 g values, and the weight of the portion in the frame.
  const est = !!r.estimate;
  $('estPill').hidden = !est || !!r.manual;
  $('gramsEst').hidden = !r.estGrams || !!r.manual;
  // The oil row exists only for a dish that is cooked with oil, and never for
  // an estimate (it already counts the fat the model saw).
  const showOil = !est && hasOil(food);
  if (!hasOil(food)) r.oil = 'little';
  $('cookedQ').hidden = !showOil;
  $('oilSeg').hidden = !showOil;
  r.unitMode = food.piece ? (r.unitMode || 'pc') : 'g';

  renderChips(food);
  recalc(true);
  icons();
}

/* The photo is up but no dish is chosen yet: no number, no claim. */
function setResultMode(picking) {
  $('pickBlock').hidden = !picking;
  $('metricGrid').hidden = picking;
  $('portionCard').hidden = picking;
  $('cookedQ').hidden = picking;
  $('oilSeg').hidden = picking;
  $('resultActions').hidden = picking;
  $('btnEditName').hidden = picking;
  $('btnChangeDish').hidden = picking;
}

const PICK_SUGGESTIONS = ['ful', 'tamia', 'koshari', 'molokhia', 'mahshi-cabbage', 'chicken-grill', 'rice', 'hawawshi'];

function renderPickChips() {
  const r = ui.result || {};
  const guessed = (r.alternatives || []).map((a) => getFood(a.foodId)).filter(Boolean);
  const list = guessed.length ? guessed : PICK_SUGGESTIONS.map((id) => getFood(id)).filter(Boolean);
  $('pickChips').innerHTML = list.map((f) => {
    const kcal = calcFood(f, defPortion(f), 'little').kcal;
    return '<button class="pick-chip" data-pick="' + f.id + '">' +
      '<span>' + esc(foodName(f)) + '</span>' +
      '<small>' + fmt(kcal) + ' ' + t('kcalUnit') + '</small></button>';
  }).join('');
}

function renderPickState() {
  const r = ui.result || {};
  const reason = r.pickReason || 'nokey';
  const guessed = (r.alternatives || []).length > 0;

  setResultMode(true);
  $('matchBadge').hidden = true;
  $('demoPill').hidden = reason !== 'nokey';
  $('estPill').hidden = true;
  $('gramsEst').hidden = true;
  $('dishName').classList.remove('is-tappable');
  $('dishName').textContent = t(reason === 'unsure' ? 'unsureTitle' : reason === 'failed' ? 'failedTitle' : 'pickTitle');
  $('dishNameInput').hidden = true;
  $('dishName').hidden = false;
  $('pickSub').textContent = t(reason === 'unsure' ? 'unsureSub' : reason === 'failed' ? 'failedSub' : 'pickSub');
  $('pickOrLabel').textContent = t(guessed ? 'altTitle' : 'pickOr');
  $('pickSearchLabel').textContent = t('pickSearch');

  const diag = reason === 'failed' ? String(r.diag || '') : '';
  const diagEl = $('pickDiag');
  if (diagEl) { diagEl.textContent = diag; diagEl.hidden = !diag; }
  $('mKcal').textContent = '\u2014';
  $('mProtein').textContent = '\u2014';
  $('mCarbs').textContent = '\u2014';
  $('mFat').textContent = '\u2014';
  $('gramsVal').value = '\u2014';
  renderPickChips();
  icons();
}

function renderChips(food) {
  const r = ui.result;
  const ports = food.portions || {};
  const pc = !!food.piece && r.unitMode === 'pc';
  const html = [];
  const chip = (label, grams) => {
    const on = Math.abs(r.grams - grams) < 0.5;
    html.push('<button class="chip' + (on ? ' is-active' : '') + '" data-grams="' + grams + '">' + esc(label) + '</button>');
  };
  if (food.piece) {
    (food.counts || [1, 2]).forEach((n) => {
      const g = Math.round(n * food.piece * 10) / 10;
      chip(countText(food, 'piece', n) + (pc ? '' : ' \u00b7 ' + fmt(g)), g);
    });
  }
  CHIP_ORDER.forEach((k) => {
    if (!ports[k]) return;
    if (food.piece && k === 'piece') return;
    chip(portionLabel(food, k), ports[k]);
  });
  $('portionChips').innerHTML = html.join('');
}

function recalc(force) {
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

  const pc = !!food.piece && r.unitMode === 'pc';
  const shown = pc ? r.grams / food.piece : r.grams;
  const field = $('gramsVal');
  if (force || document.activeElement !== field) field.value = plain(shown);
  $('gramsUnit').textContent = pc ? food.pieceName : unitWord(food);

  // the same amount said the other way
  let eq = '';
  if (pc) eq = '= ' + fmt(r.grams) + ' ' + unitWord(food);
  else if (food.piece) eq = '= ' + countText(food, 'piece', r.grams / food.piece);
  else if (food.unit === 'ml') eq = '= ' + plain(r.grams / ((food.portions && food.portions.cup) || 240)) + ' ' + t('portionCup');
  else {
    const key = ['piece', 'skewer', 'slice'].find((k) => food.portions && food.portions[k]);
    if (key) eq = '= ' + countText(food, key, r.grams / food.portions[key]);
  }
  $('gramsEq').textContent = eq;
  $('gramsEq').hidden = !eq;

  const seg = $('unitSeg');
  seg.hidden = !food.piece;
  if (food.piece) {
    seg.innerHTML =
      '<button data-unit="pc" class="' + (pc ? 'is-active' : '') + '">' + esc(food.pieceName) + '</button>' +
      '<button data-unit="g" class="' + (!pc ? 'is-active' : '') + '">' + esc(unitWord(food)) + '</button>';
  }

  els('#portionChips .chip').forEach((b) => {
    b.classList.toggle('is-active', Math.abs(r.grams - Number(b.dataset.grams)) < 0.5);
  });

  if (hasOil(food)) {
    $('oilSeg').innerHTML = ['none', 'little', 'lots'].map((k) =>
      '<button data-oil="' + k + '" class="' + (r.oil === k ? 'is-active' : '') + '">' +
        '<span>' + t({ none: 'oilNone', little: 'oilLittle', lots: 'oilLots' }[k]) + '</span>' +
        '<small>' + spoonsText(food, r.grams, k) + '</small></button>'
    ).join('');
  }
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

  const ai = recognitionReady();
  $('valAi').textContent = t(ai ? 'aiOn' : 'aiOff');
  $('valAi').classList.toggle('is-lime', ai);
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
          '<span class="meal-sub">' + t(mealKey(e.meal)) + ' · ' + fmtTime(e.ts) + ' · ' + fmt(e.grams) + ' ' + unitWord(getFood(e.foodId)) + '</span>' +
        '</span>' +
        '<span class="meal-kcal">' + fmt(e.kcal) + '</span>' +
        '<button class="row-del" data-del="' + e.id + '" aria-label="Delete"><i data-lucide="trash-2"></i></button>' +
        '</div>';
    }).join('');
  }
  icons();
}

/* ---------------------------------------------------------------- sheets -- */

/* Tapping + asks which way he wants to add a meal instead of opening the camera
   by itself: photograph it, or find it in the list. Two cards, the camera dark
   on top, because the two paths are two different places and not two settings. */
function openAddSheet() {
  const count = fmt((window.FOODS || []).length + (state.custom || []).length);
  const sheet = openSheet(
    '<h2>' + t('addMealTitle') + '</h2>' +
    '<p class="sub">' + t('addMealSub') + '</p>' +
    '<button class="entry-card is-primary" data-entry="photo">' +
      '<span class="entry-ico"><i data-lucide="camera"></i></span>' +
      '<span class="entry-text"><strong>' + t('entryPhoto') + '</strong>' +
      '<small>' + t('entryPhotoSub') + '</small></span>' +
      '<span class="entry-go"><i data-lucide="chevron-left"></i></span>' +
    '</button>' +
    '<button class="entry-card" data-entry="list">' +
      '<span class="entry-ico"><i data-lucide="search"></i></span>' +
      '<span class="entry-text"><strong>' + t('entryList') + '</strong>' +
      '<small>' + t('entryListSub', { n: count }) + '</small></span>' +
      '<span class="entry-go"><i data-lucide="chevron-left"></i></span>' +
    '</button>'
  );

  ui.sheetHandler = (ev) => {
    const card = ev.target.closest('[data-entry]');
    if (!card) return;
    closeSheet();
    if (card.dataset.entry === 'photo') {
      setCamTab('food');
      navigate('camera');
    } else {
      ui.result = null;          // a fresh add, not a correction of the last one
      openDishPicker({});
    }
  };
}

function openDishPicker(opts) {
  opts = opts || {};

  // The model's other guesses live here, not on the result: tucked away, one tap
  // from the dish name, and only while the answer is still the model's.
  const alts = (ui.result && Array.isArray(ui.result.alternatives)) ? ui.result.alternatives : [];
  const altRows = alts
    .map((a) => ({ food: getFood(a.foodId), conf: a.confidence }))
    .filter((x) => x.food);
  const altHtml = altRows.length ? (
    '<p class="alt-title">' + t('altTitle') + '</p>' +
    '<div class="alt-chips">' + altRows.map((x) => {
      const kcal = calcFood(x.food, defPortion(x.food), 'little').kcal;
      const pct = typeof x.conf === 'number' ? ' \u00b7 ' + Math.round(x.conf * 100) + '%' : '';
      return '<button class="alt-chip" data-alt="' + x.food.id + '">' +
        '<span>' + esc(foodName(x.food)) + '</span>' +
        '<small>' + fmt(kcal) + ' ' + t('kcalUnit') + pct + '</small></button>';
    }).join('') + '</div>'
  ) : '';

  openSheet(
    '<h2>' + t('searchDish') + '</h2>' +
    '<p class="sub">' + t('altsHint') + '</p>' +
    altHtml +
    '<div class="sheet-search"><i data-lucide="search"></i>' +
    '<input id="dishQuery" type="search" autocomplete="off" placeholder="' + esc(t('searchDish')) + '"></div>' +
    '<div id="dishResults"></div>' +
    '<div class="sheet-actions"><button class="btn-ghost" id="dishAdd"><i data-lucide="plus"></i><span>' + t('addFood') + '</span></button></div>'
  );

  els('#sheet [data-alt]').forEach((b) => b.addEventListener('click', () => {
    const food = getFood(b.dataset.alt);
    if (!food) return;
    closeSheet();
    chooseFood(food, { forChange: true });
  }));

  const input = $('dishQuery');
  const results = $('dishResults');

  const draw = (q) => {
    const query = normText(q);
    const foods = allFoods().filter((f) => {
      if (f.ai) return false;   // the model's own dishes stay out of the list
      if (!query) return true;
      const hay = normText(f.ar + ' ' + f.en + ' ' + f.id);
      if (hay.indexOf(query) >= 0) return true;
      return hay.split(' ').some((w) => w.indexOf(query) === 0);
    });

    if (!foods.length) {
      results.innerHTML = '<p class="sub" style="padding:12px 4px">' + t('noResults') + '</p>' +
        '<button class="row" data-addnew><i data-lucide="plus"></i><span>' + t('addFood') + '</span></button>';
      icons();
      return;
    }

    const dishRow = (f) => {
      const grams = defPortion(f);
      const kcal = calcFood(f, grams, 'little').kcal;
      const other = state.settings.lang === 'ar' ? (f.en || '') : (f.ar || '');
      const otherTxt = (other && other !== foodName(f)) ? esc(other) + ' \u00b7 ' : '';
      const row = '<button class="dish-option" data-dish="' + f.id + '">' +
        dishThumbHtml(f) +
        '<span class="dish-txt"><span class="dish-option-name">' + esc(foodName(f)) +
          (f.custom ? ' <em class="mine">' + t('customTag') + '</em>' : '') + '</span>' +
        '<span class="dish-option-meta">' + otherTxt +
          '<span dir="ltr">' + fmt(grams) + ' ' + unitWord(f) + '</span></span></span>' +
        '<span class="dish-option-kcal">' + fmt(kcal) + '</span>' +
        '</button>';
      if (!f.custom) return row;
      return '<div class="dish-row">' + row +
        '<button class="dish-del" data-del="' + f.id + '" aria-label="' + esc(t('deleteFood')) + '">' +
        '<i data-lucide="trash-2"></i></button></div>';
    };

    // Typing narrows to a flat result list. Browsing gets the cuisine headers.
    if (query) {
      results.innerHTML = foods.map(dishRow).join('');
    } else {
      const known = CUISINE_ORDER
        .map((c) => [c, foods.filter((f) => f.cuisine === c)])
        .filter((g) => g[1].length);
      const rest = foods.filter((f) => CUISINE_ORDER.indexOf(f.cuisine) < 0);
      let html = known.map(([c, list]) => dishGroupHtml(cuisineLabel(c), list, dishRow)).join('');
      if (rest.length) html += dishGroupHtml(cuisineLabel('basic'), rest, dishRow);
      results.innerHTML = html;
    }
    icons();
  };

  draw('');
  input.addEventListener('input', () => draw(input.value));
  setTimeout(() => input.focus(), 120);

  $('dishAdd').addEventListener('click', () => openFoodForm(null, opts));

  results.addEventListener('click', (ev) => {
    const del = ev.target.closest('[data-del]');
    if (del) { deleteFood(del.dataset.del); draw(input.value); return; }
    const addNew = ev.target.closest('[data-addnew]');
    if (addNew) { openFoodForm(null, opts); return; }
    const btn = ev.target.closest('[data-dish]');
    if (!btn) return;
    const food = getFood(btn.dataset.dish);
    if (!food) return;
    closeSheet();
    chooseFood(food, opts);
  });
}

/* Picking a dish, whether from the photo screen, a correction, or the log. */
function chooseFood(food, opts) {
  opts = opts || {};
  const r = ui.result;

  if (r && (opts.forChange || opts.fromPick || r.image)) {
    // keep the photo, the grams and the oil he already set, swap only the dish
    r.foodId = food.id;
    r.name = foodName(food);
    r.manual = true;
    r.confidence = null;      // his pick, not the model's: no percentage
    r.alternatives = [];      // the other guesses are stale once he chooses
    if (r.estimate) r.oil = 'little';   // the list's values assume a little oil
    r.estimate = false;       // a listed dish, with the list's numbers
    r.estGrams = false;       // and the weight is the one on screen
    if (!r.grams) r.grams = defPortion(food);
    renderResult();
    return;
  }

  openResult({
    foodId: food.id,
    grams: defPortion(food),
    oil: 'little',
    name: foodName(food),
    confidence: 0.8,
    manual: true,
    image: opts.image || null,
    thumb: opts.thumb || null
  });
}

function deleteFood(id) {
  const at = (state.custom || []).findIndex((f) => f.id === id);
  if (at < 0) return;
  state.custom.splice(at, 1);
  save();
  toast(t('foodDeleted'));
}

/* His own food: a name, the calories for one plate, the weight of that plate.
   Stored per 100 g so it behaves exactly like the built-in dishes. */
function openFoodForm(existing, opts) {
  const f = existing || null;
  const per = f ? f.per100 : { kcal: '', p: '', c: '', f: '' };
  const grams = f ? ((f.portions && f.portions.plate) || 100) : 100;
  let ffUnit = f && f.unit === 'ml' ? 'ml' : 'g';

  openSheet(
    '<h2>' + t(f ? 'editFood' : 'addFood') + '</h2>' +
    '<p class="sub">' + t('addFoodSub') + '</p>' +
    '<div class="food-form">' +
      '<label class="ff"><span>' + t('foodNameAr') + '</span>' +
        '<input id="ffAr" type="text" dir="auto" maxlength="60" value="' + esc(f ? (f.ar || '') : '') + '"></label>' +
      '<label class="ff"><span>' + t('foodNameEn') + '</span>' +
        '<input id="ffEn" type="text" dir="auto" maxlength="60" value="' + esc(f ? (f.en || '') : '') + '"></label>' +
      '<div class="ff2">' +
        '<label class="ff"><span>' + t('foodKcal') + '</span>' +
          '<input id="ffKcal" type="number" inputmode="decimal" min="0" step="1" value="' + esc(per.kcal) + '"></label>' +
        '<label class="ff"><span>' + t('foodGrams') + '</span>' +
          '<input id="ffGrams" type="number" inputmode="numeric" min="1" step="1" value="' + esc(grams) + '"></label>' +
      '</div>' +
      '<div class="ff"><span>' + t('foodUnit') + '</span>' +
        '<div class="unit-seg is-form" id="ffUnit">' +
          '<button type="button" data-u="g">' + t('foodUnitG') + '</button>' +
          '<button type="button" data-u="ml">' + t('foodUnitMl') + '</button></div></div>' +
      '<label class="ff"><span>' + t('foodPiece') + '</span>' +
        '<input id="ffPiece" type="number" inputmode="decimal" min="0" step="0.1" value="' + esc(f && f.piece ? f.piece : '') + '"></label>' +
      '<p class="ff-note">' + t('foodMacros') + '</p>' +
      '<div class="ff3">' +
        '<label class="ff"><span>' + t('protein') + '</span>' +
          '<input id="ffP" type="number" inputmode="decimal" min="0" step="0.1" value="' + esc(per.p) + '"></label>' +
        '<label class="ff"><span>' + t('carbs') + '</span>' +
          '<input id="ffC" type="number" inputmode="decimal" min="0" step="0.1" value="' + esc(per.c) + '"></label>' +
        '<label class="ff"><span>' + t('fat') + '</span>' +
          '<input id="ffF" type="number" inputmode="decimal" min="0" step="0.1" value="' + esc(per.f) + '"></label>' +
      '</div>' +
    '</div>' +
    (f ? '<div class="sheet-actions"><button class="btn-ghost" id="ffDelete">' + t('deleteFood') + '</button></div>' : '') +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" id="ffCancel">' + t('cancel') + '</button>' +
      '<button class="btn-primary" id="ffSave">' + t('save') + '</button>' +
    '</div>'
  );

  $('ffCancel').addEventListener('click', closeSheet);
  els('#ffUnit button').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.u === ffUnit);
    b.addEventListener('click', () => {
      ffUnit = b.dataset.u;
      els('#ffUnit button').forEach((x) => x.classList.toggle('is-active', x === b));
    });
  });
  if (f) {
    $('ffDelete').addEventListener('click', () => {
      deleteFood(f.id);
      closeSheet();
      if (ui.result && ui.result.foodId === f.id) { ui.result.foodId = null; renderResult(); }
    });
  }

  $('ffSave').addEventListener('click', () => {
    const ar = $('ffAr').value.trim();
    const en = $('ffEn').value.trim();
    const kcal = Number($('ffKcal').value);
    const g = Number($('ffGrams').value) || 100;
    if (!ar && !en) { toast(t('needName')); return; }
    if (!(kcal > 0)) { toast(t('needKcal')); return; }

    const round = (n) => Math.round(n * 10) / 10;
    const per100 = {
      kcal: round((kcal / g) * 100),
      p: round(((Number($('ffP').value) || 0) / g) * 100),
      c: round(((Number($('ffC').value) || 0) / g) * 100),
      f: round(((Number($('ffF').value) || 0) / g) * 100)
    };

    const pcw = Number($('ffPiece').value) || 0;
    const applyUnit = (x) => {
      if (ffUnit === 'ml') x.unit = 'ml'; else delete x.unit;
      if (pcw > 0) {
        x.piece = pcw; x.counts = pcw < 30 ? [5, 10] : [1, 2];
        x.pieceName = x.pieceName || '\u062d\u0628\u0629';
        x.pieceName2 = x.pieceName2 || '\u062d\u0628\u062a\u064a\u0646';
        x.pieceNameN = x.pieceNameN || '\u062d\u0628\u0627\u062a';
      } else {
        delete x.piece; delete x.counts; delete x.pieceName; delete x.pieceName2; delete x.pieceNameN;
      }
    };

    let food = f;
    if (food) {
      food.ar = ar || en;
      food.en = en || ar;
      food.per100 = per100;
      food.portions = { plate: g };
      applyUnit(food);
    } else {
      food = {
        id: 'c-' + uid(),
        en: en || ar,
        ar: ar || en,
        cuisine: 'custom',
        custom: true,
        per100: per100,
        portions: { plate: g }
      };
      applyUnit(food);
      state.custom.push(food);
    }
    save();
    closeSheet();
    toast(t('foodAdded'));
    if (opts && opts.onSaved) opts.onSaved(food);
    else if (ui.result) chooseFood(food, { fromPick: true });
  });
}

function openDetails() {
  const r = ui.result;
  if (!r) return;
  const food = getFood(r.foodId);
  if (!food) return;

  const oilRow = { none: t('oilNone'), little: t('oilLittle'), lots: t('oilLots') }[r.oil];

  const portions = Object.keys(food.portions || {}).map((k) =>
    '<dt>' + esc(portionLabel(food, k)) + '</dt><dd>' + fmt(food.portions[k]) + ' ' + unitWord(food) + '</dd>'
  ).join('');

  openSheet(
    '<h2>' + t('detailsTitle') + '</h2>' +
    '<p class="sub">' + esc(foodName(food)) + (hasOil(food) ? ' · ' + esc(oilRow) : '') + '</p>' +
    '<div class="detail-grid">' +
      '<dt style="color:var(--muted)">' + t(food.unit === 'ml' ? 'per100ml' : 'per100') + '</dt><dd></dd>' +
      '<dt>' + t('calories') + '</dt><dd>' + fmt(food.per100.kcal) + ' ' + t('kcalUnit') + '</dd>' +
      '<dt>' + t('protein') + '</dt><dd>' + fmt(food.per100.p) + ' ' + t('gramsShort') + '</dd>' +
      '<dt>' + t('carbs') + '</dt><dd>' + fmt(food.per100.c) + ' ' + t('gramsShort') + '</dd>' +
      '<dt>' + t('fat') + '</dt><dd>' + fmt(food.per100.f) + ' ' + t('gramsShort') + '</dd>' +
      '<dt style="color:var(--muted);grid-column:1/-1;margin-top:10px">' + t('portionWeights') + '</dt>' +
      portions +
    '</div>' +
    '<p class="sub" style="margin-top:16px">' +
      (r.estimate ? t('aiEstimateNote') : (hasOil(food) ? t('oilNote', { kcal: Math.round(OIL_KCAL_PER_G * food.oil), u: unitWord(food) }) + ' ' : '') + t('sourceNote')) +
    '</p>' +
    (r.meta ? '<p class="pick-diag" style="margin-top:10px">' + esc(String(r.model || '')) +
      ' · tokens ' + (r.meta.in || 0) + '+' + (r.meta.out || 0) + ' · thoughts ' + (r.meta.thoughts || 0) + '</p>' : '') +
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

  ui.sheetHandler = (ev) => {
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
  };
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

  ui.sheetHandler = (ev) => {
    const btn = ev.target.closest('[data-goal]');
    if (!btn) return;
    state.settings.goal = btn.dataset.goal;
    save();
    closeSheet();
    renderSettings();
  };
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
  $('camDemo').textContent = t(recognitionReady() ? 'camAiHint' : 'demoNote');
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

/* The key screen: paste it, save it, or take it back out. */
function openAiSheet() {
  const on = recognitionReady();
  openSheet(
    '<h2>' + t('aiSheetTitle') + '</h2>' +
    '<p class="sub">' + t('aiSheetSub') + '</p>' +
    '<label class="field-label" for="aiKey">' + t('aiKeyLabel') + '</label>' +
    '<input class="field-input" id="aiKey" type="password" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" placeholder="' + esc(t('aiKeyPh')) + '" value="' + esc(geminiKey()) + '">' +
    '<p class="field-help">' + t('aiKeyHelp') + ' <a class="field-link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a></p>' +
    '<p class="field-help">' + t('aiKeyWarn') + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-primary" id="aiSave">' + t('aiKeySave') + '</button>' +
      (on ? '<button class="btn-ghost" id="aiClear">' + t('aiKeyClear') + '</button>' : '') +
    '</div>' +
    (on ? '' : '<p class="field-help">' + t('aiOffNote') + '</p>')
  );

  const saveKey = () => {
    const v = String($('aiKey').value || '').replace(/\s+/g, '');
    if (v && v.length < 20) { toast(t('aiKeyShort')); return; }
    state.settings.geminiKey = v;
    save();
    closeSheet();
    renderSettings();
    toast(t(v ? 'aiSaved' : 'aiCleared'));
  };

  $('aiSave').addEventListener('click', saveKey);
  $('aiKey').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { ev.preventDefault(); saveKey(); }
  });

  const clear = $('aiClear');
  if (clear) clear.addEventListener('click', () => {
    state.settings.geminiKey = '';
    save();
    closeSheet();
    renderSettings();
    toast(t('aiCleared'));
  });
}

function bindEvents() {
  $('rowAi').addEventListener('click', openAiSheet);
  $('btnProfile').addEventListener('click', () => navigate('profile'));
  $('view-onboarding').addEventListener('click', onObClick);
  $('pickChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-pick]');
    if (b) { const f = getFood(b.dataset.pick); if (f) chooseFood(f, { fromPick: true }); }
  });
  $('btnPickSearch').addEventListener('click', () => openDishPicker({ forChange: true }));
  $('view-onboarding').addEventListener('input', onObInput);
  $('view-profile').addEventListener('click', onPfClick);
  $('btnAdd').addEventListener('click', openAddSheet);
  $('btnDiaryAdd').addEventListener('click', openAddSheet);
  $('btnAddMealHome').addEventListener('click', openAddSheet);
  $('btnSettingsTop').addEventListener('click', () => navigate('settings'));
  $('btnSettingsBack').addEventListener('click', () => navigate('profile'));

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

  const stepGrams = (dir) => {
    const r = ui.result;
    if (!r) return;
    const food = getFood(r.foodId);
    if (!food) return;
    const pc = !!food.piece && r.unitMode === 'pc';
    const step = pc ? food.piece : 10;
    r.grams = clamp(Math.round((r.grams + dir * step) * 10) / 10, pc ? food.piece / 2 : 1, 5000);
    recalc(true);
  };
  $('gMinus').addEventListener('click', () => stepGrams(-1));
  $('gPlus').addEventListener('click', () => stepGrams(1));

  // The big number is a field: tap it and type, 1000 g is four digits, not 70 taps.
  const gf = $('gramsVal');
  gf.addEventListener('focus', () => { try { gf.select(); } catch (e) { /* ignore */ } });
  gf.addEventListener('input', () => {
    const r = ui.result;
    if (!r) return;
    const food = getFood(r.foodId);
    if (!food) return;
    const v = parseNum(gf.value);
    if (!(v > 0)) return;
    const pc = !!food.piece && r.unitMode === 'pc';
    r.grams = clamp(Math.round((pc ? v * food.piece : v) * 10) / 10, 1, 5000);
    recalc();
    els('#portionChips .chip').forEach((b) => b.classList.toggle('is-active', Math.abs(r.grams - Number(b.dataset.grams)) < 0.5));
  });
  gf.addEventListener('blur', () => recalc(true));
  gf.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); gf.blur(); } });

  $('unitSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-unit]');
    if (!btn || !ui.result) return;
    ui.result.unitMode = btn.dataset.unit;
    const food = getFood(ui.result.foodId);
    if (food) renderChips(food);
    recalc(true);
  });

  $('portionChips').addEventListener('click', (ev) => {
    const chip = ev.target.closest('[data-grams]');
    if (!chip || !ui.result) return;
    const g = Number(chip.dataset.grams);
    if (!(g > 0)) return;
    ui.result.grams = g;
    recalc(true);
  });

  $('oilSeg').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-oil]');
    if (!btn || !ui.result) return;
    ui.result.oil = btn.dataset.oil;
    recalc(true);
  });

  // Tapping the dish name in AI mode is the correction: pick another dish and
  // the calories follow. Grams and oil stay where he put them.
  $('dishName').addEventListener('click', () => {
    if (ui.result && ui.result.ai) openDishPicker({ forChange: true });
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
      const keepKey = (state.settings && state.settings.geminiKey) || '';
      state = { settings: Object.assign({}, DEFAULT_SETTINGS, { geminiKey: keepKey }), days: {}, custom: [], ai: [] };
      save();
      applyTheme();
      applyLang();
      toast(t('deleted'));
    });
  });

  $('sheetBackdrop').addEventListener('click', (ev) => {
    if (ev.target === $('sheetBackdrop')) closeSheet();
  });
  $('sheet').addEventListener('click', (ev) => {
    if (typeof ui.sheetHandler === 'function') ui.sheetHandler(ev);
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


/* ------------------------------------------------------------ onboarding --
   Five steps and a result. Every figure comes from computePlan(), so nothing
   here is typed in: change the answers and the plan moves with them.
   ------------------------------------------------------------------------- */

const OBI = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  male: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="5"/><path d="M19 5h-5M19 5v5M19 5l-6.5 6.5"/></svg>',
  female: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>',
  flat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12h16"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
};

const OB_LIMITS = { age: [14, 90], height: [130, 220], weight: [35, 200] };

const ob = {
  step: 1,
  data: { sex: 'male', age: 22, height: 178, weight: 78, goal: 'lose', rate: 0.5, activity: 'moderate', days: 4, scheme: 'splitUL' }
};

const isAr = () => state.settings.lang === 'ar';

function startOnboarding(existing) {
  if (existing) {
    ob.data = Object.assign({}, ob.data, existing);
    ob.data.name = existing.name || state.settings.name || '';
  }
  ob.step = 1;
  showView('onboarding');
  window.scrollTo(0, 0);
}

function obTop(step) {
  const bars = Array.from({ length: 5 }, (_, i) => '<i class="' + (i < step ? 'on' : '') + '"></i>').join('');
  return '<div class="ob-top"><button class="ob-back ob-dir" data-ob="back" aria-label="' + (isAr() ? 'رجوع' : 'Back') + '">' + OBI.back + '</button><div class="ob-progress">' + bars + '</div></div>';
}

function obFoot(label, act) {
  return '<div class="ob-foot"><button class="btn-primary" data-ob="' + act + '">' + label + '</button></div>';
}

function obStepper(field, label, value, unit) {
  return '<div class="stepper"><div>' + (label ? '<div class="lab">' + label + '</div>' : '') + '<div class="val">' + value + '<small>' + unit + '</small></div></div>' +
    '<div class="btns"><button class="rnd" data-ob="dec" data-field="' + field + '">' + OBI.minus + '</button>' +
    '<button class="rnd" data-ob="inc" data-field="' + field + '">' + OBI.plus + '</button></div></div>';
}

function obChoice(on, act, value, icon, title, sub) {
  return '<button class="choice ' + (on ? 'on' : '') + '" data-ob="' + act + '" data-value="' + value + '"' +
    ' style="display:flex;align-items:center;gap:14px;padding:16px;text-align:start">' +
    '<span class="ico" style="margin:0">' + icon + '</span><span><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span></button>';
}

function daysLabel(n) {
  if (isAr()) return n + ' أيام';
  return n + (Number(n) === 1 ? ' day' : ' days');
}

function obDays(plan) {
  return plan.splitDays.map((d, i) =>
    '<div class="day"><span class="d">' + t('pfDay') + ' ' + (i + 1) + '</span><span class="f">' + t('day' + d.charAt(0).toUpperCase() + d.slice(1)) + '</span></div>'
  ).join('');
}

function obMeaning(plan) {
  const rate = Number(ob.data.rate);
  const rateTxt = rate === 0.5 && isAr() ? 'نص كيلو' : rate + ' ' + t('unitKg');
  if (ob.data.goal === 'lose') {
    return isAr()
      ? 'يعني بتنزل حوالي <b>' + rateTxt + ' في الأسبوع</b>، من غير ما تحس بالجوع.'
      : 'That is about <b>' + rateTxt + ' down a week</b>, without going hungry.';
  }
  if (ob.data.goal === 'gain') {
    return isAr()
      ? 'يعني بتزيد حوالي <b>' + rateTxt + ' في الأسبوع</b>، معظمه عضل لو بتتمرن.'
      : 'That is about <b>' + rateTxt + ' up a week</b>, most of it muscle if you train.';
  }
  return isAr() ? 'ده اللي بيخليك ثابت في نفس وزنك.' : 'That keeps you where you are.';
}

function renderOnboarding() {
  const node = $('view-onboarding');
  if (!node) return;
  const d = ob.data;
  const step = ob.step;
  const plan = computePlan(d);
  const unitH = t('unitCm');
  const unitW = t('unitKg');
  let html = '';

  if (step === 1) {
    html = obTop(1) + '<div class="ob-body">' +
      '<div class="ob-step">' + t('obStep') + ' 1 ' + t('obOf') + ' 5</div>' +
      '<h1 class="ob-title">' + t('obS1t') + '</h1>' +
      '<p class="ob-sub">' + t('obS1s') + '</p>' +
      '<div class="ob-field">' +
        '<div class="lab">' + t('obName') + '<i>' + t('obOptional') + '</i></div>' +
        '<input type="text" data-ob="name" dir="auto" autocomplete="given-name" maxlength="60" ' +
          'placeholder="' + t('obNamePh') + '" value="' + esc(d.name || '') + '">' +
      '</div>' +
      '<div class="grid2">' +
        '<button class="choice ' + (d.sex === 'male' ? 'on' : '') + '" data-ob="sex" data-value="male"><span class="ico">' + OBI.male + '</span><b>' + t('obMale') + '</b></button>' +
        '<button class="choice ' + (d.sex === 'female' ? 'on' : '') + '" data-ob="sex" data-value="female"><span class="ico">' + OBI.female + '</span><b>' + t('obFemale') + '</b></button>' +
      '</div>' +
      '<div class="sec">' + t('obAge') + '</div>' +
      obStepper('age', '', d.age, t('obYears')) +
      '</div>' + obFoot(t('obNext'), 'next');
  } else if (step === 2) {
    html = obTop(2) + '<div class="ob-body">' +
      '<div class="ob-step">' + t('obStep') + ' 2 ' + t('obOf') + ' 5</div>' +
      '<h1 class="ob-title">' + t('obS2t') + '</h1>' +
      '<p class="ob-sub">' + t('obS2s') + '</p>' +
      obStepper('height', t('obHeight'), d.height, unitH) +
      obStepper('weight', t('obWeight'), d.weight, unitW) +
      '</div>' + obFoot(t('obNext'), 'next');
  } else if (step === 3) {
    const rates = d.goal === 'gain' ? [0.25, 0.5] : [0.25, 0.5, 0.75];
    html = obTop(3) + '<div class="ob-body">' +
      '<div class="ob-step">' + t('obStep') + ' 3 ' + t('obOf') + ' 5</div>' +
      '<h1 class="ob-title">' + t('obS3t') + '</h1>' +
      '<p class="ob-sub">' + t('obS3s') + '</p>' +
      '<div class="grid2" style="grid-template-columns:1fr">' +
        obChoice(d.goal === 'lose', 'goal', 'lose', OBI.down, t('obLose'), t('obLoseS')) +
        obChoice(d.goal === 'maintain', 'goal', 'maintain', OBI.flat, t('obKeep'), t('obKeepS')) +
        obChoice(d.goal === 'gain', 'goal', 'gain', OBI.up, t('obGain'), t('obGainS')) +
      '</div>' +
      (d.goal === 'maintain' ? '' :
        '<div class="sec">' + t('obRate') + ' <span style="text-transform:none;letter-spacing:0;font-weight:500">· ' + t('obRateS') + '</span></div>' +
        '<div class="chips">' + rates.map((r) =>
          '<button class="chip ' + (Number(d.rate) === r ? 'on' : '') + '" data-ob="rate" data-value="' + r + '"><bdi>' + r + '</bdi> ' + unitW + '</button>'
        ).join('') + '</div>') +
      '</div>' + obFoot(t('obNext'), 'next');
  } else if (step === 4) {
    const acts = [['sedentary', 'obA1', 'obA1s'], ['light', 'obA2', 'obA2s'], ['moderate', 'obA3', 'obA3s'], ['active', 'obA4', 'obA4s'], ['very', 'obA5', 'obA5s']];
    html = obTop(4) + '<div class="ob-body">' +
      '<div class="ob-step">' + t('obStep') + ' 4 ' + t('obOf') + ' 5</div>' +
      '<h1 class="ob-title">' + t('obS4t') + '</h1>' +
      '<p class="ob-sub">' + t('obS4s') + '</p>' +
      '<div class="rowlist">' + acts.map(([k, a, b]) =>
        '<button class="r ' + (d.activity === k ? 'on' : '') + '" data-ob="activity" data-value="' + k + '"><span class="t">' + t(a) + '<span class="s">' + t(b) + '</span></span><span class="dot">' + (d.activity === k ? OBI.check : '') + '</span></button>'
      ).join('') + '</div>' +
      '<div class="sec">' + t('obDays') + ' <span style="text-transform:none;letter-spacing:0;font-weight:500">· ' + t('obDaysS') + '</span></div>' +
      '<div class="chips">' + [2, 3, 4, 5, 6].map((n) =>
        '<button class="chip ' + (Number(d.days) === n ? 'on' : '') + '" data-ob="days" data-value="' + n + '"><bdi>' + n + '</bdi></button>'
      ).join('') + '</div>' +
      '</div>' + obFoot(t('obNext'), 'next');
  } else if (step === 5) {
    const opts = ['splitUL', 'splitAP', 'splitTL'];
    html = obTop(5) + '<div class="ob-body">' +
      '<div class="ob-step">' + t('obStep') + ' 5 ' + t('obOf') + ' 5</div>' +
      '<h1 class="ob-title">' + t('obS5t') + '</h1>' +
      '<p class="ob-sub">' + t('obS5s') + '</p>' +
      (Number(d.days) === 4 ?
        '<div class="sec">' + t('obScheme') + ' <span style="text-transform:none;letter-spacing:0;font-weight:500">· ' + t('obSchemeNote') + '</span></div>' +
        '<div class="chips">' + opts.map((k) =>
          '<button class="chip ' + (d.scheme === k ? 'on' : '') + '" data-ob="scheme" data-value="' + k + '">' + t(k) + '</button>'
        ).join('') + '</div>'
        : '<div class="sec">' + t('pfSplit') + ' · ' + daysLabel(d.days) + '</div>') +
      '<div class="rowlist" style="padding:4px 16px;margin-top:10px">' + obDays(plan) + '</div>' +
      '</div>' + obFoot(t('obNext'), 'next');
  } else {
    // the result: no step counter, because this is not a step
    html = '<div class="ob-top"><button class="ob-back ob-dir" data-ob="back" aria-label="' + (isAr() ? 'رجوع' : 'Back') + '">' + OBI.back + '</button></div>' +
      '<div class="ob-body" style="padding-top:8px">' +
      '<h1 class="ob-title">' + t('obRT') + '</h1>' +
      '<p class="ob-sub">' + t('obRS') + '</p>' +
      '<div class="plan-big"><div class="n">' + fmt(plan.kcal) + '<small>' + t('obKcal') + '</small></div><div class="k">' + t('obKcalSub') + '</div></div>' +
      '<div class="macros3">' +
        '<div class="m p"><div class="mv">' + plan.protein + ' ' + t('gramsShort') + '</div><div class="ml">' + t('protein') + '</div></div>' +
        '<div class="m c"><div class="mv">' + plan.carbs + ' ' + t('gramsShort') + '</div><div class="ml">' + t('carbs') + '</div></div>' +
        '<div class="m f"><div class="mv">' + plan.fat + ' ' + t('gramsShort') + '</div><div class="ml">' + t('fat') + '</div></div>' +
      '</div>' +
      '<p class="plain">' + obMeaning(plan) + '</p>' +
      '<div class="sec">' + t('pfSplit') + ' · ' + daysLabel(plan.days) + '</div>' +
      '<div class="rowlist" style="padding:4px 16px">' + obDays(plan) + '</div>' +
      '</div>' + obFoot(t('obStart'), 'start');
  }

  node.innerHTML = html;
  window.scrollTo(0, 0);
}

function onObClick(ev) {
  const btn = ev.target.closest('[data-ob]');
  if (!btn) return;
  const act = btn.dataset.ob;
  const d = ob.data;

  if (act === 'back') {
    if (ob.step > 1) { ob.step -= 1; renderOnboarding(); }
    else if (state.settings.body) { showView('profile'); }
    return;
  }
  if (act === 'next') {
    if (ob.step < 6) { ob.step += 1; renderOnboarding(); }
    return;
  }
  if (act === 'start') {
    const plan = applyPlan(Object.assign({}, d));
    showView('home');
    toast(isAr()
      ? 'خطتك جاهزة: ' + fmt(plan.kcal) + ' سعرة في اليوم'
      : 'Your plan is ready: ' + fmt(plan.kcal) + ' kcal a day');
    return;
  }
  if (act === 'dec' || act === 'inc') {
    const f = btn.dataset.field;
    const lim = OB_LIMITS[f];
    const delta = act === 'inc' ? 1 : -1;
    d[f] = Math.min(lim[1], Math.max(lim[0], Number(d[f]) + delta));
    renderOnboarding();
    return;
  }
  if (act === 'sex') { d.sex = btn.dataset.value; renderOnboarding(); return; }
  if (act === 'goal') {
    d.goal = btn.dataset.value;
    if (d.goal === 'maintain') d.rate = 0;
    else if (d.goal === 'gain' && Number(d.rate) > 0.5) d.rate = 0.5;
    else if (d.goal === 'lose' && !Number(d.rate)) d.rate = 0.5;
    renderOnboarding();
    return;
  }
  if (act === 'rate') { d.rate = Number(btn.dataset.value); renderOnboarding(); return; }
  if (act === 'activity') { d.activity = btn.dataset.value; renderOnboarding(); return; }
  if (act === 'days') {
    d.days = Number(btn.dataset.value);
    if (d.days !== 4) d.scheme = null;
    else if (!d.scheme) d.scheme = 'splitUL';
    renderOnboarding();
    return;
  }
  if (act === 'scheme') { d.scheme = btn.dataset.value; renderOnboarding(); return; }
}

function onObInput(ev) {
  const inp = ev.target.closest('[data-ob="name"]');
  if (inp) ob.data.name = inp.value;
}

/* --------------------------------------------------------------- profile -- */

const GOAL_KEY = { lose: 'obLose', maintain: 'obKeep', gain: 'obGain', build: 'obGain' };

function renderProfile() {
  const node = $('view-profile');
  if (!node) return;
  const s = state.settings;
  const b = s.body;

  const head = '<div class="pf-head"><h1>' + t('navProfile') + '</h1>' +
    '<div class="pf-actions">' +
      '<button class="pf-edit" data-pf="edit">' + t('pfEdit') + '</button>' +
      '<button class="ob-back" data-pf="gear" aria-label="' + t('settingsTitle') + '">' + OBI.gear + '</button>' +
    '</div></div>';

  if (!b) {
    node.innerHTML = head +
      '<div class="card" style="margin-top:18px"><div class="ch"><span>' + t('pfMyPlan') + '</span></div>' +
      '<p class="ob-sub" style="margin:10px 0 16px">' + t('obRS') + '</p>' +
      '<button class="btn-primary" data-pf="edit">' + t('obStart') + '</button></div>';
    window.scrollTo(0, 0);
    return;
  }

  const plan = computePlan(b);
  const goalKey = GOAL_KEY[b.goal] || 'obGain';
  const meta = b.age + ' ' + t('obYears') + ' · ' + t(goalKey);

  node.innerHTML = head +
    '<div class="pf-id"><div class="pf-av">' + OBI.user + '</div><div>' +
      '<div class="nm" dir="auto">' + esc(s.name || (isAr() ? 'انت' : 'You')) + '</div>' +
      '<div class="mt">' + meta + '</div>' +
    '</div></div>' +
    '<div class="stat3">' +
      '<div class="s"><div class="v">' + b.weight + ' <span style="font-size:12px;color:var(--muted-2)">' + t('unitKg') + '</span></div><div class="l">' + t('obWeight') + '</div></div>' +
      '<div class="s"><div class="v">' + b.height + ' <span style="font-size:12px;color:var(--muted-2)">' + t('unitCm') + '</span></div><div class="l">' + t('obHeight') + '</div></div>' +
      '<div class="s"><div class="v">' + b.age + '</div><div class="l">' + t('obAge') + '</div></div>' +
    '</div>' +
    '<div class="card"><div class="ch"><span>' + t('pfGoal') + '</span><span class="goal-pill">' +
      (b.goal === 'lose' ? OBI.down : b.goal === 'gain' ? OBI.up : OBI.flat) + t(goalKey) + '</span></div></div>' +
    '<div class="card"><div class="ch"><span>' + t('pfMyPlan') + '</span><b>' + fmt(plan.kcal) + ' ' + t('obKcal') + '</b></div>' +
      '<div class="macros3">' +
        '<div class="m p"><div class="mv">' + plan.protein + ' ' + t('gramsShort') + '</div><div class="ml">' + t('protein') + '</div></div>' +
        '<div class="m c"><div class="mv">' + plan.carbs + ' ' + t('gramsShort') + '</div><div class="ml">' + t('carbs') + '</div></div>' +
        '<div class="m f"><div class="mv">' + plan.fat + ' ' + t('gramsShort') + '</div><div class="ml">' + t('fat') + '</div></div>' +
      '</div></div>' +
    '<div class="card"><div class="ch"><span>' + t('pfSplit') + '</span><b>' + daysLabel(plan.days) + '</b></div>' +
      '<div class="rowlist" style="padding:4px 16px;margin-top:8px;background:none;border:0">' + obDays(plan) + '</div></div>' +
    '';
  window.scrollTo(0, 0);
}

function onPfClick(ev) {
  const btn = ev.target.closest('[data-pf]');
  if (!btn) return;
  if (btn.dataset.pf === 'gear') { navigate('settings'); return; }
  if (btn.dataset.pf === 'edit') { startOnboarding(state.settings.body); }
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
  const needsOnboarding = !state.settings.body && !params.get('seed') && !VIEWS.includes(hash);
  showView(needsOnboarding ? 'onboarding' : (VIEWS.includes(hash) ? hash : 'home'));
  icons();

  if (params.get('seed') === 'demo') {
    toast(state.settings.lang === 'ar' ? 'اتحمّلت بيانات تجريبية — امسحها من الإعدادات' : 'Demo data loaded — clear it in Settings');
  }
}

init();

/* --------------------------------------------------------------------------
   Credits. Every dish photo in images.js, with its licence. The CC BY and
   CC BY-SA ones have to stay visible: this page is what makes them legal.
   -------------------------------------------------------------------------- */
function creditsCountValue() {
  if (typeof DISH_IMAGES === 'undefined' || !DISH_IMAGES) return 0;
  return allFoods().filter((f) => DISH_IMAGES[f.id]).length;
}

function updateCreditsCount() {
  const n = $('creditsCount');
  if (n) n.textContent = String(creditsCountValue());
}

function renderCredits() {
  const box = $('creditsList');
  if (!box) return;
  const rows = allFoods()
    .filter((f) => DISH_IMAGES[f.id])
    .map((f) => {
      const im = DISH_IMAGES[f.id];
      const lic = im.credit ? im.credit.replace(/^صورة:\s*/, '') : 'CC0 / public domain';
      return '<a class="credit-row" href="' + esc(im.creditUrl || '#') + '" target="_blank" rel="noopener">' +
        '<span class="credit-name">' + esc(foodName(f)) + '</span>' +
        '<span class="credit-lic">' + esc(lic) + '</span>' +
        '</a>';
    }).join('');
  box.innerHTML = rows || '<p class="sub">' + (state.settings.lang === 'ar' ? 'لسه مفيش صور.' : 'No photos yet.') + '</p>';
  updateCreditsCount();
}

(function bindCredits() {
  updateCreditsCount();
  const row = $('rowCredits');
  if (row) row.addEventListener('click', () => { renderCredits(); navigate('credits'); });
  const back = $('btnCreditsBack');
  if (back) back.addEventListener('click', () => navigate('settings'));
})();
