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
    portions: { loaf: 90, half: 45 },
    halfName: 'نص رغيف',
  },
  {
    id: 'fino', en: 'Fino bread', ar: 'عيش فينو', cuisine: 'egypt',
    per100: { kcal: 285, p: 9, c: 54, f: 2.5 },
    portions: { loaf: 60, half: 30 },
    halfName: 'نص رغيف',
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
    piece: 100, counts: [1, 2], pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'salad', en: 'Baladi salad', ar: 'سلطة بلدي', cuisine: 'egypt',
    per100: { kcal: 69, p: 1.2, c: 6, f: 4.5 },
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
    piece: 200, counts: [1, 2], pieceName: 'سمكة', pieceName2: 'سمكتين', pieceNameN: 'سمكات',
    photo: true
  },
  {
    id: 'fish-grill', en: 'Grilled fish', ar: 'سمك مشوي', cuisine: 'egypt',
    per100: { kcal: 130, p: 22, c: 0, f: 4.5 },
    piece: 200, counts: [1, 2], pieceName: 'سمكة', pieceName2: 'سمكتين', pieceNameN: 'سمكات'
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
    portions: { plate: 300, half: 150, piece: 70 },
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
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
    piece: 250, counts: [1, 2], pieceName: 'حمامة', pieceName2: 'حمامتين', pieceNameN: 'حمام'
  },
  {
    id: 'mombar', en: 'Mombar (stuffed sausage casing)', ar: 'ممبار', cuisine: 'egypt',
    per100: { kcal: 235, p: 8, c: 21, f: 13 },
    portions: { plate: 200, piece: 60, half: 100 }
  },
  {
    id: 'kaware', en: 'Kaware (trotters stew)', ar: 'كوارع', cuisine: 'egypt',
    per100: { kcal: 185, p: 18, c: 1, f: 12 },
    piece: 150, counts: [1, 2], pieceName: 'قطعة', pieceName2: 'قطعتين', pieceNameN: 'قطع'
  },
  {
    id: 'fesikh', en: 'Fesikh (salted mullet)', ar: 'فسيخ', cuisine: 'egypt',
    per100: { kcal: 250, p: 24, c: 1, f: 17 },
    piece: 50, counts: [1, 2], pieceName: 'قطعة', pieceName2: 'قطعتين', pieceNameN: 'قطع'
  },
  {
    id: 'ringa', en: 'Smoked herring (ringa)', ar: 'رنجة', cuisine: 'egypt',
    per100: { kcal: 235, p: 22, c: 0.5, f: 15 },
    piece: 50, counts: [1, 2], pieceName: 'قطعة', pieceName2: 'قطعتين', pieceNameN: 'قطع'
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
    piece: 200, counts: [1, 2], pieceName: 'بطاطاية', pieceName2: 'بطاطايتين', pieceNameN: 'بطاطايات'
  },
  {
    id: 'batata-sweet-roast', en: 'Roast sweet potato', ar: 'بطاطا حلوة مشوية', cuisine: 'egypt',
    per100: { kcal: 90, p: 2, c: 21, f: 0.2 },
    piece: 200, counts: [1, 2], pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    photo: true
  },
  {
    id: 'batata-sweet-boil', en: 'Boiled sweet potato', ar: 'بطاطا حلوة مسلوقة', cuisine: 'egypt',
    per100: { kcal: 76, p: 1.4, c: 18, f: 0.1 },
    piece: 180, counts: [1, 2], pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
  },
  {
    id: 'batata-sweet-fry', en: 'Fried sweet potato', ar: 'بطاطا حلوة مقلية', cuisine: 'egypt',
    per100: { kcal: 245, p: 2.5, c: 32, f: 11 },
    portions: { plate: 150, half: 75 }
  },
  {
    id: 'batatas-boil', en: 'Boiled potatoes', ar: 'بطاطس مسلوقة', cuisine: 'egypt',
    per100: { kcal: 87, p: 2, c: 20, f: 0.1 },
    piece: 150, counts: [1, 2], pieceName: 'بطاطاية', pieceName2: 'بطاطايتين', pieceNameN: 'بطاطايات'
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
    piece: 250, counts: [1, 2], pieceName: 'سمكة', pieceName2: 'سمكتين', pieceNameN: 'سمكات'
  },
  {
    id: 'tilapia', en: 'Grilled tilapia', ar: 'سمك بلطي مشوي', cuisine: 'egypt',
    per100: { kcal: 128, p: 26, c: 0, f: 2.7 },
    piece: 250, counts: [1, 2], pieceName: 'سمكة', pieceName2: 'سمكتين', pieceNameN: 'سمكات'
  },
  {
    id: 'sardine', en: 'Sardines', ar: 'سردين', cuisine: 'egypt',
    per100: { kcal: 210, p: 20, c: 0.5, f: 14 },
    piece: 25, counts: [5, 10], pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات'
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
    id: 'shakshuka', en: 'Shakshuka', ar: 'شكشوكة', cuisine: 'egypt',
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
    portions: { half: 125 },
    halfName: 'نص حبة',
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
    portions: { half: 68 },
    halfName: 'نص حبة',
  },
  {
    id: "ful-sandwich", en: "Ful sandwich", ar: "ساندوتش فول", cuisine: "egypt",
    per100: { kcal: 198, p: 7.5, c: 34.0, f: 3.5 },
    piece: 180,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "tamia-sandwich", en: "Ta'meya sandwich", ar: "ساندوتش طعمية", cuisine: "egypt",
    per100: { kcal: 280, p: 7.8, c: 36.3, f: 11.6 },
    piece: 150,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "liver-sandwich", en: "Liver sandwich", ar: "ساندوتش كبدة", cuisine: "egypt",
    per100: { kcal: 250, p: 13.6, c: 26.9, f: 9.5 },
    piece: 160,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "sausage-sandwich", en: "Sausage sandwich", ar: "ساندوتش سجق", cuisine: "egypt",
    per100: { kcal: 270, p: 12.1, c: 23.9, f: 13.8 },
    piece: 170,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "shawarma-sandwich", en: "Shawarma sandwich", ar: "ساندوتش شاورما", cuisine: "egypt",
    per100: { kcal: 248, p: 14.3, c: 24.4, f: 10.2 },
    piece: 220,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "burger", en: "Burger", ar: "برجر", cuisine: "egypt",
    per100: { kcal: 229, p: 15.4, c: 19.4, f: 9.7 },
    piece: 200,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "pizza-slice", en: "Pizza slice", ar: "بيتزا (شريحة)", cuisine: "egypt",
    per100: { kcal: 343, p: 12.3, c: 39.3, f: 14.8 },
    portions: { slice: 110, plate: 330 },
    photo: true
  },
  {
    id: "fried-chicken", en: "Broasted chicken", ar: "بروستد", cuisine: "egypt",
    per100: { kcal: 274, p: 20.6, c: 7.6, f: 17.4 },
    piece: 120,
    counts: [2,3,4],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "fried-chicken-thigh", en: "Fried chicken thigh", ar: "ورك فراخ مقلي", cuisine: "egypt",
    per100: { kcal: 220, p: 17.5, c: 6, f: 14 },
    piece: 115,
    counts: [1,2,3],
    pieceName: "وركة", pieceName2: "وركتين", pieceNameN: "ورك",
    photo: true
  },
  {
    id: "fried-chicken-wing", en: "Fried chicken wing", ar: "جناح فراخ مقلي", cuisine: "egypt",
    per100: { kcal: 237, p: 19, c: 6.5, f: 15 },
    piece: 75,
    counts: [1,2,3],
    pieceName: "جناح", pieceName2: "جناحين", pieceNameN: "أجنحة",
    photo: true
  },
  {
    id: "fried-chicken-drumstick", en: "Fried chicken drumstick", ar: "دبوس فراخ مقلي", cuisine: "egypt",
    per100: { kcal: 211, p: 18.4, c: 6, f: 12.6 },
    piece: 85,
    counts: [1,2,3],
    pieceName: "دبوسة", pieceName2: "دباستين", pieceNameN: "دبابيس",
    photo: true
  },
  {
    id: "nuggets", en: "Chicken nuggets", ar: "ناجتس", cuisine: "egypt",
    per100: { kcal: 318, p: 22.4, c: 12.7, f: 19.2 },
    piece: 18,
    counts: [4,6,9],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "hotdog", en: "Hot dog", ar: "هوت دوج", cuisine: "egypt",
    per100: { kcal: 242, p: 14.1, c: 27.5, f: 8.1 },
    piece: 100,
    counts: [1,2],
    pieceName: "ساندوتش", pieceName2: "ساندوتشين", pieceNameN: "ساندوتشات",
    photo: true
  },
  {
    id: "pasta-mince", en: "Pasta with minced meat", ar: "مكرونة باللحمة المفرومة", cuisine: "egypt",
    per100: { kcal: 179, p: 9.5, c: 20.9, f: 6.0 },
    portions: { plate: 300, half: 150 },
    photo: true
  },
  {
    id: "potato-meat", en: "Potato with minced meat", ar: "بطاطس باللحمة", cuisine: "egypt",
    per100: { kcal: 162, p: 7.5, c: 12.1, f: 9.3 },
    portions: { plate: 300, half: 150 }
  },
  {
    id: "potato-chicken", en: "Roast chicken with potatoes", ar: "فراخ بالبطاطس", cuisine: "egypt",
    per100: { kcal: 190, p: 13.1, c: 8.6, f: 11.3 },
    portions: { plate: 350, half: 175 },
    photo: true
  },
  {
    id: "chicken-liver", en: "Chicken liver", ar: "كبدة فراخ", cuisine: "egypt",
    per100: { kcal: 228, p: 20.2, c: 1.1, f: 15.4 },
    portions: { plate: 200, half: 100 },
    photo: true
  },
  {
    id: "gizzards", en: "Chicken gizzards", ar: "قوانص", cuisine: "egypt",
    per100: { kcal: 165, p: 26, c: 0, f: 6 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: "chicken-soup", en: "Chicken soup", ar: "شوربة فراخ", cuisine: "egypt",
    per100: { kcal: 84, p: 5.5, c: 5.7, f: 4.3 },
    portions: { bowl: 300, cup: 240 },
    photo: true
  },
  {
    id: "veg-soup", en: "Vegetable soup", ar: "شوربة خضار", cuisine: "egypt",
    per100: { kcal: 50, p: 0.5, c: 4.8, f: 3.4 },
    portions: { bowl: 300, cup: 240 },
    photo: true
  },
  {
    id: "stuffed-zucchini", en: "Stuffed zucchini (kousa)", ar: "كوسة محشي", cuisine: "egypt",
    per100: { kcal: 80, p: 4.3, c: 10.7, f: 2.1 },
    portions: { plate: 300, half: 150, piece: 70 },
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    photo: true
  },
  {
    id: "spinach-stew", en: "Spinach stew", ar: "سبانخ", cuisine: "egypt",
    per100: { kcal: 105, p: 4.1, c: 3.4, f: 8.9 },
    portions: { plate: 250, half: 125, spoon: 40 },
    photo: true
  },
  {
    id: "peas-carrots", en: "Peas with carrots", ar: "بازلا بالجزر", cuisine: "egypt",
    per100: { kcal: 131, p: 3.2, c: 11.9, f: 8.2 },
    portions: { plate: 250, half: 125, spoon: 40 },
    photo: true
  },
  {
    id: "green-beans", en: "Green bean stew", ar: "فاصوليا خضراء", cuisine: "egypt",
    per100: { kcal: 100, p: 1.5, c: 6.6, f: 8.2 },
    portions: { plate: 250, half: 125, spoon: 40 },
    photo: true
  },
  {
    id: "white-rice", en: "White rice", ar: "رز أبيض", cuisine: "egypt",
    per100: { kcal: 130, p: 2.7, c: 28.2, f: 0.3 },
    portions: { plate: 250, half: 125, spoon: 30 },
    photo: true
  },
  {
    id: "steak", en: "Steak", ar: "ستيك", cuisine: "egypt",
    per100: { kcal: 286, p: 27.7, c: 0.0, f: 18.8 },
    piece: 200, counts: [1, 2], pieceName: 'ستيكة', pieceName2: 'ستيكتين', pieceNameN: 'ستيكات',
    photo: true
  },
  {
    id: "shrimp", en: "Shrimp", ar: "جمبري", cuisine: "egypt",
    per100: { kcal: 156, p: 21.6, c: 0.4, f: 7.8 },
    portions: { plate: 200, half: 100 },
    piece: 12,
    counts: [6,10],
    pieceName: "حبة", pieceName2: "حبتين", pieceNameN: "حبات",
    photo: true
  },
  {
    id: "squid", en: "Fried calamari", ar: "كاليماري", cuisine: "egypt",
    per100: { kcal: 175, p: 17.9, c: 7.8, f: 7.5 },
    portions: { plate: 200, half: 100 },
    photo: true
  },
  {
    id: "arugula", en: "Arugula salad", ar: "جرجير", cuisine: "egypt",
    per100: { kcal: 94, p: 2.3, c: 3.5, f: 8.6 },
    portions: { plate: 100, half: 50 }
  },
  {
    id: "tea", en: "Sweetened tea", ar: "شاي مسكّر", cuisine: "egypt",
    per100: { kcal: 10, p: 0.0, c: 2.5, f: 0.0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "turkish-coffee", en: "Sweetened Turkish coffee", ar: "قهوة تركي مسكّرة", cuisine: "egypt",
    per100: { kcal: 39, p: 0.0, c: 10.0, f: 0.0 },
    unit: 'ml',
    portions: { cup: 60, halfCup: 30 },
    photo: true
  },
  {
    id: "nescafe", en: "Nescafe with milk", ar: "نسكافيه باللبن", cuisine: "egypt",
    per100: { kcal: 74, p: 2.8, c: 9.3, f: 2.9 },
    unit: 'ml',
    portions: { cup: 200, halfCup: 100 },
    photo: true
  },
  {
    id: "cola", en: "Cola", ar: "كولا", cuisine: "egypt",
    per100: { kcal: 39, p: 0, c: 10.6, f: 0 },
    unit: 'ml',
    piece: 330, counts: [1, 2], pieceName: 'علبة', pieceName2: 'علبتين', pieceNameN: 'علب',
    photo: true
  },
  {
    id: "mango-juice", en: "Mango juice", ar: "عصير مانجا", cuisine: "egypt",
    per100: { kcal: 55, p: 0.2, c: 13.5, f: 0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "orange-juice", en: "Orange juice", ar: "عصير برتقال", cuisine: "egypt",
    per100: { kcal: 45, p: 0.7, c: 10.4, f: 0.2 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "guava-juice", en: "Guava juice", ar: "عصير جوافة", cuisine: "egypt",
    per100: { kcal: 51, p: 1.2, c: 11.6, f: 0.4 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "lemon-juice", en: "Lemonade", ar: "عصير ليمون", cuisine: "egypt",
    per100: { kcal: 28, p: 0.1, c: 7.4, f: 0.0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "sobeya", en: "Sobeya", ar: "سوبيا", cuisine: "egypt",
    per100: { kcal: 75, p: 1.2, c: 12.5, f: 2.2 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "carob", en: "Carob drink", ar: "خروب", cuisine: "egypt",
    per100: { kcal: 45, p: 0.4, c: 10.5, f: 0.1 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: "licorice", en: "Licorice drink", ar: "عرقسوس", cuisine: "egypt",
    per100: { kcal: 42, p: 0.1, c: 10.5, f: 0 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 }
  },
  {
    id: "rayeb", en: "Rayeb (buttermilk)", ar: "لبن رايب", cuisine: "egypt",
    per100: { kcal: 61, p: 3.4, c: 4.7, f: 3.2 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "qatayef", en: "Qatayef", ar: "قطايف", cuisine: "egypt",
    per100: { kcal: 384, p: 6.3, c: 54.3, f: 15.8 },
    piece: 40,
    counts: [1,2,3],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "zalabia", en: "Zalabia", ar: "زلابية", cuisine: "egypt",
    per100: { kcal: 475, p: 5.0, c: 68.6, f: 20.5 },
    piece: 25,
    counts: [2,4,6],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "loqmet-elqadi", en: "Loqmet el qadi", ar: "لقمة القاضي", cuisine: "egypt",
    per100: { kcal: 476, p: 4.8, c: 68.9, f: 20.5 },
    piece: 15,
    counts: [3,5,8],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "kahk", en: "Kahk", ar: "كحك", cuisine: "egypt",
    per100: { kcal: 534, p: 5.6, c: 57.1, f: 31.6 },
    piece: 35,
    counts: [1,2],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "termes", en: "Lupini beans", ar: "ترمس", cuisine: "egypt",
    per100: { kcal: 119, p: 15.6, c: 9.9, f: 2.9 },
    portions: { cup: 100, spoon: 30 },
    photo: true
  },
  {
    id: "hummus-sham", en: "Boiled chickpeas (hummus sham)", ar: "حمص الشام", cuisine: "egypt",
    per100: { kcal: 115, p: 6.2, c: 19.2, f: 1.8 },
    portions: { cup: 200, halfCup: 100 }
  },
  {
    id: "belleela", en: "Belleela", ar: "بليلة", cuisine: "egypt",
    per100: { kcal: 120, p: 4, c: 22, f: 2.5 },
    portions: { bowl: 300, cup: 240 }
  },
  {
    id: "butter", en: "Butter", ar: "زبدة", cuisine: "basic",
    per100: { kcal: 717, p: 0.9, c: 0.1, f: 81 },
    portions: { spoon: 14 }
  },
  {
    id: "cottage", en: "Cottage cheese", ar: "جبنة قريش", cuisine: "basic",
    per100: { kcal: 72, p: 12.4, c: 2.7, f: 1.0 },
    portions: { spoon: 30, plate: 100 },
    photo: true
  },
  {
    id: "tuna", en: "Canned tuna", ar: "تونة", cuisine: "basic",
    per100: { kcal: 116, p: 25.5, c: 0.0, f: 0.8 },
    portions: { spoon: 30 },
    piece: 80,
    counts: [1,2],
    pieceName: "علبة", pieceName2: "علبتين", pieceNameN: "علب",
    photo: true
  },
  {
    id: "oats", en: "Rolled oats", ar: "شوفان", cuisine: "basic",
    per100: { kcal: 379, p: 13.2, c: 67.7, f: 6.5 },
    portions: { cup: 80, spoon: 10 },
    photo: true
  },
  {
    id: "peanut-butter", en: "Peanut butter", ar: "زبدة فول سوداني", cuisine: "basic",
    per100: { kcal: 598, p: 22.2, c: 22.3, f: 51.4 },
    portions: { spoon: 16 },
    photo: true
  },
  {
    id: "mixed-nuts", en: "Mixed nuts", ar: "مكسرات مشكلة", cuisine: "basic",
    per100: { kcal: 580, p: 18.6, c: 23.9, f: 50.0 },
    piece: 30,
    counts: [1,2],
    pieceName: "حفنة", pieceName2: "حفنتين", pieceNameN: "حفنات",
    photo: true
  },
  {
    id: "peanuts", en: "Salted peanuts", ar: "فول سوداني", cuisine: "basic",
    per100: { kcal: 567, p: 25.8, c: 16.1, f: 49.2 },
    piece: 30,
    counts: [1,2],
    pieceName: "حفنة", pieceName2: "حفنتين", pieceNameN: "حفنات",
    photo: true
  },
  {
    id: "pistachio", en: "Pistachios", ar: "فستق", cuisine: "basic",
    per100: { kcal: 560, p: 20.2, c: 27.2, f: 45.3 },
    piece: 30,
    counts: [1,2],
    pieceName: "حفنة", pieceName2: "حفنتين", pieceNameN: "حفنات",
    photo: true
  },
  {
    id: "honey", en: "Honey", ar: "عسل", cuisine: "basic",
    per100: { kcal: 304, p: 0.3, c: 82.4, f: 0.0 },
    portions: { spoon: 21 },
    photo: true
  },
  {
    id: "jam", en: "Jam", ar: "مربى", cuisine: "basic",
    per100: { kcal: 245, p: 0.3, c: 63.1, f: 0.1 },
    portions: { spoon: 20 },
    photo: true
  },
  {
    id: "whey", en: "Whey protein", ar: "بروتين واي", cuisine: "basic",
    per100: { kcal: 390, p: 78, c: 8, f: 5 },
    portions: { spoon: 30 },
    photo: true
  },
  {
    id: "raisins", en: "Raisins", ar: "زبيب", cuisine: "basic",
    per100: { kcal: 299, p: 3.1, c: 79, f: 0.5 },
    portions: { spoon: 15, plate: 40 },
    photo: true
  },
  {
    id: "dark-chocolate", en: "Dark chocolate", ar: "شوكولاتة دارك", cuisine: "basic",
    per100: { kcal: 598, p: 7.8, c: 45.9, f: 42.6 },
    piece: 10,
    counts: [1,2,4],
    pieceName: "مربع", pieceName2: "مربعين", pieceNameN: "مربعات",
    photo: true
  },
  {
    id: "ice-cream", en: "Ice cream", ar: "آيس كريم", cuisine: "basic",
    per100: { kcal: 207, p: 3.5, c: 23.6, f: 11.0 },
    piece: 60,
    counts: [1,2],
    pieceName: "سكوب", pieceName2: "سكوبين", pieceNameN: "سكوبات",
    photo: true
  },
  {
    id: "biscuit", en: "Biscuits", ar: "بسكوت", cuisine: "basic",
    per100: { kcal: 492, p: 5.1, c: 65.4, f: 24.7 },
    piece: 8,
    counts: [2,3,5],
    pieceName: "قطعة", pieceName2: "قطعتين", pieceNameN: "قطع",
    photo: true
  },
  {
    id: "chips", en: "Potato chips", ar: "شيبسي", cuisine: "basic",
    per100: { kcal: 536, p: 7, c: 53, f: 34 },
    piece: 25,
    counts: [1,2],
    pieceName: "كيس", pieceName2: "كيسين", pieceNameN: "أكياس",
    photo: true
  },
  {
    id: "instant-noodles", en: "Instant noodles", ar: "اندومي", cuisine: "basic",
    per100: { kcal: 450, p: 9, c: 60, f: 19 },
    piece: 75,
    counts: [1,2],
    pieceName: "كيس", pieceName2: "كيسين", pieceNameN: "أكياس",
    photo: true
  },
  {
    id: "toast", en: "Toast bread", ar: "توست", cuisine: "basic",
    per100: { kcal: 266, p: 8.8, c: 49.4, f: 3.3 },
    portions: { slice: 25, plate: 50 },
    photo: true
  },
  {
    id: "brown-bread", en: "Whole wheat bread", ar: "عيش سن", cuisine: "basic",
    per100: { kcal: 252, p: 12.4, c: 42.7, f: 3.5 },
    portions: { loaf: 60, slice: 30 },
    photo: true
  },
  {
    id: "milk-choc", en: "Chocolate milk", ar: "لبن شوكولاتة", cuisine: "basic",
    per100: { kcal: 122, p: 3.2, c: 15.3, f: 5.4 },
    unit: 'ml',
    portions: { cup: 240, halfCup: 120 },
    photo: true
  },
  {
    id: "cauliflower", en: "Fried cauliflower", ar: "قرنبيط مقلي", cuisine: "egypt",
    per100: { kcal: 140, p: 1.7, c: 4.3, f: 13.6 },
    portions: { plate: 150, half: 75 },
    photo: true
  },
  {
    id: "water", en: "Water", ar: "مياه", cuisine: "basic",
    per100: { kcal: 0, p: 0, c: 0, f: 0 },
    unit: 'ml',
    piece: 600, counts: [1, 2], pieceName: 'زجاجة', pieceName2: 'زجاجتين', pieceNameN: 'زجاجات',
    photo: true
  },

];

/* ---- dish photos: Wikimedia Commons, licence-checked ---- */
/* Kalvyn - dish photos
   Every entry: thumb (250px), hero (960px), and the credit line for the
   licences that need one. CC0 and public domain dishes have no credit field.
   Images are served from Wikimedia's CDN; nothing is bundled with the app.
   Full credits: Settings > Credits. */

/* ------------------------------------------------------------ dish photos --
   A dish photo can also live in the repo as a file: one file per dish, uploaded
   once. This map says which file belongs to which dish, and every screen that
   draws a dish photo reads it. An empty value means there is no file yet: the
   app falls back to the photo built into this file, then to the letter tile, so
   an empty value and a file that is not there both stay harmless. */
var PHOTO_DIR = 'photos/';   // the folder in the repo; '' when the files sit at the root
window.DISH_PHOTOS = {
  gizzards: 'gizzards.jpg',
  butter: 'butter.jpg',
  belleela: 'belleela.jpg',
  'hummus-sham': 'hummus-sham.jpg',
  carob: 'carob.jpg',
  licorice: 'licorice.jpg',
  arugula: 'arugula.jpg',
  'potato-meat': 'potato-meat.jpg'
};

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

  /* --- his own photos for the four dishes with no free source --- */
  reqaq: { thumb: "data:image/jpeg;base64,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", hero: "data:image/jpeg;base64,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", own: true },
  jareesh: { thumb: "data:image/jpeg;base64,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", hero: "data:image/jpeg;base64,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", own: true },
  taro: { thumb: "data:image/jpeg;base64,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", hero: "data:image/jpeg;base64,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", own: true },
  fino: { thumb: "data:image/jpeg;base64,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", hero: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAHzAvMDASIAAhEBAxEB/8QAHQAAAQQDAQEAAAAAAAAAAAAABAIDBQYAAQcICf/EAEkQAAIBAwIFAgMGAwcCBQMBCQECAwAEEQUSEyEiMUEGURQyYQcjQlJxgWKRoRUkM3KxwdFDUxY0gpLhY6LwCBclNVRVc3SD8f/EABoBAAIDAQEAAAAAAAAAAAAAAAIDAAEEBQb/xAAtEQADAAICAgICAgAGAwEBAAAAAQIDERIhBDETQQUiMlEUI0JhgZEzUnEVsf/aAAwDAQACEQMRAD8A9TE4rk3r77XLXSbiXTvT8aX1+pIeY/4MR/b5jRv2weq5dPtP7G0yTbeTpmeRe8cZ8D6tXn25g4Z6RXN8vy3H6wU2P+qPUGueoCZNW1O6uF/7e/bGP0RcCqLeSpDkMBVrnV/hi7VQtek6ztrBiby1+zIm2MPcIk4dQO9T0zNcWy7F3MRVOt43kmH611/0haWr2aCXG4Cj8tzGmMW9FT070lc35zKNi1YP/wBn8ccOcCr0sawRfcAU18c3yNWZ57pewDlep6F8EfkFE6IYojhwKvt/aw3SH5d1U7UNJkt5C0QpbyOlxbLTF6zwjDvVRVIuZQZiFUd6vaWkk9k4YHdiqbc2Tw3h3jzWnxaUz2W2SelBEiyyitalkrlU6a3Y4JAq221rC9vsIG7FAk3Wxeygm4BjxtWl21m04yqVYdV9PDib4altD0rg2+H+ajq9LUk2UlouFncgppYg57CrX6js0t0L1WLbfJNhBUmq1tk2S+lRxW6GRlG6q/r9w97c8NFqz2enzTfONq0RDo0SXOWHVR4Ms43yfstPSK7oXpV7pd8q0ZP6bihn4bKK6BYhYIsIAtAXVoJ7niVV+Xkb2mVtlVX0tGV6VFD33pcwW5kwKvSWklQPqzUmgtzGfmxR4fIy3SSZaOevGEcjA5VmB7CsJJJLUqu4GYqj2FObR7LSVNbMlQgvChewpBC+wpO6szUIK5ewrOXsK1WZqEN4HstZgey1ma3UIJIHsKzC+wrRNZUIZhfYVmB7CsWl1CGlA9hW8D2FbrdQhmF9hWYHsKys3VCaNYHsKzl7CszlsKC1SNjoWqX3/lbKZvqy4FBVzC3TDnHV9SiMOPYVmB7LV0sPs51i4XNwYbdf4jk1P2H2ZW3e7vy3uErLf5DBHujXj/HZ7/0nLlC+wreAflWu1W/2f6FGc7S+PzPUzbaBp9uoENvCq/oKyX+Yxr+KbNeP8Pb/AJVo8/Q2dxOcQW0j/wCVKkofS+rSLlbIr/mwK7t8JHHkIqKv8IpEmnrgHburNX5q/qTVH4bH/qo4tb+jNUkPUsKf5jRv/gC+2/48FdNnssElQaQY2TbypD/MZn6NE/h8CXeznVt9n1xv+/uY1X+Fak1+z23Kf+cbd/lq7459NaKkHLDbSn+VzvvkOn8VgS1xKTD9nkCODLclk/y0Rc/Z/YSEfDzulXLr2inEA8ilP8pn3vkFP4zAlric/k+zz8l4P/UtCzfZ/dhfup4Wrp/BB802YHB70U/l/In7Bf4jx6+jlEnobVkXKJG9RVzo1/asRNZSL/6c12oo6Gl7j2dQy/xLTsf5zIn+yTE3+ExNfq2jg5j2HDx7W/iWtqF9hXbrrS9Ov1xNaRtUJefZ9pk6k2s0kL1vxfmsN9WtGDL+Dyz3D2cs2D2FK2r7CrXqfoTVLLL2+y4T+Gq1PBNaybLqF4m/iWupi8nHmW4rZy8vi5cL1c6GeGvsK3wx7CnMUtRTzOMcNfYVraPZaIK0nbVkGdo9lrML7LSyKTUKM2r7Cs2r7Ct4paioQa2j2Wk8Mewp/FJxUII4a+wreF9hS61ioWJwv5RWto9lpeKzFQgjav5RWYX2WnKTUKEFV9hWbV9lpRpGahDewflWs2r+Va2ppa1CDexfZa1wx7CnqMsNOub44t4XeoWR2wflWt4HsKvNh9nmp3Cb3wlR+q+jNUsCTwuKtDzJxZVto9lrNo/KKJkglhfZKhRv4lrax0WyA/DU/hFGabe3mmzCXTbu5tJQeT28hQ/0pHDrMVCHYvQH256tpsyW3qsNqNh2+JQATx/7PXpLSNStNW0+G+024jubOdd8cqHIIrwYoron2Q+vpfRmrCG6kL6JcuPiE/7Z7cVahR69rKaifixrJEUZGGQQeRFZUKPIl16w/tnUru+uWzLcSGT9Aew/YVGanfpIu9K5u98YXOxqNstWaSMg15rJ42R/tsraZNah6gBhMCiqndSiQkmsupRxCaCkkJ7Vrw4VC6JvQUjBPlqTsdVurUgo5qATcDRUU1HeNUtMnM6JpHq9+lLg1bbfULS7izuG6uLxTCpC21F4fkkK1gvxdfwL5bOmXsjocwkMtAveb+Uq7arGm6+/FCTGrhbxwX1uHRhWak8b1ZTX9CLbUII02NimLzTre/RnQDdS5tHzQ6xS2h6SavlpfqUmVa8s5bG8A/DmrVaXcEdoC7eKbvI1vYjy6qp+vLdWvQpO2tPj5JyPjXstyXCz1JbufYvg1Om6igTPKufaNdixs+I4O/FLi1GfUZsc1WnUlG2Fx+iS1+4OozCNPlqQ0LQkjQSOKf0qwiC75cbqn7aa3Tk0grGsjyPr0U0pWiJnkSA7KHkZAhkUipH1HBazWhkilG8VQLq9lhJjZumnTAJZ01AyZRTQV5eXkJzFVatNWEEmWNT5121ktOoDdijeN+tEJPSPVAhyLsVUvV2pJfTkRVFahqCvI/CPTUcZhnvXQ8bBOL9mGukLwa3zpCzjNOcZXrV8y9E2jWaynOESuVpGKaqTXRYqt0lRS8URDKysrVQhulVpaVioQRWqcxWuVQg3zpVG2mm3d3/5eB2X3bkKl7b0yiLm+vAn8ES5NJyeTjx+2aMXi5cv8ZK2Wom2sLy6P3NvI31q4W1npVkRwoC7fnl50bJexl+Gv/28q5+T8ml1COli/EN95H/0Vyz9J3MmDd3EMK/zNTNp6e0eA/e8S5YfmOBT7qc9IZWpyGKYOI0A3Gufk/IZa+zpYvxuGP8ATv8A+hdubS1I+Es4IvbpyaLe7u8/4x/RKHt4MElo/wB91FKmJMp57hq5+TO67bOjjwTK0kNrNdnn8RIy/rWkluIZDukk2mjIoTK+FGKfksmD5YhceG81neYf8aEW08vCO+Q/QUXDduFG4msW1YkbI6eijA/CFalvIX8aH7e7c/Kae+KuBlFG6mlhw+WYNRyRrJEJMbG9qW7ZHCBoruXOJVG2jBDFJyHS1Z8MndhSlgwmVzuBoebI0voFeyI505FCT0fNR8W7dsYdJoj4PCZaom36Kb17Il7cg06lup5N81SKQLzpZhPLatC2yckRRtSny0tIdtSqQseTClrAOxFXpsrmiJe2381pk25z1Cp/gnaBilm0G2pwbK+RIrZtWBBUU6kReph7c9mFa+GKfKtXpl/IiJUSIe1D3llaXyFLu3R1P5hVhSDicmHVSJNPPtTJu5e5BbiuqOY6x9nkUm+TSJdjf9tqol7pt5psxjvYHRh58V6DW0KN01qSwgukKXcKOp/MK6/i/mcmPrJ2jleV+Kw5e8fTPPC4rMV0P1b6AeAyXejjcncxVQHVkco6lHBwQ3IivS+N5WPyJ5Qzzefxsnj1q0MGOkcOnnOKaLVoM4krW6zNJNWQ1mtrWsUpVqFGq0adVTWbahBmsxT20CsxULGsVrFPYFZioQZ20kx0+adtLSW6k2QqWqEAsUZZ2E904ESnb71btC9EzzuHmFXi29OR2SDopVZUvQ2MTfsq/pf0XBI6m66mrrWgelrO0UFVSqi9w1qenpxU3o2vsmBKaR8jb7HrGkujoFvbQRrhYxWrnTrW4Uh4xSNOu47iAFTT5JWj2B2VLWPQlheqTwUqga99l2ze9plK7Qk/XRCtHJ8wFWqa9AuU/Z5T1P0nqlhkvCXX+GoN4mjOHUq38VevrzSbS6XDxiqtrP2fWF8CeClMV/2A4/o801omusat9lEiOTaSEVU9Q9B6vaE7U4q1apA8Wi1+k/tp1DQvTtjpckPHNpHwhIR8wBOP6YrK52/pnU9xzZvmsq9orTOcpE8klT9naAW3IdVNWkaBuqp2xMQiJri+RmfpCpKdcqyTuHpORUzqsKTyOVqEeMoedaMdq5KaMJNORA7abRhmnz8vTRMEzH1rXEKeabJanLeznuDhVNV0lugkzXGYnpNWz0vqF3DIAxOKF0v0/ICHlFWW3s0jUBB1VzvK8jHS4LstNly0grdKN5qUk0aCRepumqxovED9R2rRurarNbrhTWCI0g+SZJHR7ONT1Cq/r1naCMkgVCalrk7f9RqW9yZtPd5W6sVVw+mi5pPpEW93YrlGxTK3trGfucVW7mTM8nPzTJ/WuuvBWttkbLel5JNyikP6ZohLG+n5rI9UmKeeBwUkauh+jdVa6iEctLy4FhW9i3I5Yen76R/vZCy1mt+k5PhXdB1VbkkeKnPjc8npatLtFHBb/TL23kO+M7aCO9eWTXfLrT7S8U7kG6qN6i9IneXgFb8Wea6ZezmxDUk5FS91YSWshSUUK8INbOPW0XoDU0tTW3hK0pITQNFaYdbTkpisIJNItlxTz0eDabQc70JUGl0nNLWtJZmKwrS8VI6Vod9qb/3WE7PMjclFBVzC3TDjHVvUrZFUTY2V5fzcOwt5rh/4BV4sfSum2C8TUJTdyj/prySpY6hIIRb6fGIYj2jiGK5ub8pM9Y1s6uD8Tdd5Hoqlj6Mn3j+1bqO2/wDpodzVYLPQ9GsvyKw/HL1mlvaXXIMBuenDpLD/ABSFX3auXm87Jfuv+jr4PAw4/U/9iJuFn/FMsXjb00m2+GS5DvHuT8jUr4J0y6HciDP7e9Y6tkHbtasjym1YiTi09HKlVTnzUUs2lu7PJLCjS0xaKyY2gtz98GpK3Xvu6uZOHrNWR7HTC0RC6exMjqpbJx0jOKyTTJYVkDAdB59Wamd1xGjJxCqey8hTcJhJO6NEUdz3NLeRhqAGGOXblSF2DnR9sI+Efu0Zn/G3cfpSzGsn+EN3t5zT6wuIsOoZuwLNzSlVbGJaBzDlSNu1qJt0O7hyjqxyLUtQw2hqKWHibdiH60HIjGDyUBTT1tGrlhu/en0iA3hh0nlTi22xIdvjOarZTY3FAjsUZv0om3hcdH4RT4t0kkKRc3Az7UuKQIpDUPoDlv0KiiDDD/NRXCZ8hGzyrVuqnnUhZRNmXC0yJ5dCbvj2BxQAIvT1e9PLAxOKkobU7Orq59qWYCZCacsT0Znn7I2GDJYH5afWBRR6RjG2nYrQ0ycP9C3n/sjooAac+EAJyKlhYiMilm2A505eO9diX5K+iLS1yO1KWzL+Kl0gG3NLWNfFNnxl9in5L+iF+DJyMdqQtk5qxrCCnSK3FbDBo/8ABJg/4tpFaWyIfOKcW2LHFWH4SmjakP2qn4fEn+L2QZsVPih5LIjxVmWz8jNN3KQQpm4mijX+Nwv+tDXibRc+Y0Vv4XC5UVT/AFt6Gttbt3ntFEN+g5OPP0NXmbW9BtSRLq9iD7LMD/pTB9Tem/8A+rW/7bjUwrJgrlDCu1lnVTtHl2/tLixupba7jMU8ZwwahStdt+0nT9B9RwrNp19H/aKdiEbDD2NUCL0VcOvXqNqn+VGNekw/kcbneR6Zx8n47Ly/y52inYpxVq5r6BnKO/8Aalsqj80TVv8A8BybP/4ra7vbhNR//oeP/wCwH/5vk/8AqUzFLwBVwP2f3wTet9ZMv7im/wDwHq7/AOFJaP8A/wCyiXneO/8AWin+P8he4ZUSa1mrBdejNet8/wBxMqjzE4aoubSdSg5zafdoo88FqdPkYq9Uv+xL8bLPuX/0BmtZrRYZKfi9q1Td7FaNlqTkk4UbmrcUTTPhBV09J6DE86vL1NQ1aldkmHTI3076Xub+RXmUqldW0H0bDaxK+yi7S2itYhwgKsukXiGMBqzvI6NM41KGLa1W35bOmpFYIpIiMUdiKRO1DmEpkpQ6C2VbW9DDq7xVUXV4HKNXUZBvQ7qgLzRlnkJxQOf6Dmv7IXQddlspAjk7K6Ppt7Hewg5qmL6Z3/LR9nb3OmrhAWWrnaKpKiz3kJCEpUPFqDRzFHoi01UumHFRuqgSEmL5qJv+gVL9MsEN2HXvRlvMc1TtMujGQJTUympRjHOpNkcFjyp+YCtmzgmHUgoS3lEkYKmiIp8LTE0KY02i2RJPCFZTvxgrKvaJpng66mAkO009YXZQHJqN4ZcndWtrDktYnjlrTMYdNKxclaEcE53Cj9Ot2f5xUn8CndqS8s43otJsrMUWTRBiIWpS6hijXpND2KiWcB/lovl2uRNBfp/SWupgZV6avVvY21ug2RjdSNLit4LcbSu6ny431wvI8ist/wCxekkPJFxOSijrfT0hHEes0rDyZ9qA1rUSbnhJV45WtkE3t8YJMQ0PNdi4hO/5qeMSGHq+egYrNy77vkouaB72VuccS8OTyFDareyQqIkPentUxBed6jLqRJ3roYpT036JvQC7UM8xJp+9iKLyoOIc66U1yWyN7DYCTU9od41nciT8NQ9nGM0dI6InTWTLq/1LR0mx9Qw3SqhI3UReXGxQ61yCG6kguRIjHvV6sdbiutOw7bXApD8dx6J7LVY3YmXpNSSzIVw/VXMLHXvhb0ox6c1Y/wDxJa4BZqp4rn6K7Iz13ZDnJEtUTNdMvNTsdRtjG7VzzVoo4bk8I9NdPw8ja4UHLBT81PooxQy06rVs4hId2gUisWSitMsLrVLkQWUJlfz7D9TVNqFyoKZdPjIMuKntB9OahrBzbxbLfzPLyUVZ9F9H2liwk1Ai9uv+2vyJVjmu1SIpKwVRyEaVzPI/Jpfri/7Ox4v4pv8AbN1/sRek+ltNsWBZfjrgd3fkg/QVOvGifOekD5F5LUV/aMj4SIbEoa5uw87xyguw/K/KuPly3ke7ezuYsOPGtQtEn90TIFMfX5bnikLDElxvSYF/HLAoPcQgCD70HJ9k+lFFbjgiXhHb+E9gDWar0aFIXFcEO7vhlTlhff2FByTGSYB12oW7bs1uEKcGXp8ZXJoiKFS5ID7w34vFJq0NmRu5EhQnY6sRsBzywKVbWzx2429LkEtRUkexCiSF0Jyf1p3dK6F5flIx7ZxSnkD4gsW8J09NEoG4Q/IT/X2p5V2EFSNnIMf1ohVaR9jL0eAvalu9hJDXC5uGGPr3/wDwUm3izyYB1GeXapDB2yJkrkCtrC5+X8YOXoHRYCtmnSYi/fP6UclqzvJESFbuTnkaJih4O0bt3v7Cn3hBTHJFDZ6agLoYS0XYPxr/ACraR8ONyx2ODyFFvt2kr1dPSKZeAui7W6qp9A8t+zcSLw8r81PqFD7Jc7vBrIUCZ/EtPvG04JY7UFWvQLfY2VBOGHV4INakjwo2H9R7VpBhH3NtYUTDDvTp8+aD2U3oRFGd4KUbE8nL8NOWkODsbm2O9EmDOD7d6OIetoReRemHaZKjkg1Jm3UfUGoS3TZIDFVnthxIVwD2rreIuc6o5Pk1xe0RnwoO4fiomwgf8VN39/pmnn+/ajaWzezyjP8AKoa4+0HQ7BWFr8Tev7xpsX+bYrVGGZrddCXV2tQtlv4IC9qwwLkHFc1uvtKv5mIsdOtofrI5kP8AIYqHuvV2u3K9V/NGvtCipTazYl6Ljws9e+jr/BWIEllCfXlUXda5otkSLnU7RG9hIGP8hmuN3jy3kmbuWeY+80hb/WhpLIbSVO1fZaU/IX+lGifx7/1UdYm+0HQYGIgN3cn/AOnDgfzbFQ199qKjIsdMA+s8n+wFc/8AhpP+l81EIpRxxYm+o20D8q0tIdH4/F99ljf7S9XcERCxib+GEk/1NRd16v125c79WkRf4Nqf6Cou6sFkOIfmzQtzbS28YkWVH5kGJuR5Up+Rde2PnxMU+pDZ7zUbtTxtQupF9zMzCg308u5LBH+rCmYZGHynY5P4eVHRahPv/vR3fXFKrM0PnCvpAaWSgkcMq38JApa2pBOyR1WpX41JF7pWjHIMlWHPmPahfkNBrEiPSOUZRBvanobuKTA5q4/KaP8AuZlEb7N+OYqN1DRnDH4QvE/fwVqfKqJwaCFlZy4Uo657djRafePhYI15e9Vn4e/jn4byRr0kh2BA5eKQvqG+jkEEqrEwOMqvOq9+i0mWxYTGSWlEX0bnTqSKZgHC7fdDVabV5nMyRXz7HOCWUUzPPeWJjRd7pJzDt4od/wBB8H9lxWUh8IwdPZ+9Y9w8Z6t8XttNVb+0p5HwrB1HLpqQt7yeRTtjMrAc9vcUPIrgSV5DaajFi+tLO7U+ZYhn+dV699D6DOSIkurR/HBk3D+TVJRSYcOsm5T47EUUsiyId4dcUceXlxfwrQu/Ew5f5ymVVPRj2WTazJcr/l2tR+i2s8d1hoymKsibNgCsHz2rbhcrJExWUd0da34fy+T1lWzn5vxGP3ieh3iFFw9GadPiYChdwuFxMuxx/KpHS9JYnOa6+DyIzLcM5GfBeB6tFltyHiG2iYgyLQ9jDwCNxo2eaMJWpGRi4oozkvSJLaN+aVBahq3DBCtUdb+ojASXPTV8kVxZbLcGM4ai1MEiEct1UuT1dDQs+vTTIXtTVpkaLbPZxbjtAqFvkaF+kVE2esaiHHxEPT75qxW17BcJ11TlFqmVrUo7mRMxKR9aGs2uY1+9zV/t47aRMLikyaJDIvSKHiXzK/p2stHyc1NW2rxz8lNR11oLDIWo86fNa5K53VXaJqWWvioee+sqqCa4HLnWUXInE8iKJXc7qkbW3QAO5FATT/PtqPku5gcZpDir6RzVotRvYo1wtB3GoSeKirGOSQhmqQfYF6qS8Uw9eyOmMNK78yaRxyjZU0ieTwtAPIwNPiEyE9b61PF+Kpqx9SDtLVHVmNL6qXfh479om2jrGm+pLaOGTn1EVDJrCXGrfrVDj4ngmpawjMeJPxVlrwohPsvkdkTTlNms6yhuXOojVdRhtbWRFPVVZsdbvZIeFxSqVF6ncMSerc1YcfivlpkdL6B5S15PK7mo2bMEtFwzCPJqLv5jNIa6+KXvX0UOzXAdMUMpwabiHOi+Gu2n6U9ENJOw+WtmZn7mtEgUhW51SSIEQqXNLnkaH5DtovSoxMcL81PXOiTu/TVYqXP9i5IGSRnOc1nElP4jU8mgSheqmbnSpIFzitSzY6ekFtEbFJMnysa28jyHLmnHjxSUjdzhFLN/DTEpXZaRpaVuqQtNC1K6xwrZ+f5uVXf056YttJ23N6yXF4P/AGxn6e5rNm8zHiXvbNvj+FkzPWtIgfT/AKTnu1FxqW+3tfCdnf8A4FXq2FtYQiC0hSJAPkX/AFJpm5u2k3lD2oLcebqSzVws/k3m7r0eh8bxIwL9fZJSXbFTtkREzQcxZnfYQ+e20YpCjaQHxvfv9KLi5TIXBbA5Anb+lYnejfM7NPJMSIrrYnDTAC+D9cea38KIOC+R18xTqNIV4SAMoYkleZc05JHOeK6gJEBlgzZH7fU0l22NUJGfDSkGRY3Rc5JZ80Ym53UcaSZyPkz/AEoaLfImViwv8ySaeTLqUdkKo2D045/WlOmGpF/CsjyRSjrP8fanuC5mcK3SaXJH8M4R1HMZG08ufmiYQ5Ux/gjBOfI/WlVQxLQ0kQj5K25T8x8CiIbYbwWXa34S3Y/QVtCnSHX35qaKS2baQysqnmB7Gl8iMYt7ZAoDdTZOaJSLYrn8Kfg3UYkJypUhWPMfQ0uKMvlMbXydxY96minQLbYLSbx+lSkcQLCNyA/atGFNvT+h+tPLFIj5z9d7VakVV7GuCCSFG7658U8sClBEO+eVagbbI7ZEeAQMtmi4VB5LUWgHTQzDAHiI3fXt/UUyQY8p71LLFtkUo6babv4PuJDjq8GpUPW0KWTvQxDb8RgeyEc/pTqWTOT+NR2puxmGMOesVLiaOO2aW4mjt0A5yO4Vf60zFCsXlyVBDpbgzNn5schRllDhDFK24E8jVV1/15o0D/3EyX1wh7w9Mf8A7jVT1L7QdXu8xwtFaIf+wOr/ANxps+PWyndWujsN5Ja2kIe5nitlA7yOFzUJe+ttGhjxBx7mQeY02qf3auL/ABs8kzPMS7n8bHcf5mn7acyKNw3P/mwK1KEgVh3/ACZ0W6+0C7eMx2NvBa/x/O39arl9rWrX7kXep3bxexmIX+S4oKKRMqOG6PnsxGKJW3B37AWbnmjVaQycML0gOFTxOmSPb42jFZOsgZ+e5f4TUxFaGNMKOr2Y4xSZI2DqiFF355tgnPsfak1k/o0TJCRCUKBl9me/ii1muIHG7DL46qJMQD7FBfkSMHHb2ocnsWPfztzSXlYxQmghLxnRx+EHnRcN3JnPDG32Y1GxQ4eTb1ciSd+KdN0CU3HxVfMyPGiWWXKdOVfsdrUw7ASL95u6uoA8/wB/rUYZCkQKEcfJyKcsJkR5HlXqIPLdt5+5ovk37B4NEjxGHEdcrnKH/jPvTU0RkKmFd+DzC8uVMXMksxXMRZsHB586ayXQvufalC8gSgbexD3MgXpVycb3wEP6+1IMYHLidSHkd2aKkzJuTduULyDeR7iglyj5Zdv0oKvYSWhcjOgc528uZpCXeeTZTZ3KnvineHHvKORuKkY8kdxTk9mIIUuOIjy7sNF9PB+uaie0W3pmpp3RBJtdeIMKfD47mnYZhOojdtjeX98UBI54kbpLuyc9S42H2o54wUJiITYOrnnJ9xVMgqSf7p42kd4PIagLqOO4Cl1G4Z61bJI9iKOKiYqFZn5/lppbdsyF4zsyapW0EkiKWCLqEpKeVK/6GpC2lmgdRyiXYUynnPk5pc9uEdN7Jtxk/TNYQZYeGWG1DhUY+9FzZGkbitZJIN8Me+KPIYr4/U03FJK7yZLcyTkGpC1gcI8SSbN/fngEjxWTq/C6FToPdIic1NdbImCpMRv3SJuB6frRm6XYJEYbB3B/5py3WTpkaKNUPL5R0E0+tlsLvuCtzyNp71WtkVJCYZgFfi+2R9aPtrtDhGbp/wBKGtJ2aQjUJNy9un/QYot9N68W8vQQSWdGCqPGT5zUUPW0VVL1Q/EU24bLLuzlTUppt69qx2EOnlGqESIwEIx3YyQFai7eTf8A1oseW8dbl6YnJijJOqW0WWfVomi3oagdR13Yp6qXw1miIcbWqo65aT290I3PS/NX9xXpPB89eQuNfyPOeZ4Lwvc+jUmq3F9eFIgdtSM0RMI3HrIpGlWiwRb8dVQuva01rc4roJbZhfSEzSRwThJWqz+n2Uuuw9Ncrub5r7Uk2k10z019xChc0xvSAnsvCrFIgDAUk2qjmnTQckymIOjUhdUUIUf5qDkTiyWtlMfNGqStNQ2Psc1VE1LB+alfGF+eatWRwXg3Eb4+WlSW0ciZYVV7O6LqCxqctr/MOGo1SYDloV8DD7CsrXxFZU6JpngolklO6trDxXGBRazW1w551K2NogGU51mvLw9ow6AogYVximbllKnnTmqvIhPLFQTysX6jUxRz/YgSZMHvWY4hoR2rcV1wzWjg9dED0t2pfCI8UKuoNRltdrIcMKXSpdsrQ/bRBzU1DCuzGaEs41LUvUzJGPuTWK27rReiQkUQW54XU2KgRx5JDxVNSOifEzTKJR01bLzTIhacSJeqkPMsFcX22ClspkWnu5yxwtLn02IRE7hTl/NcQEjHTUdJNLInUxp8c672X0BSQlHO2toWWnLf/F6zR+2GtLrXTIAoFdudSdnp9vIuWplYYy3SaZvOJAMoaVTddJ6LRatF0+3jmyCN1WRFUkBQK5xoT6hLMOErsPeulaFp0+0SXBrFn/yn+1GvB4WXP/BBPwgK/LTE2gvdrjbtWrEiqmOVGQ1z689x/E7fj/gpXeRlQtPQVqXzcEtU2mjaXpKDbbo0vgUfdXggyEO5x39hUJczM7ks27Pc1Sz5s3d10dOfGw4eokXPdYPhfZF5Cou9neR8t+gC9hTkzDcSx7Ch5jvYbSWz+1Hy0uguI07Puw/jwtFRWbPCJOW1+yKedNJGM7GB35/C/ID/AJokgCbewKY8UurGxI2VSBHDHq7DyR75rIpVy5Zd2/8AHnmKf4eYv7uDzUuf0pmKPqUQsQ/gjwP3pW0NFoFBMatuycYWpW2jMFuZ2jCuhIw4/oBUfYw75upgqANgsfaj4ZMqN7O/L9SKVbDRtSHZ5GO2Xuv607DHhhmUM+DuGCM/ue9KRuHvCmNs+VH/ADRSlpiBENrk++f2FIdBo2qpJGoUbWB5+AfqKIUzBwGJVh3C/wCppLrKk2xFHbGN2aKkVpFG1jyHP35/7UDaLM5vzUncTmj7ZOI52f44G/8AXFMWMQM0cbHpfl+hqQNpKUCKvVGTu98VUpvsCqS6Bk3ZGz5Sck1JXCx7wmM4H86b04LJNJvGECnP0om2gEyuF61IIHPBBo5na6E1aT7Fxxu07GNhtCDKe4rJMw/MeonB/SibBeFs38iMgmitQiVICXUGJ+WV7imzG52jPWRKtERZCO4kffyz8lEzrNEyBSduc/oaAm/ukjndtSPmZGbAA+poHUvtD0uCAxRQPfXPYmI7I/3Y0GPE8ia9Mu6aaa7LVCC+3Hyt4qN9R+o9IsbV4Lu9DXKdooOt/wBDjkK5dqHqjU9SeVEl+Ht/xJCSF/du5qN+GTGXlHPsFrXGLS1Qt423snr/ANe3Z3R6dbR2i/8Acfrf/gVVb++lvrgyXrTXEv5pW3Ua8KDAbCtu96zhq+do3c8dRwP2FPjHMLpDNET97v6l2qf3pzEh+83dQPIKlSyRRITy7cjTrgAuVAViO+6j5JE4sr5ZkTY4dc5+dcg/pij9NvJOYcDkPu/uR/t5oma0R4hukRt/j/c1uOEDHUiY8seVDWVJBTDY6dSMaOWECv8AIpVCTzPiirTUZzP0FEUjYEZ+Z/8AmoS5hJYiWQ7ifYkf0py3BR9jEOQeR9x7il09zsZK7LQt5LGrjO1wDy75+tM7m3hyDsfPP3HvQRk3/KTv99/b9qc4joRhjuxyDf6Vlqh8yEu0jqHX5E5nzis6ZMFPPj2+lJ4z7ZEmNPW0ZdHKyDaR27Uphehjhrvyw3YpbxsIuo9Lk0S8YG0oQre1a3FUYo2G91Uef1odlgfCXhyheT+Du5UlISqocFW8+x9jRtv8spITbHzy2M58D61tbae8M8UQ3DAeV84CAHuT7Vc99FNpdsYePh5DGTcfDGnIXTn0+OfPmD7itScHjbFm3NjALc95+n0p5bQQpvzt5nA8kVTei0NSKXKBgdr8l3URY2ZuC8ab3lBOB7qKbubXHCKuNrnPSfkzRMjBIijdEXgLzz7miWvsF7+hi9iFvI8bbJWMZQuufum/3NNLbySWFw6ru4agvzxgA4H6mpKwgMjvG8nSUJz4APc0mSzM1uu1tqb8Z98nAol/aQLeuiISGN0SSVHVM+/In2rF3BJNxTcnPDHv9BVofRrWOThSq82xeZ4m0biD7eKE2TPbGJ8LFDknaAMY9zVuGvZU5E+0RCq0jq6ZVMcudSMSAQmJQ7MTnKvy/QCpG0tRseNG3cUb/pn6Z963eW4tYScfeocq+/sOw5e9RY2uyO0+gee2WdSVXYwGBHs3Hl70JNbxwQ9PU0o+83JzjIOcD6mrLpcKGJBEr+Mu3Lex9h7U1eae06zD5VRzl2PLFNePraFrJ3pkPbI06E437wTnOB7YxRG4bVi4j7f5CpG2tRGiRTEypENi+MAnP70TDCqyTM6DYQSE9sfhpk4+gXkIWa0k7gdOxifbl5ouImSBQkjssi5PsPpR9zbudHmfA47ock+w54FI0mVJoYzEByA5eAR7VOCVaJ8jc7IKSAC6fkNrjv7EH/Sp34bhwiJS6qR+al3MCJqCx7cK4Ygk/iPg0fFHi2yrDlyG7mdwqRjW2iqzbSZGxWpc/wCEN4/Gr8jWRRrxpOR7nI8owqVRWjUcX5z+3OtcMl35frUrGtArK2BrCFXKjzzpnUrGO+tmt5SUcc439j71KcEAgK3URSeGQO+7DUEqsb3INUrXGihXt+2mpJbXQxOlc71u8a4md2rrH2m6Px7BNQtxue3GJNvlDXJp4OIemvTeL5CyRtnnvIw8K0hjQoJZLwSL8tdItLoR2wQmqdo8bQHFS1zI34TTavbFxGkT51Z44iFaow6q7v3oBZWKEZodWCOQ1BsLSLBb6k5b+Gpe21JTyzVLS6KHGaKtpW35zV8icS+W98UXoapPTtXHPcaoKXZTzRljqQR8N5qKynBf/wC01rKpv9pisovkK4Hkpch6l9N1KS3I3HlUbt5mtAha15JVrTOSXE3Vtfw4fCtUPPowLOYm3VDLOyfKamNEnnmkxz21leKsKdSy3pgR06UOQ1LXSiPNT9/GyVAXlxNAavHlvJ6BMXTmzR1pYhDlqi4tWb8VStvfLJFmryLIl2Qk1CqtJWXEgDVHxXDGT6VKQqsy1kqeP8iiS06YGZEQeauM8ZFtiqVaFLKQSS1arC9F2mfw1zs8vmqXoi9EfdWcc6MGHVVav9JeMnZ8tXW9j7lKg7m4KKd4rRjtz6KRUbmwlCEgVDvNKjkMav8AFJBOCGqMn9NfGXOVOErXh8pLrIOxYqyPUordi1xPMEhBZqvukenGmjV701IaJoVtYqoiUM3vVpitGCjlWLzPOTeoPQ+H+LU/tk7AbGwgtQEiQVJw7xRC2o5bFohIudcW8rr2d7HiULSExZK9Qpu6uDHmOI9Xk+1KvJtmY0+bHP6VEzSdJFXjx7/Zkq9dI1PNtX830oYsXOWP0AWtn+HqbzSYlzl2IWn7FqREm0klen6Hma2VUPj8WKcTcVPUW2fm8UqLfvLq5MqDPUMn9RQ8gtGLZTxmQrC67OZPyhPq1IcbOJuYM4P65+uaI4uIRuc7dxOG58/c1kQ43Jhsz57igqg0hjvl2d2an1h2K4YdXL+R50tYgi5KleRx9aXEuY+25eeaXVBpA7xqPJ2Z5EDlUjbhTGN/Ug5nwf1FbWFTEoY9Lmn+HtwEIZR320qr2gjcQ2bXyFU5HUu4HFSFjCXnw4QMOsjPLbQjxsiMVkD+xp+2zCAHHS4wfr9aU6L+uiUihAMYToYZOf17UX8KjqAnRnt7UGsrGIFvlQHnRltdxugRunNUtPpi3TQyVaEh9u5T5WpaC8jnB2N98mHBpVrHFIuzBZNrI2OeM+RUTeWktpOChK480XFytoU7VvTJx7SG4lWRVKOwO0g46vY1GE3MF1KjsTvOTRlhekxFG6mPMfqKjvV/qnSLEqYCbi/I64Ymyqn6tT5xO1tGfm5riw+G4KLI7NsUDqcnAA+uagtc+0S1tbcW2m2/xco7yuSIs/Ty1UHVdZv9dmIlISAHlGnJR/yaDNmQoLndk1pxYuH8i6hV2xWu69f6vIGvp2lXPKMdKJ+iio4xvzLJ+nOjltQX2RAt7hef8q3eMsaOJvbCp5rQml0i0tIHhjkRCJS6p85Ht+1LW4b8fUjfKFOKRJOzyokspiQ+V8U2sGx+Iy9JyCVNXpe2QOtCCsm8beRAK5Iz7cql7SMbR95tZO7jn/rUTaMEzvzvxgUZJM+/LSP25FaRdMdEhUiqCeBNuatkxcHDHrxleXP9Cc0Kqq6OWbqzjGOef2rHyHO7qVOQ/T60vk0HxTEnKSPvbqenOGpK75A6hcDljH8vNEbpBbGNsNn5Udc8venZFeNdnNd6LxEY4BI5jP1oXYXEGeCORAijrwclTnOP96wwDYsbgrg96LQZ5ymP5vY7hj9KRJGA78w3PutKdsJSJJd1CNIXUch0YNEqrY4jndgYY1lvgpIGk3P43eRRxs8W3ElUsnbK/wBCKB1thLoCQRD5elScZJzUhFGxQnBbwNv+lAxQgu5Zl3AnIapK24ckUpY9W3I6uxHmlsJsZWBkd3dnZcEFPP6it3Ma70Knp24A9xRVtKNkiL0vS1s1SLi4LZbGN2CfNCm2C2RXDXnI2FRD+I86Q4ByG+V+RGakLzTxBeKH2bifn9wadSD4iNRu25y4RQPHkmiW/SK5LWwGyiG2ONFjSdGYGVfmck8s59qmYoZRJMUO5eH3fucdyKHt4BBdOmeoYTiZ5EkZqWP30MLgFcE42ns1OmeXbAqtdIAW1hKAL1s5IHPGMDPOk8Hh8UgcVRtG/wDIp8/7VLrFHNkXDdO0n9GPM0JdQmPG7KKQUIXwD3/lVuNLaBV76NWNmJ3JlG6Igj6U/MkwvVS3bbFs2fy8j6mndKd5dxR1RjHw3Txy5EmnYo3fCN0Yzzz3A7GmQlxWhdU99is8wlwXkfJceOJj8J+tMvaRyQyCU7WSU8Qdw5PymjcNJGvLargEbTnB9/pQ7bdlyEdVlcgHnzDg5/8A+U16XsUm/oy0hlVVTb1oSV8n9P2rVzaRTxKiy7V4v9RzGf3oyEiReIw3zjvzwcikXULfGCSJS8TrkhTVvXEk0+Q/pxJiO4bW54NKdEgCxTNuUM2c+N3vTc+62uPiOboUDsi+QeRIopeHNA5GAxBHvk1FS1r7Ft97BJBwYesFccifoKJ4XE2dmQ8+ntz7NTci8xhwX2jJbI7VqMi3KLj+7gFCFfPDJOairi+y3toKhCOWfbjI6v8AmojTbSO0vby3cnbzeE/mB9vqKnHYJvdfm2k496RMqXNuuAA24/KexP8AtV1qu/tATbXX0yNhxNBNHcri5gOek98GjVhCHbAC/EUkY9vetNHG08jSth9g2/rjBoQvNBGU5S4zs2uRilfIl7D7r0SEUXEt5BETyJHEPj9q1axTK7mU9IPJeQ2D25e9N2zSyEcotsigjZIf5YPiinHHTdE4LRt27Cmq1XaFva6HuCHU/TnTbxEoSp7gg/qKcXOw8QEY54JyKIgIZS/Ig0XVC3TQEY98SRXCo6MCmPcGuLatpB0nWb6yYdMTnh/5TzFd4KhO4/Suf/afZg39jeKOqSIxsfcqa1eFbm+JmzapbOdRHBNZJITTkkRBNCTyEcq6yMbEm6O8ha0ck5prh4rDIagKHN+H6qOikyo21G4ywoxGCLhajLQZxTs6jSops0NnpNIRthNCESon5d6ygOJWVRZ58kmOTTXUaeSLJouK2rqOlJwweztXuJljHk10zRNDW0s1dl6iKrnpOzWTU0Rq6jPEsagfTlXI87LVfqvRTbKXrNodm8Cq9PaLcRkEV0XUrTfZSHFUtIvvHpOG3EgFIv7J7eQ8uVKtZNqVcNQskntnOOoVTSOHMyexrrYcyzTph+0SVpNk4qz6LGO9U9HVTnNTFhqwiXFIz43S/UrXZMa8cskaHuan7RvgdJ3+wqlSXpnnU/WrRdXijSSCR2rn5sdJTJNdkjol6b5H3Uq9gRwRioT0hOTJIVB21ZZgZpM4oMmsb0bvF8K8/f0Q9jpixuXY1MW1rIThR00RDa4ILVK2nSehax5czPTeL4U4lpCLK1YY3CpVAQtMG4I8UtLofirBVOntnSmdIPt5CPmFavJQmNvzUPDOZCQtJLAs5zuqRO/YLegKc9+dDEZ+ajpANx20PNB0g/M3tTuQKkY4THw/8qx4+kED9KdyY3AY9X8JpT42gJ82arZYNtGeshf8tYebE5ZV/wBBRC7VP8YPMVjxvwidu5c8jQNlobQoV6s7T+1P2kShSWAXYekZzvre0ZCfQk09tGwBW7eaGqCSEOFMjlSd5yScVu3UnaOb08uU2Pnq79PinSGPOEDlzJWlUw0NwxGQvtHvRqFAmJW2q4ySvPt2FOWbDlJ+IH5PrRc+n5hyg8ZNL9gutewWEB0kKSdJ5MKMij2dDqWbw6nxQMUEiPlc8qPikJXK9NUkLq9BHwo5vt/fdTcQKKUQnuaNtzvhJ4nn8Xamrk4fKrjI5jdmmzhbW0J+bvTHbOQxupikKsKO1/VLW0tBcXc33r8uF3Mn6Cqnf6uI+i0+fzJ4H6e9V66ZppnluJCznuXOSa1Y8elpgOeT5Bmq6zd32+OEC2tz4VuZ/U1APGkYcuAzdh7CiJJMYfNMf4jueIm3B/FzpqSlDUka4/DQBh045bB3z+lNpOoOGXqNHPtCIdu1doHfP9aZuYo3cD5GA5HfVppl8Wh9DGLeTcJFfw6Nn+lQckEkkmQRzP4jiph4FCo6ypuPIjfzT9RSJMpx4lYO0jDbJtI/lu96irROKZHyApJIisjP23qMVqIS5P5KJQueLE4jf6sOqkKGLH9Dg5qOiKRcRXad7BedP7S75ZX3DuM88frTGGjUB2O089ngUSkmB96DwiMY9x9KWxiEucM25uo/LRNvLhwLhmbHLPnaKbVgY9m7pJ7+/tS13I0nP+Akcz+1KbGJbHooyHUoAvPnz5GiyC7k26YYcyFbPb3pNoxTfwSHXBzuH9cU8gmt8vExXerID5I80p0vsPTG8KEATofnuKnxWGPCdLdIUn9BW1VhtMXXjJP6D3p2Q7Fxncm3q2/zpeyzVgxhJ4sYZD5b3+ho5243E2x8JR4D5I/WmYoFDjewZfnIXwDz/nipKeJekRPtYMSBtByCMgk1T7B2AESBH24blhj5xS7faVHS+zudp51JJD1lM7og3bAXORkj9aGNtKIJJYhtZGO4KckCq4srmh+23SWxjfETxZkjL+R5BqSiYSXtxtAdd+c9hyHYUJbOktzAbiXGco+7wMH296ldLG+12KdvEw4+jf8AzTolPSE3Wuxq8shcQydO5ijID9ai5FNhdCIPmXG+P9MbiD+hq2W0YQ5Y+5w3fIofWdL+Jiwq/fod6v8AX/g06sO1tCZzaemRMyrwbgcPrjiWdDnuA2aNt4V4EroD96nEQ58+QaFh4nwRMvK4hUx4b/qIcjH7U7ok+LZI2wrxkhSzciPahVLa2W96HYVUWEscwKOgMbfUA96KntmE7/8AVUgEHzt2/wC9LlaOO5Qv0c8EOeRB5U/ZHhnCsJVA54JBGP1pkpemLdP2iqLLwdTw3TFLzH61Y4wZMbNjtuzjOBj2/eoz1Fpqo9qEUqrkk889zRGkS8K9+GuPkBIzSpbi+LDqlU7RIrCpVQhywbZmq9rP93mguYTuV3dG+oFT2lzEXV7bzHCoxwe+KLv9JW7szEwXfkupzgA0ypeSehKyqK/YirO8zcNIx+6ccxjPb9PNHTSROY88og2MscEZ7cvpQEWmtDwysm18EMD4Io28tkNrDz6if3FLmr4tMK6ne0GX2BCjg9cbsmfoeYoO2QFvulQN7sSMipGeN+GAx3IQAf27GmEjeO5jPD6MkNt54zT3DdbM82lOhEkZEyvjCdsd8VhiQLIfkwxGU/3FGyL0kq250b+dIMavFjmu+reNlLL0N2myJOo7u43fwn6UzDAMOnMpIpB/XwaLhj69mNyim3jccR89QNU8b0ifIuzUsYbD5IwQQ/keDWNGCrl3ye/Exj9jilzMTCeL81JV2iDpgMh7/SqUa6ZObGrSH7vZKByc7f8AiiHEsThSpy6kZ9s0nipHPhVfhSKDk+GFFLKqbkcbsjm+f9fermElot232ItIwAPwEZDUZ8pAAyT+woBWY8lchOePYGn4hxE6mFFD+kBXfbH1ILscblqv/aFbcT07FMo6orhf5EEVPx80/TkaG9WQmX0zj/66Vr8Sd2jNmrSOLzQMT2oKa081d5NOBXtQEmm4J5V19MybRSZoTnFNSRhKs17p4GSoqAvYyD2qFgqsBSlJzlqHdSDms4hNQrYfxByp3IK0BEx24oqLIqmEh4IcVlLDHFZQlnAIpdj0bFcCgr+3aGQnxQ6SGum4VraOKixWGotaTCWI9VWPR9cutR1KOPNUBJDVj9IXi2upq71kz4J4t6Lfo6/fqosXRvm21zGa7FpqDI/yk10W/uFnszOp6Ntcu1iVLqaTb84NYsEKtpikWOaJZ9PklhPiubXoYXUn61Y7HU5reFoGPSaiZoxJM7+5rZ4mN4m9jJXRG5Y07CrZo1YAKWsYFa3QXEyE4xU/pdlc6lgNlYac9P8Ap6S7ZZ7gbYqvdjZpGgjiXaorleX5Ux1Ps6nh/j3l/a/QNpunx2sYiiHSKkUh20ZDYN3+WjobAfhAZq4l5nTPR4sM41pEYkbPRttGUQ7jRS2uVbl1U2QRyYVnptmmdDeBTZjJcbRRH4aKtIwTvbxQaLdaMiiMMRT8XmtFTtBWiSMrTUg6es7cUYpb2DSfLTOTvU/NRG1C6hzuX8VM4O0bqgY0VbLbQvKk4Lp3O72+lPnKfJS1BOPw+c1TogPFHsUv1bh8u33+tOLCxIcdTf5qfMZBAblSlj3LlOnDd/IoORYyu7mffkRRCxF1xBlvPTSyE4hMrfutKiA5xsEZS35qGmRMbkzGh3jxjHsac245NhuHz/nRqxgcWKZdq9gV5gU0bT7olB0p3IoCuaHLQB+vdtqeswTt29TkY/WoO0jZPOFJqRinEbqGOzB5vRxH2JyXvo09nHHeyRuCyHPLdg0BOvBU7SfrUtdTpJCk69MoYioW+vUt1kDgO7g4T/em/H9CVTYVZ6hHawkXDfdP4+vuKg9V1drp5Nv3UX5M/wBWPk1F3l4c9TdVRs0zPksd1PidLQahe2FT3agPuYfSmOLzG8sq+/zD+lDP1qA3D2g5IX/etK2ZhwUDY+uAaboNBCwB1cynaxBIpBjlCCT5m/XH7U/DIu+TfneVPytmtllMJdZArJgY8+1AEgeL/qb+IvInkOdKtiQ77m4WO+8bv2IpsxqTswGYk/McYoo7cmSKPhbxs+fpB9xVP0F9m5F3iTYekjmQNpP7UzJkx4yX8bGNP8N9rh3fcPDAUtInWQ7ht2fN5oOQQzFtRFDsFXcSBjxWissimT8Xsv8ApTqW4LntuAz1HBf9KUnTIY3VWbzu8H6GqdEB5Gk60ddvLtyPIUuJTJ7sgX8K52CiioKHZ05YjNaMUXEBaONTsG8AkZx5/Wq5ILTFW+9Ii8Q6Rzyyg07JGhC+Fde/s1YiN8MZdu5I3+8TPIZqUxGbacICsD88bsnl/vS2EmRiKeISjdKfKV9vepCGPiEpEgZ33HKtjI/Q/wBaSYFj4kbNGFB/xNm7ORkCtpG5izjoRyD9M+D7CkMZvochiaRVSJuqQkY/h786kvhYrqy6QFlgDOCv/UTPMH6jwa3PbBCDbjankKcnBGR+1FLFPATsGItvUR2KH/aqW09C6aa2gJ4GjLBcOvFzG6nuMZpagbJD8su4PHt88+YqX4JjQpF/hHDn6dytaSz456RsYHI3Grcv6A+TrsatZjG8fGG/4hS/9cZoy50xbPUTC8mUmA2Sg+T2zWT6eI5kDPJsCnHnYfb9KOiAuLfhythM4BP4MnzTon6aM933tMhp7fHEliXqGBIV+n4qLtC6YRVLciDz5j2rRllgv50cY2MeQ9sc/wBjT9sEuoeGn+KhO1mOC6+AaGV+3RKt67JSBhJwZIuriIQefMMvinTJHG7xy9MUicnpvTFy4jZNr5zjsaOuoFMbROSnDbeDjmAa2zup5IxVaT0wCexUwB4pNrDI3rz/AEyDVZiGx7iNsPk8j7H3FW1baWM/dTb4CpGRULNZ7JmPvmsuaG9NIfiyrTTYlQbqwkjlchoxlD7/AMNO2NzcK0cZcqig7c+KkrC0VFBbqTzWSWJCS7GDKHGD9DRzhtJMB5pfQxelbi2jj2jio+Qymh4IOJczFx2Od9FxQPxgny4omwj++kKnd3z9RTZxO63Qp5lK6ALfEOrTPKS/ExzqbkBJThMdpyDQs9uBOHorcAud3SK0Y8PHaYi8vLTGoY1HzF/cbfet38XEWE/NKW50osCSM4YVi/eSqimmLCmtC3ke9jyKEOGAbHmkxMOJK+cZ5GsMoQuJfmTvQizhFJ96b8akHm2FvKsL/mxTU3+Em0jeedBzS9gzd6QZS/zVTSfRe9dh9tdZd+L8wFInb5yvSxoV5E4h2HsKHnnOaClpaYU9sdupdg6aWrGfudqleZ9qjHJPNqLiuF2jpCtj8NI4pvsZyaQ8kknGWJJtsXgtRsT78xLKW+nLBqKkkL+O3eg5robcKW357UL1KCW6J63y3KiN7K6jJdR2qL05ndVC/NUrbNmbr6aGJ2ui6eg6NATlz1Gk6yyS2SW6kfNvpdsrXDtwv8Id3rmfrH1Ps9Q3UFpL91EeGNvuO9dfwce62YPIvrRZJLUJmgp7TfmhfTN5d6j8/wAtW5dHldM11HC+jIr/ALKFf2D7WqAvdOBUlhXT7rTWRSGWoG/07pO0UpxobNbOV3Vq/MYqMMTIequh3un7CemoOfTlLml+gvZB20dG8gvVTklvw1O0UMu4k7vFC+wx3IrKzK1lCWckv7QSI9VSReHIRV0WTLtuqv65aFH4iitXjZGnxo4ckchom3kKOCpoJafTNa6nYxMttp6hnFmbdm6SKBhtJTI8v4TUdZgbwTVwhmhNjhfmxXPy/wCU/wBV7JxTZUbyQpMabikJNO34zO9IijK1ulLiWvY/HVt9OenDPtubsbU8JW/SfpxpCt3erhO6pXQbeNVXCrXH87z1P+XjO34P4/l/mZED29qAoGNqjsKLiixTyxcxtpcmQeYrgXkbfZ6CMaXoUpf8TVviEfKa3sLqKVwenqNL5MY9GJdMvmtPPvycU28eOVM/JkZokmA2h5SXICjuanlh4KKijsKjfTsXHvJJPwQD+pqcePJ6mq2tC3XYA485plxkh/moyRaGdTt6T3BzQbGSCOCXx81IfkuAKf2kHH7Vhj7lfFVsIYiyeS/NnFO477cHwHU1j8nG1unFaXnk4FU2QcwvIt8ydvrSUZcnevVmtxfKPzUSsQ5jaPr9aEFtA/INT6RMcBW3bKWYSM7PkI50nJBxVAugjB2gIce5Wn05L8xVv6GmVGCNrVqaTYRTYnYirCOFlwUbt4oLUpuGu9W6s86VPKUcGJjt/i5VGX82SQ1P4JIWm6fQVf6nttFj+Zxz/Sq9NcMcyM3c8y1OXUhyBnqoKQnIG6ilD4hShh5m6wzCmHKbQdwVs9ueaW8jSY/c+3KkRSNHdKUc7sEHb7kH3pgRp2dcD5WQnmvc596Rkgybh8/etrHJwg6rtUcs0qTZHkxNuXFRsg8gWOOQShkcAOoblvz2pDynr4p3Mc/zrRDQvsZQXTGeffIpwhpIeJt6UOOnsKBhGFjtKN4wTz7jHIUbxGKFMDaRnqbNB5/GFOzt3p+Ikxu7SBWHJU25z/wKGg0PxHhqJF2bs8g3mirNpDcyiEE71OfqKEtpHlfhq2GduZUDJorbn5WLc8A/p4pNMPQiYl9ybU2k9+/9KNsYonQjkjBSd/f+nvTXAJmxj73bnG7H7U8hfMiY6QMx7aBshpIl2uHYb3HLnim57derHzxn/wDAaJmVJlQs0bLt7r/X961EPujuG7kcDdjBNA6CQykLOkhVekKS3PwPc+/tSVKpeMXkESOeW7LYXyDjzUxbwpJE6OQ3MD+XY0i5sG+En2yBVwHl/wDV2/YVafRTpJjCMyKJVG6JwoYMe498+4qVitAjyuwZYJI/xeDn/X2qHsYpUgcO33SEkjxk1YNNkM1t9718NOQ+nb+dCqTegabSFW8R7N0Mg5c8gCpG3hEiIFKunM/pmkPAH+Yb128jnIJ9/wBayGYwFdw6h2dakrT7FVba6DDaicq+48gEx9O3P605w1cKVHFZcxyANzBHn96filjeZCsh4R7HHk+DikBGjJt5lO589Y8jwfrT+K+jM7CkhLqEZtzY7/6VHRb5J3RBv7nZnFTlnkpGFk3bAUL4x+lIurI8ZzgLz/D7U34m1tCPl10yG4QLjfv5HmfIFDWETJI6Z8kirJ8GhmBSToI/1qOktHgujG3Tnz9KnwNdsr599GosR3qzxfK5H7N7VPcX8o6SOZU571XpIGhkIWpyzlR1G/fuC8xT8ENbQrLe9MIitMOOF00i8tVe9gkbyGBH1oq3l2bdx7jlRUgSeLq6XzyNbV481OkY3lpMjIUAhAX2pMMLCRkVtyOKImgaPljbzyKfQYKCinD9MjyddEVND1ujDrFasWUPL45VMT6bLJK8uQkWMe7fypqbSF2rJbl3T8XVzo/8PS7SA+VNabAHKvjbndS0XuX6VwRT76c2VMTbceG96y3vP7OyJowrEnBarWPT3RHW1+o3DZPLiThn9WOM0uLSpDPIVkATHTz50/JqaPEZEI2juM1HHUyZWPvVv4p0UndBX9n8RXRyUlBwS/ykVr/w5ebDzib2IegpNWbszUpddlCYQ1XLF9l8cv0am0O6jkUSpjP46aewJk2RdUQ7yMe/6CtT6reXaFFB2ey0mG0v7hRs6FpTcN/qmGlSX7MfOnpbF34m760IVhn57uqpqy0idVxKwlb3LcqdngW3wl3ablPZ0GRTPibW2tFfIk9bK98FIZgGxtrUlo2d6A7geQUGjTqfwjlFHTk/MvPFER67DMpjLbaVwxvpsPla7SK3eR3G/Eo2fSoo5453Grbqq26w8RpDvft1VA2+nT3Fx90hZqyZcfekacVrW2PW0/DQbh1eBR2JnQnibW9qP03QoOCXuHPxAPNfAoPW9d0z0/FLd3UoiQDHuXPso96uPHrrkVWVP0Pep/VEPpz05I8rBJWQpBH5d64f6dtZtV1AyNJuXdk1AfaR6uuvUmrC7fMUCDhwxZ+Rfr9TU39nmofDrl67mJfHHZzq1ddHcfTsUNrbqigbgKtdpdh1ArmunaqHIKyCpm31bhnO6mxkQFY2Xh445lw1QupaP0kpSLHWI5FB3VMw3qSDqpqapCtVLOf6hprBjvFQF1pRy5xXX57W3uE7CoLUtGxkoKXWMOcn9nI7m02EhhQE1oOe0Ve9S0vDP01CSWDDPKlORyoqfwTVlWX4X6VlTiXyOA8PExperRIbAlh4omSMbyVprUyn9nHdWVU3SOOvZR9nWaIRaZHzNT0RrtBBMQoqKaSNSFNCJIKJi50LlP2WhD5d81cfR3pxrgreXcfR+FKH9HaE2q3nElH91j7n3NdPhiCII4htUDArj/kfN+NfHHs7X43web+S/Q1FCI1G/p9hTmR2QdVPJAd3VRiWbZFecq2z0aSQMgan1iJwWp7h7CUasflQBtmjIPahZpMtSpg34TTMkwjWmKWwG9DcjdJoG6mATv1Vuefvtpi0iN7f29uPmkkCU2Z0LdF79PWfwuiQB/8AFn++k/fsKNcUU4H4flHIftQ8wO2lU+wZ7ApEycsNtMuuFwoowqScUwq/+lhnNLY1ATqOvaO1Jx4b5qKeMZG3Na4Z58+9QLkAlSM7fPKnYoRsPV2olYii4YVtYxQojoGij/L0+9OpgKdxpbxkHOemmTkVehTsMTOe+2kzw8RcIer2piKQDBZqW8q+/wC60yY2JqzUUp2jaO1D6heptIY7Xpm5k5l0bdUWp48zmX5E705TxW2Av2ekGyXbC2w37Gox5s82J/z0q9maTkvQlAySZzzLKP2FWny7ZpjHxQ4SNnV0r7008mVwP9aQm0q+/FNcycK272O3GaNB6FHPCmO7avke5oVS2X59/wClKyefSNwzTqjh7H/Op+bnnFWQRJk7y+5XAG2syd/SentT8mfvJGXv2O7lWGXYq8IbcjmcdqohqSPegRpC2GPjBpa4UujYZ0Hg4505DACh2tvbaXxTdvF0ylOpaB0EkYmMtI3zPkHbS1j2Y3N048A+KxFA+7TNOzHt+JtoBKmlthI2hA+UFcnOfaikEkbyyL1eSKGiOxcZoqaFd8joPuuQz+tLbCCItrvFzdMMMn2HuaKvYpIIYp+JslcvGwH080DFGYN8DMV3jmM8sVKSMDYLBNneDvjP+oNA6SLe9gKSoSQ3S3cv70asR3BGPS/WD4JNORadGlyYJSG6R9MMRnlR0VuoKW8rbU6tr+U+hoXOynaG4YJVkMUCF94+8C/zou92iLhoOnBEg9wDnFOW8UsEkVyOSYKZz/MGnJoDDCNnz7i4+q9jU09dCnXZGpZHa6RdSTDPf2rEiePG35hnd7g0WqRxuoyGwO68jUmsUdwhuIm3OOUg84oVHIGsjQxpEpR1Td0udhDH3qVt7GN45kPVEchZF/Aw96jvhOBIpQdB5g1KWchPL5a044+mZcmT7QDDxrVzG6lPcNU1FIXtcb9qoQ/V3H6UqdRImGzuA5FqAhYgnd8tPnG5ZnrJyRYEaJypQ9J8NRU0O8l9p3VFW8g4SnPmpJZA6Pv6WxyPg1vxSmuzHTe+jUUQX5vFamijkbft6iO+aHibLvvYBkBrcV11lHPamqZ1oBtiLqLCrux+tNPIFmc56StEJxLjiRwwl6xdJuZExK0MTfxNuNV8dN/qickvbB4pyVHVtYVJ2MizqdpdpfahzpqQQyIzF7gDIKtyoKGfhvsUDdz/ABUaTxvsptUui0ngug3f4oGOo8qZkuxGmPlYcsVXZtSMZUZ6qYn1SNEI4m5j4XmaY/ISFrC2WU6m0aLv6M/Woa91aQXMpQ9MnioOS9u7oqkURVU8vT0VnPOfvZDSqz3a1IycMz3Qfe6iwXjrMisRghTUNeS3t4se0O6xggH9ambPR7ZOdwCz+C3MVORR29vtR1G1+SvRLFeRfs9E+SY/iinW+kX0ygtLtX2qcs9ATANxLNu/WpnirA/UA2OxX/eg4tTNu+JW+6J7t4pk+Pjn2Lea6XRtNCto5MS55/Kc5pD6SIuJvAZRz6fIrf8AakJUpLKGXcdpzRBvuGSWYOuKPhi+kDyv7CLFYI4gFRHT3WnHMSO4ikKZ5gfWo2e4jTiT2pCpjJ6qj59Yjmi7FcUTyTC0Uoqnsm/jXD4XCt5NbfUW2mNx1eOdVmTUcOCJNy04brjRdR2+aX/iPpDPg/smJLyHeBdIjOKp80amQxwjqLH9hUvY2k9/94gKRA9280c8Fnbwl06WpGSXlW2OhrH0iKh0kpiS6YsqePapP4yC0R5ImHbFRuq6vw1dEPS64IqMjR51HFJC+1ZL8iMPUmrH49Ze6Jh9QkeGQxdTkcq4v6z0H1PfXUl3egXKjPDSJuSD2ArreF5BDS8kHnzrLj8+5rkaq8KKnR5a1K1nScJMjxMD2cYq6+nVWOzAauy6noml6rFsvbSN/rjnVa1D7P1ijJ0Wbb7RvXSX5Gcq0+jF/gnje0VyK6kjXobbUhZ6q4wJWqBuorqxnMF7E8Tj81bwXUHNPm+tgOC6WOrbOXEqzabrCmI/edq5XDK0fmn4tZNpJhabGbQmsWzs1jrAmiO1uoVJ2OoSTZEtck0rV55JMp01b9K1GQHqrTGbZnrDouc+nw3a+Kgr/QGjUlBR+namjp1N1CpiG8WSKnLjQn9pOftpMm49FZXQd0J57RWVOCJzZ4D07VWJ2S0ZqsiSWvSaAWyWNjWSR/Wo/GnnyRj46Iv4elrBRZjraLWkgOlsaP0vT5b69htoRueQ0lWrp32Q6GJluNTlXzsjrL5Wb4cTs0+Nh+XIpZZNI0qPTbCO0hXsOZ9zRvAPtU2bTFKNoAua8dfKm6Z6qKUrUkIqNmneE+Q+6pE2w202Y8cqU0OVgj8zTEhTnRMgAoKQrk1JQToHmkUKdtR00o29Rp66k54qLump0gtjE8xz01N+gU+I9RKfwxRvJ/tVbk+Y1afsyP8A+/LpPe3P9CKfroVT6OhFTTcgBYD2ovHc+1APLsmkTHfmKy1pFY3swqCg/rQ3DGZNtHbAVpp0/KKBjVWgQgc+dNqgFFuoCmmz/FVFuhl8beo/pTLhz8h70QQpDjPmkFSHzU0C6GuGU+bqpK4JcKDup9R81NSbR/mpsQJqwSXl2oB5xxJA1FXrOib1HR71E2+JJGklO2IdzTZjsW66FTXDE8NBuasKlYxGv6k+5p2EJIpuUXaj8ox9PempIyVz2XPL60GS+9I1+PGltghVfcUy4UnHy/5qKkxkctzGtTriF9o6iOW7x9akse0A8NdhHP8AXdQ03fGTRWdjsGJbI9jypEil1OwNy/MaYmVoYiLDkrd+RNOLj7wqBu92PitvgKBn6kf7GlmL8eP0Dc6vZNCOHmaRHYbfdjyFOmM7AidWRSCOnNOIw2ke3mhb6IkZC3A4m4ndjCnzmsLr+HHNjyp2baVDqen+v1rEBBwuHz2pewhPEYrhieXNaIJDwmR9m7224JJ9q1EAeeertiifhjswzbcnePY0DovoFtBlzy6k54z7UUSzu7qu9ScnlyBNNLCI36gN3iiLMN94Fd9j8pB9R7igb2TY6YtiB3Q7eYHPzUifvLNEYDig/P8AnFBrMSqDAfGR1ZGM0XxiIMLjaDn3IpbWynTDUy5UMOsphnz4Hbl70c8Tcp87JUPfvnFRUN26SB2LP5O7yaldOuBnqwre7djnwaKUmJqmh9Ik4ckb4581Le9SMkZm4KbQJQ34mpMUfHRY+TY7HsfpRJDPEdx607H9KfEdGasgEdNSSQhkLIhw3PNMrC1vdSIrFVyanIlfjI7ZTPI7abuoxMoKgKxOP1IpqwrW0KeZ70wdEBhJUVuFQHO59qkd6dsWIm2MNrIaW8ZEj8iyDOH20/Hj62Iq/okrTbJEOe1xQN5AUmLt8ppVoJB520VIsk3ygbvdgQK1zj5SZnWmRyB0eiEuumQcULjvurV1aXMeE2YbxWtOjhgxLdRB85I3eKkw09Fuk1sEW6bjlMF1PY8wKsNpbQcpHkDylfKjFC3upx3VsYWHZgVPtio5NQRJCFfq8BedHPGH29gtOkWGe9VE6OlkqJfUZsh+J2zQE1xLI2xEf9W5U2to80myU1Ty0/4kmJS7FT6uXchTI+fy1q3hu7iTEQEXL8RqXtLCLhjtuDdqlIo4eM8e3hOB+xHvRxgq+6YLyqVqUVd9MkEyi6L9ecFu1F2dikMmGh257fWrJmKe34cpDrz2nNCPdtBF98nTnFN/w8S9gfNVLQwkMRxsX9/b6URxoIZOHL08umhLomH+8KwVD39qQbtLtXt2O3iL0n2aiTU9Faddkkk0BJjbk57HPKmNTtpRbzHjosUabz5qAiuGNvHunTioWSTd9OxrItY+Hc7W38j+9C8060wlhe9oLubgSJDwZGlynN/c02dQiF0YL0EYTnt8HzUdFqzvNIIulTnkgqM1ZpfjHPCKMgAPP+tZ6zaW0OnFt6ZKFYAssCfes7jbIzYxSoZxDNJG0nUgI6WyDVZiuCJCXO5fNaOrRjidtxrP8yXZoWDZPTXDIMbhuoZbol5NhquTamCcZoSbX4LMFpZ44seXIFK+Z0xs4Oi7xRu5w7d6Nt9RtLGfEpDbExnd5rkF79oNnk8K5kmb2hWoWb1fd3Dn4WARZ/HIdxo18vtT/wBhfBL6b/6O+SeqVht3CSD/ANPaq5eeqEuCI4ZQ3uRXK7d76+O+aZ5cc8MeVT2m27ZU/JWTyM+TWnRt8fwsa70X2xdJPvM7n92qVQ9PI1XtN3qVROpqmdzjm2FxWGdtbZpqUukF7a2Qfw0mFmPy0aj8vlpkwmIqmhiMv7U6pPdafPPG0YzSuC5+XHKnKBLtAGoadbatAYr2IN7N5Fc29RaFdaG5ODLZ+HXxXXoosHqpc9nFdW7RTAOhFacNVJmycWcFWZJFxmkfDAyZqX9f+lJ9Dne8sgWsz3HtVWs9S/PXQh8ltGZ9dMtFnM8ZXadtT0Oo8Nw6tVTtLxJl70YreatW5I4VIuNpqyZL7uqrPpOprIoG6uUrNgip/TdQECAtitOPM9iLwrR1OO7XYOdZVCj9TDYKytHzmb4Ty5xASaS8ZNI28zRlovV1V0DmkdJGwasWM1NXMcRSg1CioTQGsZr0T9ndgLX0pYpjqKhzXAeRr0F9mGpxaj6ehjyN8A2EVzvyMuoSNvhUppssnBG4U4YFNEmPHNaZKyH5a4lY0jqzbYLPAoWoqfudoqwTRkxVFTQEmsmTHp9GrFa+yGflk1GXPPJWpueEJndUTNGQTSlJpVkPdZC5b5qip+r5vmqUvyUfFRl5yIpkk2AuTzqS9KaiNK162uWP3RJjk/Q1HEbjUz6Q0uLVPUNnbTf4W4u31A54rRPfQqq0ts60vyPuoSeI71dTuxUpcwcPJX5aA/CRSMmPT0Kx39mPH90pU9xQqEDP61IxRZgPX0+Kj+FgtSnDXY6bT6NqefVSJojvp+GLOD7eacmUGrmNrsp330Rzx4+WkHHtRZjFCzEirU6BdAk0hHnbQk0wHmsv2IU7ahLq6YK9HDBZrVdQZUliQ/PUfbxy6lcw22SluOcgX2FAPO8kzyfyq0em7Uwacbhx97cHP6KO1FVcJ2FjhVWgqTGR+FRyAWm3UGiuHkgMaySEZI5tyONq1lR0ERdyoXKMDuoacB16h0+f1qQeIqwCfuKYcDa75G7x00aoPQAQ2SmdzCkkFDiXpw1GcPpL7q1tPWV6fc0aoBgfDzxCw78xWlDOuEy+B2z2o0xgoNw3U08bJkMTU5EBMEc2/enIhlyVA3eA1PuA+ef7UlF2Lhv1JoeRDSxAOC3y56qcQHmWbbkH8NKmK8JU3dySfpSzLiERMx4QO/HgE0LZNjcUewl8dGcZWpW3i6zsljfC8/B/rQix4JRqKiibepQ/Q0ttFNjj2ihVKq747nwa0sXPK/MaLt4zzLLt/wAtE8HpGw9Pn6VNbAd6B1tSVc7juPMhlpZsztUqPFSEMWVBdiuKm+DBcQCRNqT5wyKORHuKOcXITebiVf4U7QWG2iIoTy51OfCIkxDEMtINtjIx1Z702cIis2xNpI0ZH5alEaNzld1R2Nhwwp63kAk6m2rWnHGujPV7JCEnjkL0+Vrc8TEyGIblPM0wsqEuWbqFEW9xg9Tba0xC9MQ6ZHI2HIceak7TUuDlHG6I9xTxntbqKQXEYV/DrRdpDpsijbaLuApsYtP9WLq+u0AzXiJtNv4OaGfVpk37mOw981K621glmI7dEW63cgngfWqwdNnlnBlO9T29qmTnL1JUcaW2OvrjyYj3PLg8tgpxJriYkMoi5ct3M0faaThFO3qQ0dwI05sak47fdMt3K6SIX+zHkdOLI+1+3tUpYadFAXDIBy5P4NEXOEgByNm4EUk3YRB1dm5/pToxxPbFu6rpCk2QOElUbSeT05dRxpMXRk2kc6gbzUOl34mxXbKpT8WoLPE5eRFYLzqvln0F8dewt7pEcvzX65yOVIXUeNItwsmxhy9/2NQl1IJihik3ZXqHYoaCnnihR90p4+ey0p5mmMWLZPSC4Sb4iKcOoOcK2MftTE12JreUs7rLnkngioBbtjl3O5QO/tSDqacGTdKVbHLzmg+YNYSfXVYQAk5KunNXXx+xoKfUI555Tufme68jmq9POHIdCWcjnURqGsx2kTZmC4+Y5wBSqzP0OjAiyXN5FHI+yU8uYLd8+1R0mos7l2PVmuean6xs4wWW6jYD8r5NV68+0KTYRYwOx95OQq5wZ8vqRjrFj90dfuddkhxul6jTJ9TpAJDcyjb3JY1waf1HrN4+WuNn+QUwY7q7ffcyySt/GSaevAtd3egPnhr9ZOt639oemhTFbybz54a7qql166lPKxsf3mf/AGFVu20xm/DUrbaQT8wq3i8fH3XYyHlrpdDN1r+tX4Ia64KH8MI20Cmmyu2+Xe/nJ51aLbRAASSOVS9tpITntwuMGgrzIxrULQ+PFqu6ZUbHTzVgs7HpTctTsWlBCAiJyGTtFSVvpsW3qO1qwZvN5GvH46kD02JoTsb5DU9YyY5MmzHludKt9PXpCkM3mjHgYQ7F2Ng96wNu3s1rSWgywZnXpJqWhLkY2jlQelSXEyBFCKqD8K1KwxuF6COdHOProTVf2Lt8oo50fBKH54oWKPL4dumjYYwF6MU2IMuSkEph6fWPPKmolO/DGjIo/rWmJ2Y7rQpYsr/EKWkeR/FTqYpcQGacoRmdsDvLKK8tpILhQyOMEV5+9d+lZPT+quEU/CyHMZr0mic6gPXWiJrWgXEDKOMikxn6inQnPYvnt6Z5mile3Pep6x1BZEG6oeSE5IYbWBII+opcMZBprSaCluWWVJAea1HalqEgmESHFLs5GXAat3VujzcRqCHxYxptG47t9grK2sK7RWUzkhfA5MV5mnImNMOTk0qJiDXoDz5ubfTasaIMu/k1IK/lqEEpXXPsM0q6WS8v3JW3kAQCubaDod3rF7HFbxFkLAM9em/TumRaVpEFsi7diisHmZEp4o1+Nje+TJPgYTK028RHy0ZCw2Vh965rlNG1U0wIoDFQMgG01ITyJCh3GoS6nIfP4az5IQ7HTBLpA6moG9GyrFIMpmq9qp2Kax1GjbjvZX7wiQmomds0VPIzSFEpK2p/FQJ/Y3YGik+KtP2fAQ+qrPd5Dj+YqOhtcY3CnoTLZXSXEJ2PGQ6n6ijmtPZV/tOjsl0v3RqHkj+96KN0rUodVsIblD0uOoezDuK1OyxuTtrTllV2jDFOXoHUsEx8tCEHOCe+cUW8wLgL8xrTwFz1Uhxv0NV6BYoztHOiEjV/NY9u4xtbdmlqrJ5qKNdMjvYh4Nq1GXUio9SMxz8xqIvlL8ohuyaGtJdFw9+yH1CbpIqt6tex8AW8R3NnLGrP6htoYLZbdfvbyTufCCqidOkhmAdakzoZtaI+2tpbu7hgi5NI4T+ddLSBY0CIOlFAH6DlUF6as9+pGTG1YEL/ALnkKs/D38x8tJzt7Uj8HS2BGMVhiPejUjG0GskjGcLlcju1KS6NPIhZFCTDd0+9NTQq5XaKLMYNzw8dPcU9wRuJb5s1EG60RLw43hun3NNSRHJOKmJItudgoKSE79mTtNEmVvYESSquvzDxTRVB+47rRxjKfNQ8kZD1bZNg0S437fPY1tIu/OiDGRlF6qTFu5DNAyuQhYd/PbTyQbUc8t1ExJzBXqYUUkB/FUW2Ld6B7aLq7UesD9mG3NOW0ezG7LUXIGfHdlAwo9hRKNiaydm7dcqv8Hajfh1KE/jzn6EU1EuCtHQyFD0U7Hj37EVk0MxQLluXVRcUWzBQ9VPJE20FF6sVkUjHKfhrRGLQismxfHYNjCNT9vNG+Q8aitxQZfCKZadS0Z1Afp6iM1qnGxFWhElvDMv6efcUG9lGk8o4njpqYhs8cnkG2nZLO3Rd7SBFJxvam/Ftb0L+T6K49nLC+G6lPY0qT7kqHP7eaKukvTCeAUCITg7ckj6U5o1pHIQZm3bwetvegmNvSCd6W2R8ksgwIoizH83IUbaWdze7Q1yYk9kqwQ2lsnRKRz7fQ1tLAQfd8UK4GR/H9RT58d72xTzdaQIbJLVQix71xzOedP2wQkdG5EFOw3aTxOZcbkOM7sGh3mCO5VhtHMimqVPaA230x7ixpMe/050m/uIki6iExn5vr70NcyW0mbh5Ci7efOo66axSKT74SqV+tDV6RcxtmtSkzbxhG35fI28+Qpu3jvMl1QLy/GaasNQhJSC3XYuDmV/FPlppEI4yKxHfNZk1XZo4tdAB0x0ILne1Le+wi27iNeGxIKdyfrikSRx7JEa8Z3Qfi5CgZNXsbAYbho3krzNJdTj/ANh0w6/3DfguNCXllmed23k7CBio/UoBa3IeKzLxFf8AqnINVTXftKsbSWTM6ewGc1TNV+1K9ucppdsW9pJuQ/kKvjWRfpP/ACMU8f5MvV5Im875Cig8x7Cqjq3qvTbB5M3QbBOAG3N/IVQ72TW9ZY/H3croTzjB2r/IUuz9N9uQFWvHxR3lr/oYnkrqJ/7D9Q9fXc6GLT7YxJ7yHv8AsKrV9LqGrvm8neQDsvZR+wq6W3ptExuSpFdHjjPQoZfqtWvMwYf/ABoYvDy5F+7Ocw6I7DklGW2gvu6lrpEGlKNrrjl3o6HTY5HzEpVvak3+Wr6HR+NldsoFn6eJHy1K2+jdhiroumDOcEKKei07JMiJ1CsV+fVmqfFmUVq30zZiNk71JRacpwjbNyVNPZDr2sOwNbWExuAscf085NZqzU/Y6caRGppw4mGR/wD20dFaoWWNiG2f1o9IMmR1Yqx8czk+RR6xfD7HSFN2Pnfn+yihSdBPSA4bESKwQOffbyAA9zTltFFJ8qnl4qThTj21yXlI2rlRjlISaI06FkXYqFWI70yY7Qp5NbGLe2jt1d2gTceS7+f9KM4MskSoiwNjO4bQBTq5jyIcbicAt4FFrGefSFxz75rREpLQmr+wGJGgeSJNqKfmxUpbpGoATBlIPc4/lTZtWKjnt3in4bchOodQNMlaYqqTRpIV4QL5WiUXLlx4FLi63O6nkiOyiUr6EVf9mlHSpo63wBj3phVyoDDdRcKAKRTsc9mW66HVXOKxRiUilLyzurTHryfIp2loRthK1ki7q1F8opw8qcltCX0zz39pujrpXqWYoNsV0OIP181T+xrsf25afxNNsr1B1Rvg/vXGyrVJXWhyra2H2s1GP1pUPDkVK27DhYY0LkOa2NdY5ZrKe3J7rWVCHLnt+Z502YgGpbscmmzIK9EefEH56ldC05tSv0t16V/EfYVJelvSGoeoHDxR8K3/AO41dT0X0LZaVbkNKWdxgmkZb4rS9jsWN09v0Q9vrmlen7qz0yy2M24BitdhtsPCp9xXI9T9EaLC/EXicUNnOa6hoF0k+nQlG3KigVyalS97Og22vQWqsJDu+WlFg56jtpm5u+eEFBzh9u9jSnSXotL+x7VYFmtjsPUKp17cSxqUYVPm4lRTz6arus3iFCFHVSMj5dodj66H7PUFNoUdhuqIv4mnJFQc80gkBU+as+lslxCN52tSuPJaHJ8eyF/s/YcKOqi/gSEG4VYobNM5+amL0c8IKB4uPYaybIF41GRio69bC4qauQI1/iqv6hIRl3FLaGJhPpT1H/YmptHcE/BTnEn8B8NXSpJN6B0IdHGVK9iDXD51afmoIWpr036rm0OQW11maw9vMf6U+O1oXc7e0dSs95nkGOoCpKHJc7unAqK0XVLO+Zbi0mSWJxg4qdeeIoRTMcLRntsxY04WVNByDfPhR4oqKI8IBG6ay2GHkdv0FHU70ilWuxMVnHtBlXqqF9S3a2SBIoxv8VOzTBM1SPUt11kt1NSs2pnSGYU6rsj7RTJxLi4O53PemNQAdRtO3ZSjPi32e1RF7e4Q86VGuOh73stnpMK+nXsv4jIqfyGamlj846aqn2d3kcp1G3aX73okEfuOYJFXTh4Ss+SP22Ni9ToDK96YmG7lR0w2J1e9MbSZSPpSn/Q6KA+AN5dupqzh83o14yPlpmTB/hqtB8tgDjpwxocqd+VqRVSVk3fLQu3Zy96pF8gMxcyfm96F4Yy/4mNSLjOeVDOML1VCuQIV4hO3wKXDEAp/NRMUf0pSg5zgVEgXYmJCH6RRsNJjjBI20dDlFIx0mmzImrMQZajUiGKaiVS3ei7eRRkVoxxsy1Y2keG6hRaRtntS34ZGUPV7UpZj3/FWmMaQmrbC7bf+EbWByKxIc3kxc8KI52/r7UO92y7X/amp9SfYY16nJ7U7cpditN+iU3LDgburNOpf2UPEEsv3vgLzqHt7G4vVMl1KeQ+RKK/sy3EimJpFXblg/v7UyXb7SKan02SFtdcQqkR+c/PRphXau/LYzjdQiSQQRkNjZ2H0NOJqUZKRu3SG70+UktUxT79BMkkCREbtvPIoCSeFJN642+R9fNR97dsJHkc9IzULeanGIpBzVzypdZUg4xtk5JfBHJ4nfNOTayyIgSXdj8y1TDqLE9J6kyc0h9XBhcbjv9/FI+doesGyxXOpKEUrJu3s3JfFASatPHcsWlKMhxVTutVck7ZCqoDy9qhLz1HBB88o3e27nSHlp+jRGBfZ0P8AtJCr/ESllwSajU9SJBIqMqOvbLLzrlGretkjSQLMNvhFqsyeq9RuDi0jx/HJTIwZ8na6/wDpbrFHR3K99VRIXDTbfYVXtQ+0G2sd4Nyn0TOTXLItO1XVXD3lxIV9uwqwab6QihxJItVcYsX/AJL2/wDYbEXk/jP/AGEXv2g31xuTTraRsnlJNyH8hUJOmu6yx+MvJAh/AnSKvdpoltHjhRhqPWxVHYKAi1l/x+PH/wCKf+Wap8KqX70c/wBP9HfiYVYdO9Owx56asy2whKlvbOaU7b2IbIU/lrLk8/Lk9s1Y/Dxx6QFb6aI1wuFXzRyWsTqoITyOocsGkPE0YXYQ/InpNP2+Z0LvhMVkqqfezSpSQldPh24iY86z4eQbY8FsHlR9tDj+Nc9lo6e2DqdnUgwVDH3oVuiPSI1YYs4w7MPm504lq+yUsNqHlnxnNFSWkr/4Sncn4FbJA/4pSLLIruqu0Q5YVvIqKXsjpCMRCR+nZnsV5YIokiQLI6JIEc9s7sU/8JIdqIpLqN/zBjz/AEp2S3R/l6MfjU8yabONinaA5t5GxAEbyfOfamp49/5NxwSF8H2qVit88THW23nW3DcZSju2zOOwpqx7XYPPT6BLSEx82JRD3Ldj9FFPEvnKttbLcTb4HgZNKhhTbJJxQGQEkvzJoqGLEIdV2t+Iu+ef6UyJfpAVfe2JfCRbOvaewU0/bQObcyOXPcszVuIb0A3dRODUhbwhflCfTdTpjbEVekDQoNqu2Rz/AJUZbqZDgKfJ/YVinr6SevzT8I6emjmUJq3o3D97bDltY0RFCu0j8OKTCSkRdsbc9hTyklQRy50xJfYmqf0MJHwz7of6UXE3E+mKbdlTJalxryUqc5BzUXQFPaH1Q5JFPQYLtmkw5GOe7FYQd/I7aauuzO3voI7g86w42imVz+HnilpINvVR8kwGtBURxSnOaH3dqdQ5p0v6E1/ZVftZRD6Ok3D8a1w0wArXov1V8NNpwtLvG2bkK4p6n0SXR7r80D/KaKtctB498dsrywAHNQmuautkCifNU1eSlIX21VLqzF1vL/NTMcLe2DdNLSI3+3Zzz3VlEjQ0x3asp+oE/uQ8gJqZ9IenJ9d1JY1U8BDmQ1EcQk4969DfZxpMenenbf7sLPOMsa35L4ow445MkdLhjsrMW1vGESNcUm5WR1B5rU58Iuc4oW/j2JmsT39m1NFWvTmJ+L83iq1ofqWf0/qssV0S1nI38qsl/u3SH8Xiqdr1lx0fcdz1jvs0wujpX9t25iWXiDaafi1O3mXKyhq866hqOp6ceHxXMA7Ci9K9Ty91mP1FKWKpWybl9HfLm6ieI8xVXv5LeQmqPaeopbiYIrlqtdhPbSIOKeqqccvZafECmiDvnHTUpYLmJ9p20b8Alwg4Xy0XDYCFQiih+PTC5madPw0wx3LUglrHOuVNMRWgXIWpLTdOcHLHpqcG+geWuyB1Jbe3U8tzVV9QmhfJxV29QwIDhBVB1YKHes1xxZpx1tEHe3QCkLULNISxqQv8LUVMwXJpmJF09D2m6pd6VdC4sZjE47jwfoRXStC9e2t8qx3Z+GuvILdJ/Q1yCWQ55UzJJWl4VaE89ez0tpesI7lGbpftUhdXnRhTXl6z1u/02RXtLqRMHkhORV/0L7SGuFEeq2kkeB/jxc1pd4ckz/aLlxb6OmTXkp5scVXteI5Fj251D3Pqmyn/AMG5Rv3xUHqfqKHBDzx/+8Vjc1f6pM0zPDthF1qBGRmoee8M3LNRF7rtnuOblP8A0nNQt16hj2OIFkc4PPsK1YfCyP6F5M8L7PRP2eaAmnenxeuA97fKshP/AG4+6qP9TVlk5LWvTrK+iaYVG1TaQcv1jFE3Vs2RsBKd80GfF9oTjy99gTjPzU1DCEMn1NET8k6RuYUmLrTvWJ4+zVN9DMgUfMaEmw+QvnkKLfBk6jSIoScvQOW+hivQKqkQybjQkwUL36qlJvbFRN4paQmgpaCm9sHP4tvyihpFYv3otYW5c60686iWy3Y2i8u9PxRdNYq9qIi80yYFVZtExjaKIWNs9tze1bSNdmM0TEpT5T+9aYxmerGkjcnqjo2G0lc9MZomG4cYDY/WpHKSRb+IEYd6148Kf2ZqyMAOnToquy9J/fFNTSWlqsnxUpVgQAF5kk+AKIvNQlsZinKblkBTUZYwPJevd3WGnc/sn0FG5S6QKba2x2SFpH+6WSJT5duZ/bxRtnaRxk9O3l3pJmAV9xrS3oD9R6aKYldsjptaRJRXiQIUPSvvQs96hkk2tuUjkWqIurxDE+7ycgVEXWpiFd6g8+3OreTXRJx7J+5vYwqo+e5qMn1Bhyzuaq/NqEoIdm6qDkvs/Lndmk1bY+ceiem1d03x7j7MM1DXl+ZHfmKjXkdzIVO3HzVXvUHqK00tFzOrS8+ml6rJ1I1cY7ZYbm9MjiPi9Q7jsP0qB1T1LaWEcxa4DFO5+vsKoF96k1DUmaOyDxo2RvPemLH0/PdMDcEufrWifFmFyzPX+xXyu+sS2O6l6zv9SJjtUKRZoKCw1C/P3sj4Pgcqumm+lkjQHh1Y7TSYYtoA2++aDJ+Qw4VrFI7F4GXJ3lZRNO9K7MF1arTp2hRRplYqs9vbQAkxZZuxo1VUJhTtXudq1ys/5HJkOnh8KIXoh4bB4QBwjzHdaJiCxqAq9XuTRUwlhkyvWh8U5iN4881U5BJTIH09xWN269mtSp9A6tnL7qJt5VCni5/nSVtejujKCcbWptZVguXEo3IQwIYZ54odJlhyzE7zjp/mP0ptMbyWNDxcQP28ZI35BqQM6OY9wRVyU2dsVUyiNv6GljA/hwac2g/eIu1fIXxThjccpfBO3pFamxwlCtslycj6j/mrUlbHV2PmRsDwB35UZbs0iiGJzuLd88z7D9qGtIi+E5bNjHevfJ9/0omELHbmTYd238XvR8WC6H5oYzalHY8bceafgA8VqyEcjqIsojjlvOcH604nDcum8DpyOk4J5nx5pUXE4TyICq98bs0yI72LddaHVghiPcls8wOnp88zT1vn7zYUVufN+6U1biN9situ/wBf0Jo6VVjjkKDqCA9T55k4/pT1D9oTVfTNLFDsADb3zzOCAPoKZuvnQKRtdXST6EcxRbw7Ihy3NnvTnCxyVBy75bFGoF8l7I+2gd1fcnQQSU3fsRTdjKwRYlfcwLbXzklR2z9SKmolOcn5jyNROq25t5J5LchYptomP5HByrj/AEq2uK2RXt6ZIKCeJL835gOWPqKItwIwEzu3jP8A801os5mt97kI+CGH1FHGFypCDb/qKbHa2hFPT0zEiLo4WnkjPSM0iMlAofocHBpyUo8nUP050zpLYptjqKCCVI21vaoAK9+1Ymw8t/VSlVw5HzZ81BbYnb0nd1UuMDhuFfDJzH1rUwZFBU9j/OmDL5Y0ttSyu2g+GZXUbaUcHlQcMi/gomRhtUfiPemzXJdiqWn0P5GzvtalRAUJlgdjUQmQp3Gih7YuukO7uunUIyTQKzA4qH9a+o4PTuiSTuw4snKMVoh6EtN9Ezqclhf2E0U0iZAOD7GqVeRx67octo5DTx5Cv9RXKpNb1C+kPBlmbeeYSrd6Wu9StZlL2Vy0XnlTXDvVfY2NY+jm2rSTWV5JaXQ2So2KTb7O+au321aF8VDb6nYxtxcdVcVXWXgJjlLKwrRGN1Jnu1L0y/B4Md6yqH/b/wBayi+GgfmkM0S2F1rdrBj55BXpy0QQLDGvyogFcF+ymKOf1jAJV3YBIr0Gu0yEVqy99GXD0thBk6M1DahvfIT5amJFKRHcKBuSEw7kLWekaJZV54wUJeq9exk5Cjv5q1X8sG9w0gVart7CrqTE421luTTjeym6zp4mR0xu5VzO9ge0vHQHbzrskyAKQ5qjestMAIuYh0551MF6emTLG1tEXpstxbzJJ8y1f9Iu4bpQc9XtVe062SSxidfampGewn4sPjuKutUwUtLZ1vSrjgxLGzVOQyo56jXMtF9T2l2qjdtlHdGqxLqp4OU8UtrROn6L5aLGuPxMaNikdFP5arel6hvhhl9xRt5eHbnO1aF1ommB6/IS3eufatJiY1ZdV1KPa5LdVUfVLguSUrHfb6NWPpAN4u/zUVNFz70a0c0zYG5mPipWz9ONtEl6T/8A21q1ShdjJisnoqvwzzPshQu38NPpoEr87mURr7DmauXAWPMcShEHhaYMQAfcR+lC/Lr1Jonw590QUWm2tuo4UI3fnfmaauLdpCRzZqlLmVQ2FoJ5Dk1JyW3tjfjmVpELPp2/PKo+TRUk8VYZmx/DTZZkQnlzrVGa5XTEXhivaK9/Yoj50TDpUX4hUmZDkbfmray4z8y5pjz212xSwQvSO5fZTqQuvR9jE82+e0Bt5PcAfL/Srk85Hynp9q8+eh/UbaBrCl3/ALhPhJ/p7P8AtXdISXxuPelU2zPcKKHnMcmXZdrUJIAWyvTRnCXON1MTKAr7fmpNR/ZJoj3DpIRL0+Qaft5PHy0zNxJJBuHYUbCiFRvXbSJjb6Gu+uxifmvSaj+EMk1JSDO8fipjgSfiFDWPbLnJpAskewUM8eT3qQcFjhlrFhFCsZfyACg7+1OqBmiFiJzy6qc4IyPwqBzPk02MYFWMIGNFIDtPPppyKBSncq1D3twtqgQdcpPILTlPFbYpvb0EnAwOKOXmkJdNdZihJVD3k8kfSmbaxedePdHe57J4FHOI4IsL0vntTYlvtgNpDnDhSF48dx380L8Rs+U0m5mI+XwKibm6QL0nc3stG2kCpbJCS6UZ50Hc3LI8gU7aZhLPIqA+xrcgiRD8Q25yxJfdQPtbGpJPQDNP3O6hJBJIrOkZZRzJ8ChdY12w0zi5nQLtPNu1c+177TYUtzDYAzyfm7KKmPFeR6hbDrJMLdPRepEj3u9xcBeXZaqur+trDSojFAUluACuU5tXNLnV9Y1yT72dxH7J0rUrpPpocnkG5q0f4aMC3mr/AIQE5bzPWJf8sdu/VOsavG0dsBbxEkkrzY0nTfTckzcW4JkkPcvzNWvTtIhhTsFYdhip2K32c0CNlfw8iKy5fyChccS0bsXgOnyyvZA2GhJBhGADVY9O05Nh+RcUuKFuLhG3IPPvRTwu6SGJiqhcnHtXJy5qyPtnVx4ZhdCJI1j5KRy505bTCRXCndyHJvp7GsiiKbo3lQ55Hl2NEpasiuGUoueZ5cqQOGyqByGGWPYZxRCxtgI31HsfpW5opHeWR04ucuSpraNJJB0oJVJxnu0f0FBovZs3QBO4h+gDpHMmtcFJucXSwzyZ8/1pi64fMdash/ZxSoidv3zDbjPV/wDFTRZpGVJiWzu9vf8AQ0t5FnkMjn73PUfoP0pwlXt3EQ6txyW5YA+lPWYjinSR8xKPmPfZkHx7VSX0RvrYIqrBc9ZRmxklfIoxWWdy+dzj5g3Kg+BIFP4Vj7luwpMM7JcqFG5iMUaKZJo2NxmjLL279z+X9KXjYp6t7ZHNm+fn/wDgpcMSzTQjb97u+dnwP0p+6AdVjUFF3MDub5Go1L9gclvQpGUqXWPtzCMc4ohIwXJUcVwOpN2P5n3rUXO3cPsi8dP48e9F6XbhElRDwt5JP/NOiNsTVaBooDHb/wAQ8q+cj3FSNvG33oSXai8yPqawxSMmIm88z5dfYUuSEQrjaeYGOrsR3psxx7FuuXQuGGVCHijTvzH+4pxyqId5/FtOf65pUUp/MGY/7UQYxz+rcyDjtzJP+hpspa6E02n2BRFg8sU52xZJiP09jR9vFJxFKt3U5psoCux8bJOWO4505b7owqCTONwVvf2zUmdA09roLMYOfoM0xNFxIWDKG3gghuxouGVZFDk9xyApe0c91MaVIQqcvsgtKHAu7mGZUySCrA+4x/I1KTcVYjGVf6Gm7yJUcTvjaAQwHPp/+KeiZWXf+E8x1f6UqFxTlh1XJ8gW2uH5ho8SxnD7v6MKdnlVZeGH6cfN7E0qcJJJvc7enFR8kgORxC2MgbqXduVouVyeyVt5kKDZ4HPn3PvRRZimc5PkVB2jMDl5AzAY2UfkuFG8fpu5ipGVtdgXCTC5JQie6n2oKSUnP5qehZctvH7CkOm/BXHIc6jbrtALSYRp8bAg5p/paQnO7FCmVygC9Nbt2BOM+KdHS0hNb3sJhJfaWNZNOQek9NBccRxFFNLsYzezAZ2oO5rRE76QinrsIiYnJWqjrfpOLX9VW71i4LxR/wCHAvYVI6lrKRXkltaMHxyzS7MtNjj+aZNLekRS9bCNN07TdO2C0tIVx/DUzFdcPb9yNrnFNW9rGjrUlb2q7TuFdDDNfZlyUhFzZ2t/Fw5oEda459qv2JQalaTah6fXhXgBPD8PXdIbbYnTRULKMitsr7MtV9HzgvbK5sbqW2uopY5omKuvsayvdur/AGaentT1K4vJ7YcWZtzfrWUexfFHnT7HZI7f1PKHQMxiO012+FuZevPPoW7Fp6ntXz0lth/evQyYhgeRj0bcml5F2NxPoF1zXYbC2Jlb9E9zVJhh1zWYbq4vrgWMUjfd7vCUXpGnHXdWuNUu2K2cBPDDdqH9U647200doofHQp8k/SlaGkXdaJpoSTfqN3dznsFNQN1aLbjiWWoyK0feOWpdNG1qcreRHhSoAMPy5GmdQ0K8skbbsmeTmztSq0Nkr9vrvHneC7AWXwfem9QkE0MkbfLio/WtMcOHdTFKO3saBttVBXhXB6hyzSXC9yGrfphnp+4CRSQN8wNJ1ucJES1RiTG31YH8Jpv1VdKIcKe9HMbpAu9Sysz38kF6JYZGVgavXpz1WZVSO471RdO06S8kz+GrdZ6RHClM8msaXF+wfHi6fL6Oq+ntXSPk0g2dxW9Y9QrzCNXLTLcWj5hkNMz61Jn71TXPeOrWpNf6z2y03N891N36aNt41lxHEN745n2qo6FJda1fLa2akeXkPZV9zXSbS0gsbYW9uCfd27ufc1lz/wCR0/ZqwY/m7XoZtoILJejrnPd61c3MvP8ADmnXC78ZG6hppGz0/KKxbdds6UwoWkN9ezDME5VHzzpCvS+563eTttPPqqKmEjnqNOxxv2DRu4mMjsWNMqcinFDJnn1VtYwEyT05pyaQDTGHGc5HSBTRGQaeePmTmsXIH+oamJi2gWRcntTiKr8uS8qdJBJpaQgHw1Xy6K49mkiG0BRuro3oL1bwoo9K1Vgmzot53PIjwjH39qoCBQeomlP1bwy7voTQK2mSsSpaZ3w3a8wx6qVbQtOS6ybUrkOi+r7i0ijtrqM3NmgwCTiRPoD5FdC9P+pdNusJDfQ7nONjttbPsQaKXt9mK8VQui1JaxhBtzu8mtPEtIMjBTtrHmx4puloz7Y0gUSb8du9SMUSnxuqMeTOd1SNpOm0bzt5d6qEt6ZVN6EPAm/L45UBdTxxuRT2oXWT0npFRJlG81VJb0i439j0REjksCFoxVXiB3HSByoGKdETqPUKZub4dmNSEki6bYbdXClxGg3OfPtQlvCiXJkZtzDy1BrdrsAztamJtRVFIY9VXpPtkSetIsPxoTPam52SZ0CD5/Of9aqU+rKn4qjtQ9TxWUJeedIU93fbV/IvSIsf2W+SIPE++cK2M9XbFAPcWNrFIZjuYjls7g1yTW/tOi5pZcS4P5j0L/M1R9X9Y6vqKPGZ+BA/dIeWf1Pen4/Gy2961/8AQayxHt7/APh2X1N6/stJVo45IwSPkXm1c01z7SL66ytknDH55OZ/YVQW+tO2tvNdTCK3jLufArbHh45W77//AIZq8m29R0Kvry61CbiXU0k0p/M2aldI9PyTMGmTPnb7frU7ofp1LdBLc85PzeB9BVkt7ZYuUIrP5HnqFxxGvxvx7yPlkANN0qGFQWwW9hVksY1MZjXYqn/X9aFt4yJAFU9qkUb5mx37heVcPPlq32d/DhnGujahlXp/nS4TlSMFs8hzxS4m5EKSrc+x96dhgQEyP0qnhe9ZU9mjWhVtLsR8Z5ghdqgtnPbnWYleTCM+9zhR9T4pJiEcmNyMyJk7T/pW/iHfHPc3cH2xQNByPqcq9uz4Yt3+o8GiNswnMm1+ec+xxQsU5CGPk3E7ow5g+4NHrI4UPOpfh840dvI/Sq0i9sz4xsh3d1z8tLeV3mkcypC4/BtwCPfl3NCuAOI6tvTuSw7Z8H6GkqGuLO4CyvtjAcBj2FVogfxePkZ2qFJ6l5P/AL4NMzTIVXYeEkmSqHnjHI1uKWeNEilbL4yD7ilzBTgyyHc5z1D5F/aproi6E83cyLJwlRKMiYSGV06EIBOTnGBjBoS63JFGIgGbdniKc7/anjJcx2eVCImSZ02j5vc/SopKbYt1FwhQyBWPbf2H05eaZkgeBREmJeRfir5/T6U7btxkkk3eOW0Y66Mn4ZeKTG1vyL2GO/7NR8doHk0we2mdCpyN2fk8jHvUqpQfeJtaXvg9sfxe9DRQkK5fCqWBL+3Nu9H2wcLJHyWKRSC/4g31+lNxy/QF0KtlBZ3ZTtIPPyM/7VK20Bjt9qsXz4oTTYjaxcP8JAQvu5gc/HvR6zAQ7ywi4eY5lx5HY8vetMSkuzLkp76NW7byQoPP/T2p8xoSuxV3Y/Dy/bFJ4KDmQRzJGDzjakPLKkUJmKKznDFflDeP2NFrS7F736HDEqSMW886ywuDPErqp7HdzxginCUchH+YDf0nGDSIo1tZmdgV3t/3PJ9/pVPp9Fb2uxU25VJcjaAXG3t+gpcRWWIbW2Kev+dO3KnepcHdgnHblUasslo+yVOjd0nOKXd8X2XC5Lol4QETo7dgV7fpTu9p3IQgbB/M/T6UHhuXNWbmadeYgKmdrfkq1k/sVU97Q7xBu+XITO4e4oCKP4SZowTLE4JX3Aot9kmwdmz/AC+lDyOpzH+LcfoBSsld7LhfQ/tzD0Shmpl0MZYY3ZHf6+xraMyYxhcHn5rfFVInDvvf2bx+tC6TJ2gUxuJA8vL2p/ciLlB96fPtTEkK8YBmCZ55rUWX5Kdqjnj3pc7TLppoNhmWR+pT7Zz3panBk3+DQsWcry28zyoiQ4R93k1oxw2uxF0kxSSniB6RPMkMQkz1VFz6isblE6mFNRTtx0e4G5K144Zmqjb3r3FzhRtQdzQuv+qFtbb+z9N6rqTl0+KgvWXqKDTd8Vud1xJyVFoX0VpEnEN7endLJ+anJOfQOk+2WH0/pTrEDM33p5k1abSDK7M9QqJ+8jkASpaGN3KunS/mm440yVXRLW6yJt3fLUjaSNkhvl8UDbQXGF6gy1JJFuXL9LCujiTSMFtBq8tvOlEp3ztWmkJ2jdS+GHTDCtCM7HQwx3rKH4S+9ZRbK0eGIWe3vIpE+ZGBrvuoaok/ogXG4rviAytcBknXea6J6Z1I3Xoae24m54ZQf2zUyT1smOu9FxmvDaaDp+nrGYuIoMm3vzqZ0X09bWSm5uEDXD/m/BQcVi0/qe2kXqg+GDt+tW54yE6zuWkM0EZqSjZswozVav4nkJEQ+6Hc+9WiaFriaRGO1Ao3H2FReoQsqcRTtg7Ki9zSaWxs1ooWp2vH3h4tyVy/1Voz2kkk9uC0RP8AKu3ahFJmSJlCLGMtVO1aOKVZEYDafFKTcPY1yrWjlUUxniQv8yUJqBa6nVPw0dqsA066mj/Aea1G2jEuXrRP/sjPrb4snrApbxALyxRsV1vNRCZK0RE1Y7nb2zfFaWg+SQGhYtPfULpLeFd0shwK2oLV0P0NoyWtgdRuh/eLjlCPZPekZMqwS6G48fy1oL0TR7fRbAW1qNznnLJ5dqMeBi3V8p7Uacd1G1RSJI2k5Ma4rt2+VPs60SoXFAHDRFao25k4nyn9qmZ0xkLyXtQr2nPp+aimtBtEK8AfIwd3vTL2oCt+bwan/hgOSn9aYMDmIpy2gnnTFZWiEWEk5cbqadcEhhU86jbw2+YDnQslovMqAtGrQLlkG8ffntb3pCKR8hFSslrjMef0oZ4tj9IpivoBwAGEcbzy/bNL3HNERR/PubseeaRwjvJx086Llv2Bx0Nkdw/81pSkj5AFX+ZraphcrW+ET71NotIQ5GwDHbNDXMAlQvtox9wbLeK0/wD1P46ua12inOy3ejftBNpDHYeoHLRJyivO+B7Sf7NXTra+t7hFkSRJUI5FDkGvPTwrkfhwSfek2uoX2lsz6ddzWzZ5hD0/up5VoVcvRjyeP9o9HJPbpjbt3e7U096qq4XG2uGW/wBo+qQR7L21guW/OhMZoyL7T7R0/vFndxt/CyuKLhk+kZnCXtnVZroJF4qMe7AzXNpPtIsZOTRX306F/wCaBuvtFgBxb2dxJ9XcJ/zQ/DlfqSLivbOnSagEPeo651Ln0nqrll39oF9IpFvZW8f1d2c/7VBXnqbWrgYe/kRf/pgJ/pTI8TK/ekU8kSdbv9dS3BeWeOJR5dwKqmoev7KLIgWW6f6dK/zNc3JLkszEn3PM004rTj8GE/3exVZ3rpFj1P1tqt5lIXSzT2hGW/8AcarU0kk7GSZ3kc/jclj/AFrNtZitsRGNalaM1VVe2NkU3inzUpoeiS6k3EkJjtAebeW+i0VZJieVATjdvUgOlaVPqMv3fTED1SeBV70rTYrOHhwphfJ8k+5o+zso4oFjjCRxJyC0ekWzOzG3321xPK855Ol6O54ngKFt+xEMGFBY/WjEVPY8xWlUg5ZyWojyu3p991cqr2dWIUmuDlOnp54znlgUXEuyIhSdzjGBW1j4OCzZY8yn0ra5eGQ4/fOQKS6bHSka4IKjf0rnB5Vo5jkzEuFOUxupyORDI2zopdygjfenUwA+lCmwmjSTrGXimP7t4+opfBeSSQ26b4gCTQUkrwz+ze+Ae/60/blppMrjl3KcuXkkVbXWyvQ4Zld157V7AeBW+HJEjbGG5OZG7BNM71CkZOwMc8uxP19qVuGS7xjb5+n0qtBD8U8jrKeKUZ17Lja61mnxtNIUiHWh7K3LH1+lDmN405L96mcnPMg1ljPHayb3XevMFG9jVpIp+ugu9YC5McQfZnMe5uYz4o+ERzKsWw8V+XS3n2+ppueBbiS3t1xucdMm7lj8NPWZW3gXix9JkKZzV8ftg8utAckiwK8TE8z07TjOPenjI8/EdCVZM9CnOxR5+ooie3iRHkeMbdxATfjhse+P4aX/AGZKizIqlmjQ5fPgmrUteic0Nw3RnaaTiIrRgARKuAQeRIxR0MbPbyBF3s42dR5gjnkUhYraCYcFzzwOI6EDB7/sKkreNZEaeJdqo64H5MHA/Y0Uw2A6SEWl1EYUjuBswcZY9/H9Kk3jHER0YckIIY/zNDf2dGYVidTtQSde73bv+1Jt52ht0dyZVjOwdPMd8ZPtTo/XpiaafaJF4xJNGTJ1Dt9R5x9TS0u43FwJXEUsT4YNkh1PJTyoXir0RykM/clfGPING3NqkjnbNseSPmV/GM5FNT32hNf0xwtJHIdxDQbsK+ecf/IorgKd0W9WWQdSN5oS0luBxY5iFfHcYIcDzT8MkO3Esmxex8FCfNWqQtofPCdBJFnd2znAoO0EsEkltKrqxyUZuYkH0596LkZoNoaVZcY2lkww9uY5GgbxDIjITMmTnf8Ap5BBoMtJdkjvokI5OHCc5+kj9iPf60PMpkkdPneRf9f9qDt52K9wyFuZz39zjwKJt5y6y+IkYjvzx7ZpFZFa0w+Dns1by7olj5xMOT59xTi53nY+VP5hyJ9xSbhlO5uQUjkvtQlvNzMbHp9qRV66ZfHa2GwxuS4QOtPSZEiuRnpIJ/3ptDiQbv3DUq9k+47eTyqJrQun2PIOaunUu7vQF5CyTnDlvq3I0TZz7xhM7HHMUm/cyeesnnR6VSDtqhqJgYgjfMOxpcQBcbeps0i3U78ONtNPdpbrn5W507Hjb9iqsMkmjDuWxUbPevcLst8tz5v4oOSOS6frJSL28mijdRWtphQm0V0MWH7ZjvJ9IA2qZnjVuod3oLW9Yj063KcTe2OVRmu+qbe3WQW+HnPYCoPQILm9mN5qHW+elPAp+kl0KW2zWiaFd6nrMmp6grKpP3Yaul6bblE2SnavjbULNren2NnnUJkhxUHq3rtobZU0eMXDyHC0Shth8kkdHkmitYgXZERPLVHv6z0u1WQszy4/IM1VbPQtb1wpd6rcC0g28o5Tip+29JaVAu+41VFfyExinxDFVSJ/SfX+lGGB3EyLL8pIqe031RpV7DNIlyEWNsMH5EVVYfQlnOWksr4tEVzGnIgGgb/03c2hgEtmWXJ+KdflIrXKpIzUpbOqQssiLJFIGQ8xRJwFrkGl6/f6NEqWsBaAyYFu75OPpXS9F1iHUYOKnSw5MPY02WKqdEjg+9ZWtynnWVYJ4DcNuNWP0hqyWNzJA/8AhTJsaq67c6RxCCCtNa2tCk9PZ6W+z/UPiopDKQzRoEFXHLGIhun2LVxz7J9SEsiHsxTZJ+orrS4fnnf7msr6ejWntbGTCglkPzLIRu2nlyoPVpXj+7iXdKedSSrGDJ1BcjtQ7xujmSUdD9/4KBhplYuoWFo7sm6WQ4Aqp6xpwkaQIOtO5rol/wArkHlvIO3d2RfLGqNrGu6Lbi6/v3TCfw8zO3kik1DfobFpHMfWOmNLasWG2ePmPqKp9qAgFdZubvS9YhzFcokp7I/KqFr2jTabcktHtieqi2lxoNym+SAUP5aKt1oW3wpo6LHegoZDJfQNP/tLVbe2/ATlz7KO9dX2qSAg2og2KPYCqh9nVoeDc3jDueGtXy3hJUH8NcLzLd3x/o6njamdgTxnKxr+pp1bcfWn0j/vRFGcDOayo08yHW2B5sK1JBhT9amDb7eVJeEbQGqbZfMgpIDnqFMPCHTyuDnpqenhOyhHgwSMUSoJVshzCCTuoV4vnLe/mpqSL8tDTRdqvkXsh3UFT+WhzEApKgN7bjjFS7wr1nFDXkJCLtG6jVlNbI2ay5kIepFyfqaE4RRiWFTKwttBbqzTV0rFCjttaPsKJXspyRLxtsJpJVfo1GyRk4C9S4zSDCF5sOuiVg6ADGSp/KK1gYzRMi4JOBTGM5/NTFW0CMyHyudwoSdOklTuzRki4JwaQVOGye4xTIrQNLZAzRc+mgprcHPKpueEgmhpIiflFbseQyXBASQ/lpgpU1ND4ahXiFapyGSoI3h1rbRxi702Y6YrEuAdYxtpJip8rSdpq1QLQGUrRFFutSPp3QpdaumXqS0iwZ5fb2UfU0byzE8q9ALG6ekN+mtDbU5DcXAZbGM4J7GQ/lFX23gCIAiiNUHSijkBRi2sUUMcUSCOGMYRR4FOcNlB2nav8NcDyfMeev8AY7fi+IsS79iYoSVG09RouGNACMFm8c8UNEuCSvVRafKNrd+4rBTZ0YnQlsFwWHYYwtOxKZmwilmxyRedKMkZwQOrHUd3c0pMPyK7l5nAbbS9jNGoiuN7AhgOWD5pEy7H6W3MKdYNtU48HzntSSpeInHTVJlobSUor7W2v+lOPI0iZ+VRyNaVRy5jlnI24xTrgxqY/wAUic/oO4NX0WNORCnDdhucAgkA4U/X60qQwvj4fKMnnPek7UR8buKhUjLUKxeItsG6iRQfb7Qspc9JQ5pmcTW8/ClbHYq6EEc+xzTU5kjR/h5SyEAtj+fOm55i7nltQ9xVqeit7ZJ2Ewnmljmbrkz97nsfc/SmJLbhycPBVySCPAHvStBMZ1BSz71RGOOwP0oiaJjARudFOdo/1Aq9LRN96NLNmGSMBli+RTnmm3nUy5S6tJBM2xwcxfUnlih9NR0tCMKqQbpD5znp/lR1zAotRb7dzpI3NT3BGV/eiS6AfvQy5f4OWO6+dI24f8ZHIqf2qUhdf7MkAm6ekS8/YZXz5qO+IxCJZxsUfdtIvMBu3Mexp6KOGHTZnhUMqNzdD3U8uf6VF/sU112bIEZh2SF4JCOJFu/09qkjIsckc9vIHt5DiPb5HkftUY86zW8UUrBWBfb9fPcURZq1rNIETioeshMgBiO4q5a+gWv7Jm5jd7aeRoRuTJUo+cgVuwYOivFJ/ixn/wCcim7S6uFQxxAlicfJnn7ilqDLbkw8CVt3b5QQP96cmt7Qhp60xkh45FjtyJYnzg5wQf371JWiucR7niYcwcg0GbwJlJonTlyCNuxT3FCKOpFQN2bkKraT2intrQQWKfebS7g4O1sfzp5rmN42eV+ggxk7MkfQ48UHOsUuCsoVweUiMeR9j7imF2wzF4jtaRSOk+R9DS6ycSKFQeqLHbLHx43TmN+cgj6imJVik3xovNuSFnxz9seAaj3ZYJA6nc2OfuQfes4okifiuYlz2bmD/wDNZ3mT60H8bXex1e/SSixnq3e/tTxkQuRKSznJX2phTz+9HtuPn6H9qybDyDa3TmkVXXRf/wBJCKRBtPJ180MVCXUoXq58ivIc61bf4hTOFJomSPjGQIfk7/WrW7QFNSx6EdIoy6QOnNutx3oS257R8zD60/csBbDc3VmtGLG9GW77G7aJo1UJ8wpFyyBHkY9R7U3cz/Dq4Vvw7P1pmzgeeQG6BVAOSf8ANbMWHfSM9ZftmpJ5Zui3G5/J8CkxW+yTfOd7+7UZeXsFrbOFwtVTUPUKCGWSVhFEg71vx4lJlq3Q9qeqpHJIHPSOxrmHq31q88jafpTbnJwX9qh/U/rhrtJraxUsrnBeonQ9PnNuSsBZpDykrZGF62zPV96RZrCbT9JthLez8W4IyfJNERa/rF8cabaFLUEZ2DJpFp6CZNk97cFmcjCIuTXS9F9N6pb27wWojtrU4w7/ADGreNT7Cm2yjv6XmvzLc67P8Na+Axyxqx+nZbPSYdmkaJPKoHK5ZMmrbpvpG1hne51CeS+fwG+UVZrGGSLlCsfC8IvIirU7I6SKMdC17XLYPcRxtFMezybSn1xQJ9PapZXUlysU8M9qNkxZdyPH9fcV2Gxi5nqDp590NSkUalSHUbZAQQ1PxwtCKynCdIu7q0vZ7e0kkbht8RBOrkLs8riuh+mfWyFIrPVv7wtwC4lXsFPvUhrHpWGZ7aTTyLf4fcOH4dD3Wud/ELaxRJElpK0CyIE2FCT7ZNNScgtq0XX1boUFhbf2hp4eaAHeyK2SPqKrXpfWFsNWlkimk+CLgT/EcsZ8irZ6Kv21HSpLK4U8kwNzZyDXNfUEEtveyR28XxqwFkaCXkw/SrevaKX9M7rGwdA0bIUIyDWVzrQNeWPR7RHueEypgoTzX6VlTkgOLPJLk7q3mhzIc1tZK0Gc656IAt/SsdzF86SbzXV9OvUuoYpEPSVBFcd+zu6+K9N3lt+KPNWf7MNVJ+KsLiX71GzHXLm2slSzqcU8ctHSnkZFD/KucYVNzUm9mitbSee4bZFGpeR29q3FuK9J2MOf61UvtI1KARJYPdyRKYzM0UPN5CeSgU5ITso+va5qGszSRlpLTTrqRIY0bkSTzB9yAKqOGe0geGMtK7ziN9m4yZO1Qo9gKtunafdXV/ZxafHBtLyzxcY8VjkbTKT4APYVaprXS/RWlxy3U3xF5w+Gpb53A77B4WiJ7OXr6cv54BbRWkiNBIeMZRhifFJvZNRsEe11Cyml03tlxkp9QasupepdU1IyXGnyC2ijQSMWwwEWcbmPufw1EX/qHVI5iOLI0smSsEoXCJ7yfWlVLYyLUlIvYRazgxNvt35o9bimBqb1COG/V43hjtLrOSIm+6J/2NVm6jlsZjFMNrUpSq6Y3k12dk9Bkj07bA8sln/mau9oM/5a5/6bu0gs7aD2jUVd9Ll3piuFlx8rbOlOTUpD6x7L1zUgqA0PMpO0/izRf4Ru6cClrHroJ5NmzBt54pkwZPbqqUtl4kQ/SlrbAPmreF/RSzkPJbUxJamrBJbr2xQ0kBzigrC0FPkFeeA7j9KGe1XnuzuNWKSDnQV1DjxSnLRojLsgJLfv2X60I8BqwmA0LJEN1Vsar2QRg2Id1AzwZX+L3WrDPAO9CSWx9trVEw0yDMIRTuO5dtMGM7QWHiph7VS/UP3pmaARk8/oRRKiEPJGSlMGE7Sal+GQ+GFNG2YbxRq9FNEMY8oTSJFOzC/LUlNEUOzFDPF3LUybBaI6aEFTuNCSRkCpaROk8ummJIR3XyPNPjJoVUkNPEDQbxdxipp4GBoaaEba1RkM1wQ8kdMvHzqSmjoV4zg1pizLUgZQewpvGKKcUzIoAJNNmhLRqysZ7++itLRd80rYX2HuT9BXUrKyh0ywisbLmkfzSeZHPdjSfR/p3+xtLF1fDZqF2uWDd4ozzCfqe5qSOA52jb7VxvyHl86+OfSOp4PjaXOgLhYU7vmpSxkkljTx/hNOvBucvFl1CjPiudyOopSBTEyHCgrkUvA2czThUR4Ct1YyR7U5JzTiMR7D9qvbYQzwmQuNpXsTSJCXIyewpxI+kD5mzSVZN/XhVz3U1ZDFleFvyy5/FSlKyJ0/4u7kKY3Dr3Dv9exzW3TYc/Lzyu6r0iDz9LFGymVxJup22jJ9uEDzdewFMrGJ3BTLNjmPOaeRQCC52pnDHH+1UTfQlYo5d/G6dnakSQfDzsGG9HTKndWyAHyvWz5xu5YJpdtJJuEbSlthOEbmOfeoukQDeLpG3BYg48ViW3FdYlaNW2nJZ+RNSEkUYPDWVdiFivjkfFBxcSEtIYtsVWnor2ZY7BazIx2OSrr9cHtUlbzly6OXZ85jTuCD3ANO6cwmhIhVFaOJ8u3fmc/vWpLUHaYJQjD5g2egjzmr32QW6TQzxC3ieVghk3qeW0g+PapeHUILrZtk3K6Ll9uMOARzqPJdJIUugYmkBHEU5WQeM0giTN3FaEOkh6kT3Hlc9hRKtAtb9ktJbI8k4SYcKeNhIF9x7ZpFiZ7fZFLKdqIY5AqgiRD5Ipmx1UBIUlBR4zgSKM5Az3FGzxiSHKMJWQkL7lT/ALipyXtAP+mD3MDW8JSGTi2cnPfjn/XzTkUzpyaVwk6Yb2Psf2805Ddzx/3ZwqzpkZbBIXHy09Da7MGLiKjklSzALn9D7+aHf2ib0tMVDA0aAoBEu7k7PjHfmoo6WSaCYRW7yOpGQSBnd7VGGExyKGYcXmnV3H6+OdKhnuBG0cVy4z+Dzj9ar5NdMpzy7DJLiYTcV4gl0OTHxItJivX40g4mx+xc4IP6g0hFaQqkR2y4yu5uTn6fU03wN0hCA72UnhnlgjuGzQPJXtE4z6YYswt98akrns6nK04WFx1pN1DsV8frUWkvdGASLnyRqxWP3hZuvOCFHj3zSXk+icPslDCs2DvQc8M/ihL1WQ7FpKF9gfPTmirocRR1Flx3ahbVLZW9Mbty0kQDfKn+9GSRZt/m3Ohx+1NWkLJtHuaPMPDidM9QbFXjhtCbtJjVtGZJhtFHwxqN5+bfTUQMag56jRHFWOHHzMT281uw4THly7G5AkMi7fbJody91NsiHbufFPrZvO5kuG2/wLR8MaQQ9Kha34vH/sx3m/oDisFTMjne/v7UM8ghyM9RpzXtQ+EiBU7feqJqXqW6vibPRLc3d52yvyp9WNa5ST1In2t0AfaR6jtdKtDEsv3r1xHUtZ1bXX4GZBa5+RK7bF9kb3t1/aPqfUjcSv3ji5AVctA9LaL6fcJa2aNv8sua241OPtmenVdI4r6O+zrVr62kuEhHCx0u/Kut+kPQMNhAp1Kbe3covJass86wEhJQkX5FpM+pc+G0IeID3qqyhRj6CUWwspilrEFYDk+M0zc3e89XU/8Am5UJFxplk4OevxUppekh8GVevPPdS06p6QzUz2xy0uLl4hsiDL2ytTmmWokiJwd/kew961Z2qQq4Rdq78N+lHxKArhm28JjxPqD2x9K1Y4f2ZrtfRqGJeC/Lap5cuZfHmjlLHem7DZByvOmJFUHiN0+244AHtWizIR1oqdmBGOX0ampaEt7CJJccQspVRXNPtCQwXttc295DCk2RHbTICkrVfuIXLhCYnTOI2buKo32rFZvS8kiwh7qOQcPpyUNW2XJWPRV9MPUjXK//ALvYyFJbZnysn6UF651u6PrG/wDhY4+W0L9eVQmg30El7/aJjdLK0j3zbuwm+lUPVfUxm1+7v5pX3O5KjNVvSD1vs7vpNlZDTrf4u1/vBXMnV+I8zWVx2D1tqRiU/FP2rKVyC4nNSMk1rFbOcmtZrcYTo32PhjNqKfhKCt8Q6X6wtpXk4WSyZ+tQ32Z6wum6+BMdsUw2VY/tT0gyRfFxfKSCCtcjOuOfv7Ov47VYdL6Ow6Rfre2wO7c+KoXr6ZIPUkslvIVuvhQLqd+a28ecAr7tQX2fau8FvBG8hadFBw3kUb9pEjpqFrf2EPFW6iwS3yxsnlqfhtN6FZYcrZNehbK00fQbzVJdyLJzLvyYRjsD7E1UtfvJtZW7nbfK3w7yEQ4QRhmCgGVqsurag9n6C0k8eN5Z5RI0kvaRgN5qtanC3qO3lt0keGKSQQW9ur8zIWyxkGey0wV9Grb0td3GoajbSxR28USwp8Sl2ZwgA3BMVb7b05a2SpbJCsruvVJNhmP1Y1YtP0qLRdIFvYKwaNCRIoDZI7lvemtSVo7CQbkhllXZGN3SSeeQfBxS29hytFImtbO6L21pZQvhyC+wBQPzVVvV3pGK+hL6Y3VGeQbz+ldXTTEjtFDqFihi3sif9RqAurOGO0E8pO5+yIMkn2A+lIaae0PlprTOMaXfTw3IglV0lTkQ1dQ9OTM8YLNtpnWNCtbh0l2hZcdL4wah5Li50pyJYzsHaReYrHkxrex010dOtDG6jeaJkVNp2v01yb/xpw1wrVIWGv319CQq7GzyLNQOV/RNnRrG6WGLY0nY1JJdxPjnXK7nUb+3XiYV/fbUrYerTtTdDv5dqk6XRT2dCeRfwmmiy+9Vux1mWZOJNCUYnmasERjkiX70Ovg9jUUKvRXJyYm0yEUPcwZeieCySF0YN9KVCeJNhgVYUp4N9MZOXXaI6a3xQJgzIRjtVimiXbhKEW2+8G760i/H76Hx5HRBvbjOfahJIDvf8Xse1Waa2VFPKhJIKzVic9GnHnTK8bf8qndUdNbMV6erOask8JJoR4NnNR1f0pejROQr0lthCW+Y02Yl2Hlub3qcmgHbHjNBmEDO2p2HyIWSFXQhh5xQxgwpqbMAcnd8opmSAR52juKvbReyDeBSScbqGeLb83y1OLCQcLQ1zG3f8WfwqKKbYLISaHBwwKsPrQs8GPPz9xU1JGpIVf8A7uVATKTnnWjHkYqpRB3MX5TQbripqZDk0DJDnO2tuO+jLcETMv5asH2f6ONS1n4m4TdaWWJGDdnf8C1HG0eZ0jiUvLIwRUXuSeQFdb0XSI9B0dLNdry83lf87nuf08Cr8jyVix9e2Lx4edaG7os8hkmO5z+agnLH+GjpFLv/ABUgwH3rz222duEpQEobJf8AF70peZ6qLeFEPbdQ8itsw3y5o0g9jUknUeZrCVbfzCZ8eKyRzkBj9aTM5K5XG6jSINGUYx+HPOkOqyKD7ZzSzuC55NSVYqpGdqnnmjRY307yfm5Y9qxVCbuKdzAcvqDW8gnLEU4sTsW2dShN+FNTsgKcFsb9y0cnTE7uNuRyoWJWdHdm7U/IwJysY+8UDl7ioytinkBTHUvPmc1kJEaSHZ1/9MqeX7isiB2dCDcjZL5yT7ZFETRo5EkXSpOCmfkY/wC1CRP6N4cRScaPYrpmPcfINZFAhPDYnYRlXomKW3eQxTkO23AfOMGsWEQupt5cMO45nBFUWR6ZjToTdzz7/tU1YSB5H2dTmE7huxj+ftQ15DDxF3SjnzbhKcA0qLT1eSPgsApcpvY4Wov9im9rsdU291bETK+4LykU4PKhXjvdsXFI3JkK+AAR55ii7O+mtJ5klQqp5cNcEEfvRM8EQUGFtyOM8Td29gw9zU3tFb0RyGZ0ugpESOucLz7Gi4jLIsEaSl5dpIDeD7ZrEjnhnkjiUrODj9AfHsayeMR5CsEcNzHj9QaDfXZOvozjOhd1XZLGck/UVIQ31q7n4uF5GkGTJnmhP+oqOmiSdg6rwl7Hc2QD9a2kexBsPVu5GhdufRGlS7JYhYcmJ0dN3MxNzBHPdg05DK8shKZebm+U9x5oSE7G2OuxsdhyJrOIxco53b/PYg0DyFaDHmzHnidm5j6+9beYyQuHLs7tz9qQgdChykqFP2/T9RSzGxRxk9qp0wG0Khg+8yoDMBz54/pTc6iG6PCyy/xcqJjzxByG2lzR5kxjxUmeQDvQ1DFyHIfQ1J8NeDhh1Y5Uizg37RRm3CY+VK04sLa2ZMmZbGEHlqKJyuWPcc/2ppTxpuHCvYf/AITRkKxwTIXG9sHl4Fb8PjmPJmGYoZJnBboT3aiZNsb4RQtburuMKdx6qhJ9QCb9p3MDW1Y5j0ZXVWWBbmMOB+Ko/UNSWF+/6BapGuetILSQQREy3D8ljTvVh9G6bdXX981Ifev2HhKbO6ekC5UrbGH0y91m64moZitfEa9z+tWPSNNtLKEwWtukKj8q4zU/bWaDIxupRjxE6cLcg7nzWvHi4oTV7Iu6/wAII/T9ajr20Wd13A8hyRWqybUO1GXcp7UJ8GDO77qupZU0VqbT5Zk2SqFTPZaJt9OO/ewP6LU/Fpzu5LMdvvRKWsvWnLl+VR/M1Sxbe2E8mloEsII0Vy4ESgcv/n61LJAwdeEfw8x3358mtmNktz0orIe5OEH+5FLM8fBCOUhUZ5Oc5P6itEQkIq2xxIwXXcGXDdtval8QmVw5HMnCM2Dj2plVEhIYdPgNyx+n1pE7BFj3qYlO5Cj9W/658U0UFPII4VSYpt8blyP3oC6DQ4dG2oT/AIfdDSVvlRBuXa/bCtleXcUO9xDA7iInhEn9Km0y0tDV1OoU7cxSj68q5p9sXqNbfRBbrLsuJCCatWt6iLeF49250b7t/JFcC+1FLgSSXl65ZnPTWe8qT4j4xulyK8dcvJkFkkxS3lkBZF80L670Y6XNbyKemZaiNIeSS7WVx55VbPXeow6lDZQRdTwjqNJ3ayod+rxMo0ckwQDiNWVKJaDYKytXNGbgwJ5CXNJOa2TzNZnFbDGYjMhBU7WFdV9LeoYdf0Y6ZqH/AJhFwPrXKSaXbXMtrOs8LFHQ8itZ8+FZZ0PwZnirZ1ueL+zpra/xsSDCEe4qy+p7NNV9NyJEd8Eib12mqxoF6/qT0deSTL97ByNSP2f6tw1fRNQPcb7ct/pXJ3UV/ujrfrc/7MI0u4vLj0HbfCxo15ps5haN0Bwp886K9FGxX1VHBEfiLx4pHmnRiRFjtj3PuaG1AppN7cCUH4C8QwXA+h7N+orXoSeWw19LNYIYYEThl1POTPZs1vx2rnaMVY3D0zq01qskThR/iHnt5h8bj79x5pie3PQLcJLkfJtDJKSeeM9sUuRl4hRVCp5KNzJ9yDSX2cNy8gFvuPE2g7fPcd1P1qA7YJlj8Rubezyf4UuVU7fYjsKEvESO8d5SnNSVgm7bermko5AmpRJWNgrtGYXGcI03Tuz2D+xHihrxWjdyuxGkfhgSruU4HbI5bR70IRB3to54sVuWbe3PdhuHn8v0qGktTIeGvSpBwC28uB5J7CrbdQHl8UskUUGPnbeCCcFgy+T4pw2HDnndiivIpfqPPlyAX3FLqNhzejjfqf0k6Ti5skw4OWj96H0i8eBwjghhyIauuXmmqIANr7d2zsRk/v5NVXXtCtp/lk2XGTwyv096TUNDFSYi0nidRvO5TSre0iSSSRKgvg77TjmYB0H40OaMhv8AKfNiluETbRa7C6iRCHNFu7OmUkKe1Us3jRsXbqQ/0qQsdT3qsjk8uVU5ReyyKZAuGmepK21KeMndHvTGB71AW17HIS+7pxRdvdpzKn9KDjr0XvfssiXqFRuZE9x5ou3YTRcRQdng1BwtnZvA3eaNICbeFLs59s1emVtB7hXoKRRvk207aHiI4zucZwF80j8RD8mHek3j2tjMd6YMYB+KhJoe4z1VJvzQba1wSn8TVlrCaZzEJJb4i6vmoOaDCkY6vBqfnj2nFASRgKSoNZ6jTNMZNkDJHzctTDxH5/epmSMGmHgA557dqXocrIiSNh8oH/qNCXUWVFSskYTlihLmM98VC+RCTrnO4UFJF9KnJ4QDQckA3PRy2im0Qs8H5aBkjqxXUQ2Hb8tRvw7SSLHEDLLIwCovck+KfFv0JrRI/ZzZRvr8l7MNy2cZeNPeRulavM6u7l3O5/Zew+la9Menk0SzkMpDXkmOK/hMfhFPXgJJ2Aqv9aT5V8mkF4897I51BVzmkYzyztxRMilDhR28NTB+V3rIjcgaQKMjJ3UxJj8Q8fhNGmMhXG6mIowJB+Lwf3o0ERzghDvPVnl9abccQ5Ujsfp2o14kCkKd3fFDcLKHYd1Gi9jJLBR+GtTR9nx1Z5U46jeOle1JWPuXJ2c8/SoTYO/PI/lWIXgkPCDROPFKJHZW/UYpJB9qvZNiUDFWfO3vRHDDrjd96QMdOBn2pPD2c8Hf7MfFPFpCmIZe/wCbkapso0s0qHeshR4SNvgjFKSVTuCdX+b61uRTIubgb3I+elpb7GUMOvFA2GjLGMPMySoWZwUU5xhjRltsRUMLukqIUb2NOIA0JRgOEMn9/rQzwNGu+1lPbJHYihbK9+x8hAjpgs+AYju+vPNbfeCDgNEfwMeRPvWQzwXBQT/N2kHy/uCKIVRIXt7jP8JXwaovYiLgySd34XZh2Iz5H0p+2gndCIm3NIhAHg4ptUDuqIS+FOTt8/8AFLfa8UhUv2D9IPM9jQclspgkzNsOyMLKDnO/v9ce9F2mZFIXq3gjZ5NMyRJIqFZenzyORW7cqk771DJgjr7j6/rVKiN9DymN1HP5ARzyOdaUBFf73qPcKM/vmnLdSJBtlIXsxT2pzgMxBUd6F7K5I3bosjqFXa3YnPejHiM5JaY7/wAJbyB4rdtahH77vcUY8OT5FFwehNZAeGNoH6Sdp+lSK2+IunrYeVPinktg6oG8UZbRKFcN7cv1p+Px2+mZMmcAt4MvmlTRZnc+1H8o5CaTFA8/yDp962YvH60Zbzv2D8QRoPzU7DayXX+OxRPZe5o6KwjjOW+b3atzXcVqjbStb8eBT/IyVlb9DRMFvEY4gAgoC6v1S2c47eaAutXSSaQIwXAOXYcq5x6u9a2+nRSo02+Xwo7mmJ7epBU9botV76hjhyZW6hzzmua+ofXRmnay0cmaaQ4yO1c+1nX9Q1mQiVykRPKMV1L7FPQ1xO819dWg3HAildvkrQvH4Llfb/or5N9IuHoH0FDavDqF3K1zeyAOxauxWFlw0+9iG3wPakaVpiQKqKNre9TBY8PezLyrTjx67ZnyXvpA/AROSApmmJpHjRue3PYU/c3nblu5fhoWKGS4cyGQbaY9ekLX9sHM00nQvz9uledat4tkhDy+Mjnz9j+9SUNmmzoBdXPvilqCJAUKNhs42Ab1PLz2waih72y3a1pCFJDDflWQkBF7n3NFKpO99wZUGQFwVK02YlSGXYfLDer4/dqb4whiAl4iRcQ+cj9QR2FMS0Lb36CpGYKCiuqHz83fwKGklto2lEqjdMdjbl9vzGtTFQhkyVYEkHPJz9SPBqLnu4bcSRyx/eyjiCISZgl/fwQKvZSQ7c3ggmNpdXGxUIMLuDz/AFPuKXeTXOzEUqLcci0i81kx4oC8um28NZCivl4+KFbI8pzP8qiLy8igtpRD905/I+U9wwodhpBtzOx4piHCVDvkjbwfcVXfUPqm20W0uLi6mCwfOAff2FJ1jXTBpzO6Ga4RPwdzXn7WNSuPXnqaCNEkSKLkIm96U7S2xk42df8As8nvPV9zcanfgpAWIhj9lqG+1rSxqWq29kg+6gG+SurejdKh0L0+kGBvCVHvYWUMkt3qADNI3LdXNu3vkb4hNcTzVrlj/ZKZ4RT8tQtsJZjlvmNXr7W7pbj1IsCDaqDtQ2gaSkiAsK6GJccap/ZiyPlk4r6I6LTW4a1lX1NLXaOVZSuTG8UcRIy1bKkc6xwVJpKg11zkG81h51lK7VRDoH2Q6gEvL3S5Ttiu0yv6ipT1nYSWmn215bHbdWclcz029lsL+C7hO14WBFdxQ2/qHS4buLG24j5/RhXK8qPjv5F9nV8PIrjg/oh731RY+ofSvEHReouGT61SNE166tbp7e+48SEBYpGyNhByAaO0UL6b9b8C6hDWt3lMt+Bq6Hf6Db6lETtTn2pc2sL2vTGuXlWn9F00PVE1PTYZ9zM20ZRk7H9alDG0yOU3o4/GpBYfz+YVy7RFv/Tl0DEXe17NEzcsfSui2N1DfwiVJAfY9ylaIyTa6EVDh9hRVoeIG6OkGQqu9MnyUPanFwkblZEZSTIzxREq/sJB4oMy7CpWMLs7hHw2PP6D6UQkmULuUZ3JxIsmwyfrjkeXaiANxAIk1xMpRxzkltMukhPL5fpS3jcHFkRMojBIRQ3Hxu59XNCDSlKvMjxGTihv8T5XBwQAy+QKavWMlrKFl6Nq8S4iXmCGyyn9ahAO8C2sFw9vJueGEjpPnvk5PNudc89Va7BHe2umaRqliuIFElyxLdZPZQM86u/qrUxpej6jcube4yWhjER4WJH5YO7xXL7COLg6RPDb6ilqElM9xxEVOPCC2E9kQnvUmN9st1orvxNwvHdr3VHR8lZJegcm59z3x4ou21ET7RzW4f8A6aoalPTOkz3V5p3CgjuHS3kk49xc70gk3HdKqj5sn5KuNzYaJ6Y0SS7+8Zk3CPcfvriUdyef150FwmXNMo9y9zCqpLFIi557lI5UZp+oRvvC9OKzUtc1O7uZXtTHDFGzII4gsuAOWZD9X7VDxXHHMDtJH8RdLJMByTYqnHXjyaU8T0GqROPdSKXMSEoe5WjtN1XY/fp/0NV6z+KuoeJBDM8XuiEitPcJC7xNFsc/N4NJcNB8jothqod/m6qklu0chM9Rrk0WovbzdTFl8GpW09RbFBY9OaHTJs6clyYYgN3alyTGNeJDJuZxzD+aqVjqgdJOfUP96l7a4aRCWkZ28ULRaJywnSefEUm5FGerlUpImcbRVdimMdykiHrxzo251LYR1FlI5+4pfFJdhbbfQVOAThaFkjzy+aikYSQq+4LnsK2Y8ZOaTWLfY2MmiNkiO3GeqhZIxy5nlUnMF96FkWkVjHxkIi5XvQMkbbSWPapyZVKkVGXI5j9aU4GrIRrqChNDvDUi6KCUU0M+AcVcwR2R1zHhO1WL0JofBV9UuF6yCIB7Dy1Q1ynSQ3So811O2hURJGnyhAB+mK0YY29icuTS0Rki9AH1NBzRAq+5R/6qmpogOX1oG5jDLj8NY80PY/Da0QrxgJJ+YYpiSPp71JPF1n9KGKkKduGrMkbVYCYcpihpFOTz+hqQcMhzgN/6qYkwFq9hqiN4Y+8/Sh+2/bUi5Uknae3KmHhOzPzUSaJyI+RcnOTTMme7YOfNHvE5+Ubs0w8ZCuM4wavZfIAIKO5dWb22mnreJ55ljXqd+QHuTTvDUHvTvIJ2DYNVsnIH+FmzLHtIZO49qdt4Okh26s86ecHs6hEfxTvDczEK2/I/Eu2hbCVGZBU9toFEyGGfTYg+9byFsK69nT2b9KFiVS6lRuINPYHDfZjfu/EeWKHk0RvYtVSTMhiG8j8J7mnbeQxlI3jDoM/rzplGGQEBXnk86e42OFtG1hnL99/PNDvZNiZ7VEP3Q3MScFj2FK4bbAVkKtTzgneFxyPzr5H1pZXpTaNrYIYL2qmiuQxDGnEJfcyEc9h50shlncM3Tz/kfNGxKheIvnaO/g0ueDiSS7cpF3HvVa2infYNDbqWAUhlz+GlSWmJ32HcueW6jIbYw45mnni66ihiqygSW3BdQwo63jV2ITyeRaiorYOmzPSPNZDDscGtEYmZ6zDsNsNpTHV70vhKHziiFUcLLMF9hSCwC4rTOAz1mCLcqF6vlFKRjI52DdQsUUk0mMHb7f8ANTdvEtuF5Ct2HDv2ZcmQFh09ppMy/wAqOULClNz3ke3CsFqBvdYWEvukDY81pXHGuhH7WTN7dxmPYx2tVB9Va7b2Amku5QIk7VCa/wCuo45JhaD4ifsEXsKpz21xr5a41MyGXPLyg/alXfLuvQ/Hi0RHqP1xf6gZIrHdbwnlu/GaqdnYzX94IsO8sh5HuSa67o/2fx3VuZJ0YJzINuhZnxVr0HQ5tNSWTTdFkiXBBnEWblO/Nt3I/oK2YWtfoheTp9sqnof7LfhJkv8A1Q0FrAjZVJZBXctI1LQrSGSO3vrZVh5SbjjFUO6sp9ximhMsu/PHmgIMZPaKVzlct4I7VFkLBxo9Tt47Sz454oZ1ZID5OVJMox/I0+Za7M9NNaO3215Z3ED/AA9xHKvur5pLznA5oyjkefI581xizlaO3u3insooLd2drZ2b5GOwcV+53k9J8eambTX59Lt7i2XgxRQFZIP7QueyZw8UpHZwTypy2xLSR1FI98kgxIjIe6nIP1okxCNzzCxY6k29j+YVEaRfi+ebhNHsjJ3RMcsinmGBHzIalreZo4j1CXJLw7m57TyKn9KNSLbHXQSb0YhvJTwc8t1I7wyFpSyhXRpAByx450t5DIriLZLKhIG3/pn6igJJcvJJwTc4OcK21gxHYiiKQ9NcPxPlLpgFpIeThsc9y/loS5kMcmbdo+KSfvU/w3xnoK+5pszrNtna5Iy+xZ05MeZzG1R0moPG9wLiEQsXP3Sc0kxnBVvD0LYSQTJdxhxJxDavMcZ+aInq5H2qH1aOa3ec7I1yC/8ACT/waEvbrZNDLagKmH+Ij8yc+RI9xQHqLVYbDTXne4ESEYy3n6Y96XVdDJnsbfVo5kt5Ft0RxGUlif8A0WgZ7t7pfh7BC7lu3hBTGj2t56jfohkht/8A7pP+K6DYaRZenrAvNs3gczWO87a1JrjEpfZW5NHjtdKnuNQuhEwjLl/Ccq5t9kXpwLdSapdEFpHaUmpH7YLzVdXudP0+0Dw6bcMXf3cCrT6Y0a/l0tLayi4MW0AyOuKyNvXT9mlJb2/o1qHq8WM/DxxZ5n2RpQPqaeayuYdR1e5RkSImOJewY1K3+jWGiwy8UiW4LB5J378q5D6715tf1l3Q7bWEbIxTPFwPNWn6B8jOsM7RXNTmk1XWJ72UfO3L6Crf6dXZCN/TVWt/mq2adLElp1SV26xripRxoyPlyZZFkiCgbhWVX/jF96yk/CO+Y44Tzparmk8hWEmthiFkdNNE1smtHFUQ1V/+yrWeFczaVcSbYp+uH6OKoOKct2aGRZImKOhyCvg0rLjWSXLG4sjx0qR2n1d6aGuWfEhPCuk8+xFU305rev6Z6gt9LuwGZ24e1zyepz0j68SfZBqZCXHbf4kqwa/pEOqrDf2RHxkDB1K/SuQ94txa6OwuOVc4ZPW19FcF4LiLbKPmjbuPqKamhOm3Qu7KQqp5SDwR9aA1WH4+GG8t2MN0FwSvcNUX6Z9Zx3d9Lo+sRi31KMlf4JR7rQY+Xbn6CriumXeHUfjUeNpDzHMLyNFGYxwokJQOZQCdvIL7VVdQs5rQ8e0JZO+F7p9Vpiw9VKDwtSIhbPTP+An2b2NaseVV0zNePj6L8TMd4eHfkZ4byAHzzU/7USYlknhfiyNL2UEAEA9xgHmfaomzngmnQ8ONldV3HyT/AMUYcm3EiiNGJBO5iAO/kc+VO0JZXvX11cCbTNMiEbtqQlgkMq73JOFwq+HqkSB4G0OzmBub+Fp7CPT5sIktq+drO45Bm81aPtHMs1tZGWaNOHuy9vyYOV6TuPsRk1Qbq6F1pUx4SPb7YTeW3F2vJJ1KvCzzRVP86OfQLOnfZ5pz2eim4v5z8UVEMhZNoiVMgIAPwr3zVS9WS3GsatMbQi7guLM2todPcM24vhZTu7K3ZjV7tLiWy9KyGW3fda2pyEfexAXlyPc47iuUWMkH91ae4kbTrVWjuNQtvuikE2T8O8XcESVSXZG+jSxxXs0EFhBp+bqJo2t4oyOFHaksd7kjcXPfFWv0h6ZgurOy1CWS0lsBZJwY4omO8s2WaXPPkarmh2V6+oen9KuLDT/h9k4FhNISYl3ZkZpR5x8tdkkjgiLxIvCZIikaMTiRSrFBEy8sgDzUouSOns1jt5uKCmCHj24VUY/9MBTgEUBe6bZX0RN3bQyrkpluZ3eQGFWCZWjnROaSu0UKhQA4cL1MXbky+9NTQNDDEOFOrxrJiBim9wDzYuOVJcDFRQb/ANDQSRTfCzyW3MgI/WtVw+k9Tt98fw5miAOXi5iuvScMSXcmZJmCpJw0BLYIwo/SmpoekO23c+cbcg4Hcj6UqoCTRybRWkt14Uu92B5u2QMCrBb6xg9Mg5cqseq6fDesUuAWxkHa+OXvVcuvSzojyWUhVM9paU4YYWmr/eYaQb/apHTrpHnmLS7GIyX71S59Pv7CbNxGdv515g0ix1CUTj7zpFDxL2dTtiAoMJ6fO/zSzfdZC45VU7DUZzyU9OKRPqpmWXpKNH5pdLS6CXstXxYdsZrCZCS6o7exqL0q+kmhXdEUyO+3JNSyyHPynd/FSuGw+WgYxSvksKYktQcb26vZaNklfOcULPJIH7dQoXjQStgMxCEIgFAzcydvy0/ch8jxTM+Ex1dhQ8A+YDecoiM7lwa6nZyCa3ST5ldQR+hFcsvJEEI/Oc1f/TupR3ulwSJ+FAjD2I5U7FOvYrJWyWnX8dAOynzRT3S7RuFMzAOrkHvzpebHvtBYr10wSSNee6gpounvRbk5pHvXOcdm6L0Rsy78BsL7UPMoPJfmqTWAPxTnqBoV4Tvct8xpTlj1kQCYxl+fgU0VIOFo54SKadPzGpovmR02Np2Dq96GMXSeXVUlJFg01NHvJ2iq0y1aIvZg5WtP8j7W8j96kOEScUgwgHtUSJzAT1r1Dq96dVXkVY/m8UQbdlINOLFlO2GqcWTmDxLsJON1SaQQukSZCsebPnOAaHWLJAY0QkTZziq4k5i3s0QRbPmwevPz1qKEBSFPSaIWQSIQ1OxR55VSjb6J8nQykQV33Yb2OadWEZfnRDwrv6adWHC/mouD2B8ozFH1jdRHCy9Lt41/FTvCIXK+9HONtCqydjiKucqOnPalSQ9ZpMXR81Je8TJ7s1aIxrXZnrIwhUUJlvloYy4c1pTLI4TIVe+F9qKWKKNgWFaIxdCnYNxHkOMmpC2tiWy/RTiGJMhV6sZ6aEudZtoyA57d60TEz22KdOukTBMNvDhSKjr/AFFI1G5tiEHnmq7rPquws4nMtwiLzxk1yv1b9ocpne209d2P+o/JRn2FM27eoQKlT3R0DX/UsFhDumnSJfdj/QCueXnqK51+5kiRpLeyIIBXmx/Wo30x6Q131ddLeS8QxFv8ebz9Frt3p/0aNLtJQ223RBmU26hmI+rHtRz4/wD2X8qk55o/pwW9sr3WIk8O3Mv+g71b9IvLWxtLgWmnwyywnGHHGnJ6u69lFW5/TGjWM85hh4LPF1FXZhIDluVPSeltHfT1giE+mKW+IM8MnVJ7DefHnFaMfjpdsXefkir3PqPWIEeeK+dcq8KjoWIlObYXuD7U8nqOaTMF3ezS740nX4hMrxCNzQll7NipzVvSlwdNu2tXhZIxx7cxJm5yvPqbs4aqfbzXN1o809w08V1b54kcsTrxJQMxuCvLOORzWpQZuey5+n/WVpNpTSXEBt0RRxBu4sQUkjHM/MKlRoWlTn4nRRa6e8kZjaezhVuIjeMNkD6mubW9rBd3V2Yb2yia4ELxOlo5gjd1w6SoDgfr70v0prr6PNIksunf2T94iyWzuNjhjyKtzDk8lpiAaTfRM+pLKbSYZRbjUWtY4TJBcYSVBK7bXVvJj51B3s76XJNxWnsrUT8QF4Vu7dw/3bLL5Ib50rptnLZ63pkrrKGt7qFhlD4I6lIrmfqezbRpmkg022it4LRBPbW18S93ZLuBPPsVNEkUCWFxciSxSKK7ivLSK4so5bGXIjaI71+6bmoceDXVPTHqQ6toMWoS272TSEFopueTj8P0euMEXMeoW0Fxbu17x1maSXUsvJO8ebdT9Ngw1Tfo3VbWDU/iZYZIrK/gOA12HEEik7gAOYAPY1GV7OuSXEV1FLO0U0VuYgGlif75MHHWKDnvo0kcTXkf3gaOK4i8MOeJPY1CT6kiPNul+EuJJexkytyvbBb3qHvbyRLq7chFlmQCeNsbZSNwyfrS3aDmGWq5uT8YBxVivCOpPwSkcjj2Yiq1FqFzpq3Fmsu61yfn71X9e9S2NqixX9wVYoCvknH+9ck9devdVkzBBDJbQPkLI/zGgTdPoNzwW2dM9Q+vLDTrqe4edJrwYT4dW5yUZ6Y0i/8AWmqwavrUXCiT/wAvaeE+p+tc++yb0PJq16mr6sC5JzEj16Ps5rfSbDhxYEo5SOP9BWPLkW+KfX2aMctLeuyVt7e30a0woRZcc/ZaqGpRap6g1JSsiWmlxnkX5tL9ce1FGXUtTueizdLVeYeVwoNPXVuPh3F9qyw/S3HP+ZpLfLpehsLh2/YpoNF0qUXN84muAOTzEcv0Hiqx6h+0HolGmRu6Rg5dE5Coz1Dq3pjSUeRg97OPMzF65t6h9cXuq20tpbxx21m/Iog5kUWLx7zPSXRLzRhW37GvU3q+91hmjWQrETz9zVfQjaaHU4WnraRH8V28WKcU6k4+XLWV7oVxHxT0M0nZS1Zkyfh6actNg37qYKDY5G2CspAcYrKrReznxxz51rJrMc6dVRVlCVFLeP2NaxhTzpG4iqIa5g0vIpOQTWHn8tQhs4qy+mfWF7oxEcpM1v8A1FVgg0ml3jnItMZjyVD2ju2georPVcmGRdsg5j2NV77QPT7KYtYsFPxVm4k+rqDVC9I3ENrrMfxBKxSdBKnGD4Ndl029DubK7Id8dJb/AKi1ysuN+Pf6nWw5PnjsjH9RSaSIZLgG40qdA6uvNos/6in9Qs7PU7M3dkY5UkX8PNZBRZ0SOOJ9MlG63kDPan6Hulc9ks9U9Ka2sdlKPhZ3AKP8hzSY1Xp9jaevZI22u3/pW5gETm40mQ4VHbnG3tmumaD6qh1a2kFu3X3IbulRE3opdTsm+Ju02yjqSIcqhn+z+4spIZdM1ieKW3JK9IJ/Q+4rRjzrWqEVhe9yWz1TZvfen7yOEyLKELxlPmyOfL61zC2uIjFBJdXkzIC8xd0Bfe/SFCj8QA5E8hV7XVtTsVxLEJfqrbST7gGq36gjsLqeK7t2+HlDEz2k2UL57sh7Zp8ZJr0JrHS7Z0n07LPfekYYL+biyiNo85GUUg8iR3dRXMvired4TERcXEZKAXMPAIUKV3y4/wAUuny+c1N+iNajg1Y27SPuvz2btvHy4+hFQfr61jsPUUoaCBLUxGeGVOU36fXB7UxabFNdFi9C3c1vqcT/ANrcW1SyeE2k0QDJCp+7YAfKp8+a6Tx5HSUzSCLMQEkaffQ8yw2A9wSe/wBK456NlltfVcAuljaXaYzeo+ZZOIuUinUHBIrrtpKBNEf8Vo2U7FfhYbBx+p9xVV7Ln0EERR7XcQ26RziY954hjCkr4TPZaaWFbKxm2xwRQJukkTbxrdHMmP1LmtW0UUMMnw8siMm5OJDFsfmSdxDcmzRBkjS5SR+C+JercxQhHGASg5F8ihCETBrrMScdnm3wKVnUrG4OdrBeYIA5UwYuNbQT2otXQwuG2xFR838RyorDxHhjjmY3F1bglpJX+HXD9iSvIt4zWtT+FmsLtLgXPAeLj9S75fm5Kg+nsaoiE3luhSYJv28L37gN2pMUcbyB2D8KTcgR++QMsD/FRWrXBRS6o8qAjIWVQ74jyST+YH8NawJL2S04zzXgwCGOBukXc23nkFaFythKgB9OX4c8YhnIYjd5I/2oGT07pzznZYQq5K4PnmM8wOwqwZ7So7tFIyCS4hmURAjIwAc8vBFZySGWR5DFFDvcBeZTJ27dw5lie3tQuEFzZXf7DtieJEk0S4OAh9v96i7z09K+XW4j2yHA3Vb3VzO4QHjuQPh0JfDDJ27gcFvJpBjbM8Sjdv5h3fCoSMnCt3APLNLeJMJWQdtvt+h0+T2or4hNpLUbFGrujp0zyb4Wj7neg555+RW5LOPZLHjd/wBstyIJGcH3oHiYStEa94kfJfm8VH3N6BuOe9SN1p0W0vMoVkbhyIpwQD2Yfw1GXmhoFuA08i8MF87hjHuT7Up4qYapEa9/vLndtROQoW6vQQMdNV/UtRggknS3keZIDmV9u3APkA8yv1pmS8YKjtlVIDru5ZB7GheKp9ovmn6Je5u+4Zu1WL7OL2MnUrZyA+VkU554PI1ze5vXQke9B2XqGTQtXgvSH2Idrj3U96uMbbBqlo9EOh4eVbe1OKskakqQ+O4qv6VrC3aRSROGidQ6n3BqaW8D1bhMpUzayrJzXFOPEDy3Coq5kBkJTpbP7Gl2d3IOJtXc2ee49qz1jX2Om2GLAIVkC5bJyTTbpmtGdt/WdrGnNwPms1Yl9DpyMGMdNmAfiFHYFYY/y0HxBfIRZt80ybbqO2pd4xTBjNC8QSyEdwR+IVpbb6VIOoNYVG2qWIv5CP8Ahxmtm36e1SG0VvA/FU+MnyASQfTbTyW4BzRfRnpPTSTItX8RXyDXAj9uqnUjAQmtFl7qaZe4CZDN01FjK5jx75YVszjnUPdasqKUiO7FNLPPNzVdq0axlOybM6+9aS8JOEBZvZaiolZ1HFy30qZ03Srl5C9lbzMpHZQadjwNvoXWVJGniubg4fCKewzTBidfmbbs8LViX09q0yB1iSJgSPvXwaetvRs86OLu+RGfsIl3VpXjX9IQ80/bK1DdhFlPyse1D3uqsJOkdAFdA0/0bpsEYF0JLmXtl32j+QqWtNG0y1V3isrZFTP4AT+mTT58K2u3oW/JhPpHGLnUtQljme1gupVRSW4MbPgftVT1yH1rcWS3Np6c1BICTgyxHfgeSlen05b3/wAJUHyLyA+n61qKVnfDeex/2NOjwon+XYFeVT9LR5H0T7PNc9Q6lcR6xb3sWcH4iaMqAPKrXYNL+zfRoZ1u9Tt21G4RFjElz2CqNo6a6uZBnPyru58/H/NPyIvFHF+TGB9D7/pWhYhLzMrEUMduvAiiRIo0yAi4CA9xT8IQRwh5Hlfc219jc1xjmfcVOyQQkuMJuwehvakvYpMsRYuvD/w9j8gaJY9Au0yuvAkGJpUKIJ1jOJtplXtke/1qJWe9tL/Ube3szx4ZDIsTS7lMR7sobzVym0lnuhKzRlY4zwukbg3uTVGv7ISRSW13A7vIH3cYmLhOc9YYeDjkKqpchRSomrPV0hsDwjxU47FHz8gHzK/s1L1nT4ddto3hurm0uE5xXFs4BAbkdw81X7q0dLOWR7i1tMBJFkUsYsJ0gnB5sxpix1Q3UUMcIkduPMjbW7SdgAPCVc210ynCfaIXUpmsbvXINT1W1Q3jpaS2sqbBcKSNkyFflA81X/Ul7Ja65qwe0+C1ElXMkT/FQyRxJvDNnxnnVt9ZG51GzsdRhsNPuLe3dvixcEM4U5VwPZRVEiisI9PhudPn6XuLhDp2Sk9sQjAsTnmmO9NXoBrTLH6R119J1h9LdrV7ItFBDHbcnkklXeZVz4p37TbWS9tIp3gP93ucdHNhC3SxHPmtVvTJ7+O5SO1mttPW1uLPiXG8PMVePbtVz7+1S/rPWL+x0KUQXCI8szIzytzC9XIfSqb0FK2c6tNVtCt48qjYWjJ4UYdz94ycRMnuEFS/o6KY69cXqRwrAQ6KXiCsfYgeD71VLqazFw1xJw7RNp7uceewqxaDcahrOky2/p+zuVbdhbgjan65Pml3l0g8ePb7LldahFaRywXEqSod0kaPz5nuBVL171Le8VLPR4WlvJTgfQe5q8aX9kl1qhW517UZmcrzjhJRf5nnVz03036a9MWxdIoImj+Z25n9yayPIl2zSo30jmehelX4KXvqCR5rhATlULVUr+EetfUafD25t9FsmO3f3larv619anX7qTS9CJisE5XE68if4FoPQrZbePEQCqOeKz1nctv7Hzh5LstGnXCaVpy27dLeNv4AKeX1RDZI890RtHZ3OBVa02DU/VV/cW+iohSDplu5fkQ+w9zVr1P0BomjaPDeaxPJqeoeeK/Sx9lWlxD1th1SXRVtb+1aac8DSonuJDyB8VrRbPV9ZuXu9fvSlnCMtFFyH6E07o+h/EahJcNDHFk4UKuBGtC/aV6jgsdOGiaU21j/AIzrTscK64yKyV8c8mUv1trMGpanwrGMJZwcl2+TUHEEfNDdj2paGQP8tdzHCxypRxbvnXJhHC6WGemiLYIkRH4qHQO/yqa2odPmowA2HAPW3TTpVcl0PTQac+TU7bxs5xnpqEH+XvWU4LYYrKhRQSMeaxedZjnhjWVCGzWEErSkXvupogg96hDFFZjvWiSDW1IFUQ0ctSedKJ/LSd5qENrla6fpdx/bPp+CWKXbeW+ASvcEVy7Jo/RdUuNKueLCeg8mT3rN5GL5J69mnxs3x136O46PrIurNbTU8RXAIMcqnluHY/Q07rdjb65ZyRTJtnQfeD2+o+lUjTryDVYOPbyBH7MjVYtOvZ4E+9WRuCOmRebIPr7rXGqXLOxFKkVOb1Br/oyf4e5BvtN7RyN8yj2Jq6em/XFpqVvnh3MTH80e5f5ijuNpus23Duo40c+V5q9QCaHd+mb+S50eLi28n+Lbfhf6qfBo3km1prsFRUvafRdIru1vl2KI5V8hDn+hoLVvTdtexnhFEXzGy7kNNLFY61YGeHKSjv8Aglib2NVrV9b1/wBNYluo11SwHdvllQfqO9BG6fFewqaS2R2s+nb/AEuZZdPleFkbeozuTI/XtR76tF6q042d2Bp/qO3BMAl5JOfZD9fapfRPVOk+obUSW80kLP0mOYY5+3saXrHpiK/tn2Kj451pjNWN8bRnrFNrclBhmksFEdpJNbtb7JJdvS0jg5OAT4967FpWpW9/YLPaFLiKQZy5IXz/ADauSa3pGpW8QeGd2XGOvqVx7HyKR6T9XzaFdNZ3y8GBzzRuez6oa1TatbRnqHD0zuZu4kK7/lMWQm0g479PPpFZx553V4l4SibflnLE/QnyPfFQNvqFlcGKW3uI234w/PmD4JFSqXZfeizAKBgn3qEDnlWOaHaoZIJoxjiMcZPMBe2KVaRm3ilRpy9xICZA2AJ24mASfAOcDFBW0rQldpDxcUOX3bdgHbAPcUmKSR1e357XDRsFbqILZH6YNQmg25mjeGH423RlBKKNu8YAYPscfTya3CSlym2cL/iQN0A7xj7tuL5UDlQHHm4lwdyI8lvv4u87t4ODuTsVGefvTnHbpDqNzvLHhpvutw5javswPIeDVED4gEWQ2UcdrObcIslumSjBvKHkKZkvVTbsKNvabcGUsECLnAzyaTeeVC38pdZY2Z5WKFwZTwRz7q5XuypT9zJJPEoWeSJi8nXFjA3rhHBbnt88qhB+8IKmLlcTxyh2Rn+HB4qbsk+WUUshEQbGSWy2iQQMisnDzggOTnJeoy2vISYrmUnaBBIZGU88KULhc88nlT8NvHdWz2CrHwpvuJRbnKCVG3gHnnJqEFkPK97btIJbrHBb7wRJHIdzAADuSOVPLJITAbSJ2i+9DGXBZHVsKg+i1k0hKTSvNcpFJDJIBsVCDkKMk88isdYzfwbRuntWSCKTic8yDLFFqtF7FQwRbSITxtkbHMWecefJPfJ5VRvtBvINsGiPb3V3dX+DFFDMEbaSwVWq7X88Zt0jlEi8W4IjEXcRoeW7wFz3rmH2g3051b+0FEyWRlbSmkt0DzFAuW5/nPirieynT0VtZhm1/ta7ke6tWlsryKxTEwtxyzJMeR9qIewkRJLCJAmqQdcVvDm4mki5sct8o5FMULPKtvqEUE1xNoNhdRLayxywl3ngxuDsV7lz2o/SrLWdTs7BNPS20loJ/wCzZHebZPcMW3BpAefIciKbS6Allw9MaFw7V9Tu7eRricNizlwXjA+v56X6tvdN0m0tvitPhvWvnMcAeNdhb2YmrqkawuLeJXt1jeOHer7hnGSefMD3Nci9SXi+ptb1+2t7fULq42EWiW86lIEi+dnSkTCbGO9IZsdYvbRruK2iH91JBtEhLcNRnyucKKk5PV8sCwycOOWKRSRtfDcu4IqvW8jk2Vzpsty8qRYurCxia3KRjuXl8h6lFtrW/ht7R72xtLLXLniRiGL4h4CDgCRzzHOrrDJFZZNC1m41nfwbSRcEg7+WPOCKkpPjxI7xQO2wfhq2WOlR2Vgtm0yXDWoS1aRUwZXA5UU9oMvFKCrbwI9zdye57+D2pFYF9BzkKPb6zcwyHjW0yt4LIa0fUcMZkGOo/m8VbzZo6PK46UzxAvMgg4x+9NyadGJJA6Di+2Bu5+B+1KfjjFkRV4vUlvuUPJtyeVSkWrROhKmpQ6HaT5knigdEXmWA5Achj6Gl/wDhmwG+OWAJKc4RWxge9CvGr6LeVEEdSQKArfrSU1OF89Q2ipj/AME6W+RibsSRxzyWlRfZ1o+ULG5dZQTGGnPMVP8ACWyPPKIM6vBnkwrR1OL8LVZYfs20HiMGN32yqLOaJh+z703bhg0N1K8xON85yFHtU/wVsr/ESU19WjC9JoeTWE2v1V0ZPRPplArrY7ueAXkYipO00jRbXe9vpdq29uGoUAlz571a8CvtkflL6RyOzvZr51S1jklYnACAmiH0/XpJHSLTLxsf/TNdiWeG3TZCkcUIcoNiBRJjyKdN2clNwaUnZGFPdvPnsKOfAn7YD8p/SOQW3pL1VfnD2klpF7ykLU1D9mt5v/vGqx8L32MWNdCN8qYMsvYhMu2C5PMAgdqxbheOkfN2nL7djjnt7tn3p0eFin2BXkZGUyy+zazTiGXUZ3Ud9qBcVYbf0lo0ZAaBpXx2lkJo9bgSIlxLxIrc8hHL8wOfPPufFOPMYUmebq2E5Tzu9kxTpwY59IU8tv2xENnp9vyitYEROedg7DkaImn4K/KWwWcbPEZ5Zx5oa7ODvimeJEIfiPho33csEewpua8idXL7uwj6Ccow7cvytTFqekD3XYbIco6Y3dOSFPzgcwc5802s0TvlZQzuCYjvPjvmmLYRScWO0zwu6oTyIIycfT2rdpI0sXEiHFVz9ym0I8eO8Z96hB9JBAu9i/w8YIO7mw845d6Q86cU7pDtDZmIfkOWVakTSGKch4iERwOIr5ZM99w/JTdu6m5eNldpZgS3VuTkflqf7Ff7jq3fSeL8wBeREXJT6mnTz2ncdowQ57HP4/pQltM3CV5eI3kHtmQHG0kUmSRo1me1EMsociQ8TC49nB/pU30XoOuZuGksiEbkBKpgPlhyOfqay1u4jAXLPs75TnvJ7g+2PNR11cGB5DMwSLdmPapDgeVyPJrd/FMNr2oVpQzSF4n2kKR2KnvuqbeyceiXSRZC3I8dFJIzz9s58isM5TYW6ZUBDR+CPcf7VGqkgvJ9q7VSMSWjvNzjOMFSPaqF9oPqqPTrKOKJSbzeeKGfIi96lXxW2SY5PSLneeqYILl4Gd1nyco2DhR5IpOvMuracLuEuyRo4kiY8pFPfP1WuOaLqDSah91huJzL+ST7+5rrMRYemJoln2TyI/DHnJHIfvSYyO20xtQo00Q1zepB8XctdiK1kGyORk3g4TAwvhqrWpXcpv5dskkUUJW13rtAxjdmTHMsz1msarc/BxW8UUNvKU4kwlbcAxGAi/RhVXuruC4ubuSW0hSd8bQjkCNhy6f9hQuvoJT9lm1i5t5/TuoiUTNEYnnAhiblKDgAc+QHmub32qyyXR3Q6ezT7EkDszTRMAylcjG4v5qX9Seo7ew0OeC9uN15cIwjC99h8nB7VzKbV7u4mLxSfCRFvvJ25sf0/wBgKfPoU12Xa3kBvRJqd3wbOzkBiMz4J2jAGAeWKhtb1nWfVWq/CaJDxrOM4hkbsPdqVb+k4PUN1HKsc9tZQoB1nLzkfjb2J9q6/wClrHTtJtY0iCLEAMbe5rNk8hLpezRjwNrbKz6E+yKHji612T4697kP8iV1u0bSdCwi4dkHI+B9ABVO9VeudP0qHgJOEl8RIdzVQLn1SdVcvqd+Laz/AOxFJh3/AMz+P2rNWSm9jpxrWjpnqn7TrDTXKKd8viJMs/8AIVRdVn9Y+rAU0HRrqHjk5luYyuE9+ql2H2jen9Ah4WlWtrF78Jck/qe5pOpfbPdOP7jHcBfpAxoUqp7ctsbpStJpE5oX2UavBBDHK9raRIOrMm93PknFTeoaFovp6wmk1i7+JSNS7RIdoOPfya5HdfaxrFwxR3vefjG2oef1PPdxTRXWF4p5l3LNj2FDWCm9tFzlSXs7TovrjTLTR2+BijSS4YyR28I7AjAFQN7q15ql7x9QY9HaNTyQVUvSej6hqjqlpb/B2Q+a4f5iK6h8LodhpZS4cbIRlizcyR71WtPii99ctFb9Yeov7E0REtAEnn+WuQzSSTO8ssheVzkmpb1ZrB1rVZJV6bePoiH0qHQsM9NdrxcCxR37OP5Wd5a69CkVnI3UT/hud1Jikyvy1hXJ6q1GUehn59wq1tRl9+d1MmEJinuUadPzVZRty2aTFOUPQKU8RGOdLiCpvqEF/EPWU3xF9qyqIVLbjO6kYNOmQZNJJD1CxCg/hpB/FTiFA/UemsOzcRnpqiDaMuesVo7DSpFU/KaQVxUIJwTWsDPVS1T8xpDjBqFGEmtZrCaXxAE7dVUWWD0RqUWnX0sd6A1vcLg7vBq86dqV1YXI3LxrU/K69wK5CWJ81L6F6jn0siOUmW39vIrF5Hjcv2k3eN5Kn9aOrX9nDw5r+0EnCI3t8P3Q++3yKjrD1lFZXKW7XIuIpByKf6YPY0v01q63D8S0fdkZx70P6m9IWGvBruxb4W98lOxP1Fc2JnfHIdCqeuUFkh1myuLjj2lxGtxjB/CSPZge4qXQ2+pW5icDdjJjbnj6j3FcmlsdSsbRF1Gw+LePkZY/bwaXpGrWCXSut3d2Nwhyr9wDUeH/ANSLJ/ZZ5vSzen9QnubOLjaRc/8AmLbvsP51py5bWtCiF1oj/wBpabjebZzl0Huh8ipzRfUcF7mO7mjaX/uJ2P1xRb2hgV5LQK0ROTEp5fqvsaF5KT3XYaidaRXtJ9aaPr0Rib+73bHBil5EGo7X/TlteCUKgdSDlP8AcexrfrH0Vb63H8XYj4a/8OO0n0bFPeg+EYW031Bd3aagnIxSuAHHuh8im/rrnjf/AAJ/bfG1/wAlOs31j0uRHCJLnTyxLBclkq66R67gkid3kCy5/wAN8qavcOn6PFtSK2gb6kZP7k1Irp+nbcfDorfw01eS2u0L+BJ9MrNn6k0/U2eJZkX6M/z1KLl5ifiH2mMJ4IwPNbv/AEtpd0emGPd/Ei1C3PpI2M4uLHiRMAQDbv7/AENRZ19onwv6ZOIzPkK8idRHQwGQe3I9lpqeePkJYuKu0Ejngj8paoIzapBFJG0kNx9LmMq381rIvUMJkCalDNbN5LHehx/EtMnLNdJgPHS9omzqEmUF0wbDyAFD428vPj3p1JkBhkcJujMUmVbcxUFk5N4BBzUNFdq6ycK7SXYScqVbA8Dl4rUmoSJIhwm/aACzY7fhx9famA6Jnjf3Z0eXtC9uQj5YODyAbPb2px5GeSZLoQTOBGY0dxCU3DDBtvdgOeag5NSySWabeAQUaMYdRk7cin1vFjWEWuEUgnKvuLlgcDnVE0Wd53dJepPkcH+85CLuBBA9z4p8zcG6DtOirJIjlHQb3wCcpjty7k1WE1JIZ4RsjTlEJJFJDE/Ng9+VbW7bhCSaXanFBkRsLFlgd+Mc+xWrK0StpMlvm3WIq8a4O+bA6suAR7nzXG3vNT1nWL0IsK6vPKDHc/EGAROM9I3ciCK6et0tkZzEgWLavW0m7PJlLgfr2rkesXt5qUcVlrt/mK3mljtJ7iPIwT1byvMFfw0WMGvQv4q0h2JZSQWUT8VJ4JUNxNEwGAu8/hYjKexqf+zmzhm9bSF72xveHbMJXaBklfA5uN34we5qr3Uk8NnNFd7NOtUitzJZwjY9wAW2yAN58k1evs11J7jW9ZuHlN2pCGOS7xDPIV5AZH9aY/TAn2dO1i4a103Vbm7MkUX9nM7O/eNj07Rj+lcU1QSX2jQXa6jC/wADMLeOLg8C7uVcDaW28yD2rofra6nj0O+ksbjZeIFjE7OPwnLK2fPgVyk8C/1L4CCVNcvdRtYo47jJhlgmHPlu5YUcjQQXRJvqDo5vLXTb3SdNt2NjdQbzKoVubKxYrgnsoq1/ZrZ6baep9Rt9MFpqMEdol1DPKuDHJ4Rao0+1JFkiuJ9J0u+2xySXcvxKyPFzZmC885HKuhfZrqT3Wi63LcWVq0+8CO8iAWWQE5KHHtRMiOk/EEIgUmFzybad3Vjfy989s02khdALDEycaSCMKxXgAjznuc0L8Ur3ShJhvedwu7IIKAYzTEUsJeG4m2TNAGugEyHyx7UoNIlVZZM845bcso4aHDDaMGRT5JesJd4HGf7Pv5ZykHFfjMQO/wC/io83TWLJI8wiSKAbrdE6iXPID2HOnVuB/aUI2xyvafcR7ZC0oBG52NQhMHLyPHaRCZJHCT9WMJ7L9c0xFcfERTRJIllLI5FuHfcwVe4PsahPjDvZ7pdyQQtPGUmwOo4Ct9aX8a1vMHSRG+E2wi3WPOWK5IL+9VsmixLKkkQ+F3szycCV0bARRzOAfc1q11BpFnSVo7JrptkHWXMX8LexOKrkRe3vd86xpZgm6N6s+4oO2MU8mpTQcGd5xFFGpmmLqCspY4QE9w1WqKclmM5uIbiO3MksqBbcXMXZ/J5f702+pMJ4oorlYYpFKWnSGKY5MGNVR5ZIDbjMcLbjGTDcZHEfxg+BTiahPm6lt545kRzBax7NpRvxEk4NXzJwLPNqXDSeS3gK9oY342UkJPNseKTPfdIiSVGQxEESptB54Uhh5NVWGdrco/w5hYyc3SUMrooyWIP4aVDqLpFFKyzPFtN03CcAEKTtAquROJYLm8igtLoxSm02EWo58ZN5OWCgUQ8qzrfG1HFt41EEJhfALn5jnwaqCXc/GhHH/vEO7BlTGZX55DDkcCsk1A29sqXFuN4eS4YQyY5AcpCPOTU5F8S2XV9FJazmG4MLzy8CIv1kMOTUiSYyT3A+Hg4AIFrJFLtbfjBVqqSai0eB8bCkFvbAs75JLScy/wCoo1bqOZxO8PGezOZdj7AGcdDY/wBavkVx0WVNQUSXF47bFSPZdp84DAlVOM9qIk1GC3nzNPJLPaBBLwUOJWk886qunzrAvw0UwVhut5Cq+OogNnuSaOttQEJ+IuIntoi2W3kuCRy2cverVFcCZedY774ZZN1xCywkPyE6vkkJ4BrJJxNzS7+EuJMPlkzhIjgjIqNiupUMKXVxIrJMSDLDkGQg4UHwMUUqi0UqsMkXw7fexW7iRBjJH/zV+yeiQmklR1S1lhlZ48NF2bY2SCefID6UpL2EJLK54SBsYl6pC55dx59qgTNBNJJvWC7ilwlxKmUYN2Uj3A9hRP8AadxNKtta7Lu3GI1RBh93McRs8+VTkiuJIRzpsaz3hJQjIN0h2zp1efDCsk4zzo6Xsy/KY4GQbZFAxt3DuTQsl5HO90XlMtun3eIh1wFRzfA+YGlSFDAw42yCeQgyW7ZXP4Nv5SD3qbIFIttJNxbeOSLfHlkSXvGfm5Z6SDWtyzW2y6YTcsypMgU7T+YDuVqPmmM7uG+GvZ5o0QpnhGQjuysO6+9MJPcuYI0VJXTin4S75XH0ZD5A8VG0RJk2ZRJe2cHxML2pXHDdcMXXypPmoS9u5beS9lurH73i4EsT8ww+XcPGBW7nUGuJLeTg/HWEHEE8iHD8YggYXwRio/1Zr8Ol6SLu4vYXiLExueTyKCwIb9KpvZcrQj1F6ottK478JotWMXdOayK247q49rM8+o3nRM7xSLvk+p8ZqA1/12mq6ncXLSTtKScBBkVM+ldeeV1EWk3EzHk3Yc/cZpGTf2PxpfRcPRencF1kmiKoKtPqz1FBDZm3S4+HSKPiM6+GO7GD7CoE2fqTVV4dlDBp0H52zK3+wpmf7Mhdb5/UWoXV63s8m1R+y0pZFPoNw6fZVdf9c28hedbkTXEg5iLmXIGKperavqN1EXy9pBnICoxYn6mu1W3pT05pMYMQtxgZOEqmeuvUtmkX9m6TBG9w56Q3MJ7saqc261KDePrs5bNd3F9eyXbCC+vZvGeYx7LVw9MenXdxe6sRLMOyfhjoTSLaO0klKqOLjLy45uff9KNn1yK1QZbhdWeo+BRZM1X+sFRhUd0XdNRjsIgV2IgHVQNveT6lMYuNNb2uTziXrx9M9hVQtNUvdcuhFpOn3Gouh5CNOlKn10b1bHk3EVpp64/HNuP8lrO8bS7HKk/Ra9O9Kei7RxJcaVPfTP3e5kZqlf7a9D6SGVfT2kxN/wD4yMa4nq0mpvevbLffEsO7pnAph7VLVOJqUplb23UUzXt0DVS/SOx3v2o6PDJs0/ToGXHLhQKuKruofaXq93mPTbOG3X3l51zA3Uk82URLdB2FFm4ggi33E5Zvaj+PTA5L6LXJLearNxNTvxNOQUB2D7sHwtG6RpuhaO5leIXFx7v1Gqb6fTVPUN+8WmxMtvH80ngVePXl1pPpb0lb6fbqJdWn5ySeapxXLgvsKanjzf0ZrPrYQW5jiIT2Ra59f6zdajI5uJ32E/JnlVc4sk0pkdizGik3BDyrp4PFnF39nNz+VWXpeiSVhy20Wgfaai4iEwWNFpMHXGa1mQJ3ZIFPFlfAptIlEJ6tzUlC2w7hVlBEkfMbTW+Hjl+IUmKQchTynJIqENLIeVOKqua1gnBz0it8TZkrUIOpANorKxLligOKyoQpJjDvhTW0XBNKMce3O6m/JCmqLNFU31o7c1ig8y1aJBfpqiCuXekO2+sfIpHPb01CGzkZD1nE20gsXJBFJdSKhDRJNapVJqEMJpmTnT7rTZztqEJj0PqJ07XoBK33Eh2H9663e2qRos8Urpk/4qf71wjOD/FXZPQOuR6rpXw90Q0sY2SCuZ5uLX+YjpeFk2vjYemoapac5beO9g/OnehL9/TmrqRqFt8PP7kYIoTVru79P6kI0Yvbyc4i3+lBv6qsL8vBe28bSp3DDmKxxDfcmyqldMk4dH0+a24cE3F4f+HKh60oyxn1bRlIb++2f/cX5h+oqv20lhHcrLp8zwtVst2mjRTcEbD2nT5T+vsalddMkd+iV0zUre8UmJxvPzRvyz+v/NE6nodhq1piaMM4/ZkPvkVS/UFncW91HeWo2xHlI8R7Z7NitH1Hf6XMgu/vUPyye9LUb7kN1r2D+obD1JoSFtNvZLy3HaN+bf8AzTfpjWtd1JQh1K0SXzE0Z3JU9b+pLe/Q78bj/Fihb3TrC+IkdXinB6Z05MP0YUxXpcaX/IDnb2mTcMnqK3G+KW2m/dlpE/rS60vMmtafcInmWLrX+lN6PqOoaWwS7I1Gz8SJylH+zVabeax1m2cxbGbmCGFL5aYXHaIzTfW2i6qMx3EL5GMPyP8AWjJ7TTL1N+wJnyjVC/8AhyPSr2Wextw1rP8A+YtsA8/zJ/uK0dChJMulXElsp78F+X7qeWat1OycXoD1j0tDcb3tZAre46W/mKq17a+p9NIEV6bhYzlY7hd39alNUn9R6G7yC3j1G3ByeFlJAP0803pnrvTb7olYwy+Y5hgitGN3K5T2hFKW9Mg7f1dJalYNVtJIZSx/FgfrmrDaavFdokfECRFmPfPMj/SmtVXTtTYRqEdpOwXnmo//APZ5riOr6Yoiizkx3D4X/kU6MsV/LoTWOp/j2WmG6DqHWUN3Cn6jzzop4rl1Uvl2BPNvrUHY+hvUKby99axZ7hSz1OroetQRKJtQjl4aEKWiIP74POrdwvTJM2/aFRQ9L7Ajsg2Z8Z84qg+trO4sdVmKLC63GZBLKAWAPIrVhvLLXYYVjW8jaJDkDaRzqF16fVruwlgurWPigHhyRPjn9QavHc76ZVRWu0VdbswOsj3bpOhwJ/nlQAEYHjbUz6E9SJpes3AS0jiW6QDMsjcgvPt5yap7pPG6JfWM8MW4bnjXdT1jqUUMiyRP8NLG5fpPUf51q0mjNtpnXPU+o/G6LdSNc3S7DxmS0hABceST+Gufzaib23lju7mBbJ3a7aCGMAxykbeQ5E/zxV1sY7K/0tdt5O8U47NKO5zkEf61QNXiNhNNAqwsm4iORl54+lBHT0Mr1skFvLVJhIoTTuJKY5pLeIOqRY+ZUbmTkczXRvs89RJf6fNG8wluHuSJDFD8OuDyBHuSK45FgXPFcu7hRkP3OfHKrp6Ku4Vnmt5eicsXUL8rj3H1qWuioe2dZmvDNC5aTYu2cgICerAGSfejZ7vZbXRlbg5ggwUXczg8ipNQcMzPC/5SXyFOe4xg/SlPdSGIxowVjCI87z4Oc0kcTshHH4Zt0VZZRDKeJ4G5sY8gCgjM8mnS3DSm4R4JZBsUQb+rGM/QUxDJG80MionKbjSb/AYYbHPwaes7hESH73hMFCEbN5dQ2CFHgCq9gjrqsly8U4jVHW3gt9zlsgjc2ceaISdikskUs7JOZZmeFPGNozu96GSXh8WSZliRGedth3tJg7VLHx+grbxsZokIkWeAgArIBkSeFyfFTRB03EVwkqboJd8EUDcJtqxknkc/irExPPKUPFWSYJ19SR8NeQb3NITontw+E++GIFUMiInse7EnzSIiY4o55Y348CyycPkJdznHLHINg1ZBcRJWCdOpSzT79uckrzbDfKoNJiXZCoeZ7i4hSSQ3DxfiYYxz5c6yfgfeRNw7hsxWUe5m3fmbe30p0gOvVmVElHPjbQgB3kgeRVaC2CzxJHIY4okincJaDuj4PNmz4AFDFoLhzuaBkkmydyMfuIPf96cinSNy8twm2CJriQqmGzI3TzHitzTNEtxGkoe6tbeNJI2GyLLnvVkESTtHbyb1eJZIZJt8z5Tq9h45dqCNykc/OW0iQJFGU6g+dpYJkfmpySFTfy7Y96SXKIxWbJdVXJOPC+4puwMt5FFtlkuIrppZy7wgKiDlsGfPsahYoyzx3K/ENPC2YEkSXbs6gykCiop3nUXEsIluN5MoEuxcRdCqPfPikQxGBJJXSSLCcaSSZ8oMvgbv4gKLm4tvNHGgE3BKmXY/ZQSytz/EahRqSa6gSeVLnZK6C3jeUDErZyTzPIj3p9bye2ZHsrdOOGYcN5Okxr3xz57s8jUVYM0CwxcZ0nLPcH4m3JSUPy2t9akLzh/GQxpCkyQFQQk+BGw+VF/WoQMOvRSXhsmyj7gJI5X3KZSCwTH0qRubi6jub5NCmjW/3oboKPnJHILmq3aSpJqUnwtwUVJyGe5QEu3l0J/JR3xRKi5+H2rh0W3eXm8kjbQcg9scxVJk0WF9SUvm9sCrxjZHcW+OcuCTsHtTt7ZRzOgZJAqHC3lvMOLJMw7N9BUVaKIZpItNk+ESFlggdX3ZYAkls+CanbGZLL4qSaAw2+zExh6wZj5xRrv2D69Cp0Mc0r3WxNi8ri3P3lugyG3fqaAW5uIS/G4ForgyNcxc4XUZ2hh4Y0Tc2qW8MUkUqRIgI+Li5gsA3+KKB1WPgbQsIilnmBMUpzBecmzj8tRlIVdXkeycT28d2kMYJihyksZYc9n8NR1/PCHcy2jy2qECG7t5S0yIEzyPuPIqLk1CeDXHS9me3vN3Gt3XsduV4NaW5/us1ys0lpPHvE5iwyFxnrx+RqDkGkTF7PDOz3N1fcLrjMdynSpUjs4H4wfNcb9VSXvqnUJTfT74hI5FT+veqI9Rgu9Mhj227lXB3fiHc/oagbSYQRO6npH5vFZ8mbXUmjHh+2H6B6QsrfbJMERScCr9op0rSt+yFF5cq5XdeqJJFEWn21xfXA8Qgtj96bW19Y6sG4unajBAfFtFlv5ms3Cv5U/+zRynWkdev/X1rZbwsib35BFqK4nrDXYpJdK0vbF3U3M6wZ/TdzqhaboFxpMqzS6BrZl78WW1Z2qxP67l01SGs7uHHfiwOv8APIqnvfraIpWtroVe+hPtI1JCjHRrZT5N5uIpWlfYnrNpGxl1TS/ipObyPI7E0yn2sDiKVmCsPzPUwv2tIYDulgVvfANMdtLip0Asb3vkQHrH7Pr703ojX8urWM+GwyRxsMfua5pZyaYtzxr2E3M3f77qx+gHKrz64+0uTVdHk0/jb0kdSQo9jnPKuXpHJPO8m4op5D3xTsUvTb6F3WuvZ1bSPtEttN074eKHZhjjaFRce21ajNV9R3/qGV/vXit/5cqqem2UImVEQzTnsO5q5R2Nppmmy32tsiRR9o88s/7mgqJT6CVtrsjZ5LfTrEyIOkd3/wCPc1S9S1aW8myqbEHypSPUPqd9YusW8ZWBOUaU/oXprVdZkAQGNPJrTGJY1uzNWR5HqCOPxL+efsKn/Tno651a6EuoSmG1HergmjaT6VsxxmFxeH9zRUV3izN3qW20sBzCfiegrO/UDIwr3YddeoNL9K6CbTSUCIO7+XNci1bUZ9bv5Lu6Ysx7D2Fb9T6u+t6k8iLwrVOUUdBW3LztrZ43j/GuVezF5PkfI+M+gi3UbcN004pKSbM9JpJxkc6IVvCjdWwyBMVmCu9jTsSsi71QMtZax7yerauKeUMEHPoqEMtm/MOqiZCobGO47VhAj2umGpUxDupUdQFWUIXA+an1YkkdKLTcUJRRxW6ycisMihTu6mqEHSrDAU7qdwI8hhuemk3EhGHUe1Gw2Ujo752sKsgL1VlG/Dp/3mrKohzzOW2L5rFHMhvmFLijUf8AmAVYciPqKWQEJwOk1RYwQRSCSM0/Nk+KbOKog2SSp50kn8tKIrRyMVCGlDDnWya2WJ51osu3t1VCGljYnFLJ2csbqbPM0pSBg5qEE5NNGnHINIIJNUQbo7RNSm0m/W5i+Xsw9xQqr+Y1vhnmFqqlUuLCluXyR2W01HT9b01PiwJYDzD+UNRmufZ9DfYvdHuhxhXNNN1K50uffbydPmPwa6F6a9U28+ODP8NceY27GuXeC8D5R6OpjzxmWr9lZ1bQNTtsPwpIp07+xqe9Deq7mGT+zdTTmeSl+z/Q1dDrkUkWy/h2/wAa8xUde2thdqXi4LUn5eS40hqxKXuWFzyJIj/BM0XfdE3ak6db22o2clle/KThX8of+agpNWit5BBfBoXHyzrzBo20vQ54i8OZDyLxNzIoHLSD5JsjfUvpS+sbVJdNQvKmRKU7SDwcVD6VrT29pOL1ntLiAb/pIP0PmumG7urS3WVQbuyccj+JKir/APsXWEIuYYXb+MDNScvXGlsqo+5ZAaV6tSTDRtDMD9eG1T0WuWYcyywvDL/3EOD/ADFQGoejNJuUC27vFjJAjNRT+j7y15Wmpyj2DijcYr7T0CryT00dDtvV8GcXEySr79mqat7u0vpuLaTBZ9vzoRnH1H4hXIrfRryMsL2C2uR+aNijUdbWFvBMr20lzYy+NxypoaxT9MJZK+0dbM0ZXh3qBM9n/A/7+DVZ9S+grLWHM0S8K6/MnJqDsNT1C1VxcDjRf9xDuBH1Bqc0zV4pF/usiL7wO3Qf08qaUuWN7ljOqWmQPpwzeki6Xelo6Zw17bx9WP4x4q4J6r0l4eJ8VGq/xOKafWLY/d3G+3n8CXt+zDkar+ventH1H7y4t0WU/wDUi6T/ADFFy292Dw0uick9aaUVMa3sKqf46bm9XafMQgnRl/z1RrDRG0LUzc2EqXClShjm74+hFWe31jR7pTFfbLSf8lyo2/s1E9L12Ut/YdJ6h0/5ONCje+8UzN8JdplDub33Vl76R0bVrUPJbwlfEsOP6EVAH0SdKaQwob61PhGKzR/UY5Gh5Trr2RTWw250iMqSmGqH1D07azjriRmPuoo7TrKyEzFr7UIl7KGmO0H65HI/Q03qlpr1lMX067t7yPvsuECn+a0U099MlStdoq0+hXNiSbKV4lByAvMA/pVa1yHWp4kEkolSItjbyPOrfd+qri1k4et6RJbP4cE7f2NaTV9NuiJHyqnzyrVGXLHtbMt48d9J6OdWWpXFjIwuEcM3k1cvS+sWyTpIkRd4x+bx9RU3D6MudWXiRQolu/MSzdK4+g7mpLTvsntRMJJtSk/S3i2j+Zpz8mGuxM4Ll9EzpWqrfWj8Ft8p5NzxjByeVNXPqKCyvFS6kT6pnn5qStvRWlWjmRbYzSn8cspc0UfTtvHh0toef0FZqzLfSNM4nrsgU9W2DoUuJu6YbuakrDXLaR4Z0u4ZeofLLg8iT5p46NaiRxtSo280SGT8Ma4NCs/9oL4eumTsMym0lt4p264xHKVxzw27P71JW1xFHcxysElX4gPI8pJIOMLgeSOxrnr6YIZz8OxVh5Q4pC3N9DkLdybQ2cMc0ycyAeJnQ3vFj02VGknbEMqdABbm+ek+1PySRZ1EQ/dJJwjm3PW4253HNc7utbuveNsqR3PmlSeqZ+MvFtt0QjVAEf2GDRq5YtxSL9qN4Rcj7+ZF485wihs4Tzihbq8aO2eRSfu7cJHEPG8IvPn9c1Rl9VuZg86ybkd+aeVYYwfrTsnrGzBEbT8K4KKmW7EKciiXZT2vZdbx1SSeNrgpAZmhO0AlESPx+9OmR3/xm+HeSVsnIZtka5Hf381U7f1FaTueFKjM+7PP+h980dJq8Gw9W947d+H1/mbBU1ekTsl7mYi0luXk4X3G/ftG4PK/JeXjFHXUKw2l4kv30EMJQRpyBZ25hefseVVqbUofipCg3txY93CP4ETwfapA3QTljd0g25RsggL8pP5vNTRWySnkgJw8kaRO4gMbrldsQywx701Ni7tnk4MkqTlpyIvwFBhFPPye4oSa7YGV4WRJY0kmEsvNCH59vJFIe6QyCNVMzx7cyM+P8TqYkD2FVovZIvKxuXHEMsUbRI0e/aEKpvZlPk1qzjit5J51h4KcE3Ep24Qt3DD3YZqOhvZLrbcQkO+ZJ4y64Lk9KqFNSCsYIrndcyMt03EUOwIG0Z5Y7AHkassbtoZJNNKLOJrh8xxytuVUI6mJBPzN2oyZreCaS8SMo2xI1dSTiUllVSAewph7uSNUuGkfhRwh/bfI5xvxnOfaiLnYIkt/iN3DDlUQnc+1cBm59wTVECNPlmtbQC3uQ8vBwHQE7PJPP3PIGpmxvZ5LpI7WQ288WZJ45flkc+AT7VW1kjluV3K0rw8GFnV9g3Bc7F96Nt7uK1hEl3A7243RmNSXJJ7lfpVb7JrZZ7q7gj+OliY2VwkWxt6bklJPzAear8yG6N0iMktrJINs+d6BCMHpPyjPY0TdXEtunCSUPFCVkt+MmQA3LY1QckttA43LJDh2EkTIXQofKkeB3FW3spLXoy8sluJFe6tOEyOpEtvN3K5A5HsTVe+0S/FlZvp9heDiyMXuguVwh/DVyWBpobi8spE4siDgyYLLuH4yK476h0C9+MvL3U9ZtOKnOTckhJz2GMUi7S/Ufjh12Vq81iOGQpADK4GM+KBGrK75u23+yNnb/KrlpnovT7xVeW7uPeQqUjVP9aXq3o/RIJC9jrWEA5pKnEP7EYparGhrnIQVh6t+HjxDEn06sVM232m6lapiKP8A+6qrqAjtHcW9ykqfn4QUUDEbq6fCEhPz7f8AQVaww+9APLS6OlRfbHrKKOT09J9r2ryKeLhVrnSxQwHsZZ/4qDvrZ75gJZSEHZI+Qq1jhvsrnaWy1ar631DUVkjlMHCfvuhTP88VWZrq2Dl3ljH0oFdJtgfvTIf1eiobbTIGDMkf6NzpimJ9bA5VXsEkvYJH2W4eZ/ZFqX0XQ76+mHGItovbu5pdsVkfZY2+5j+QYqzWcKWVqZdWuxbp/wBuI9R/eqrJpalFxG3uiSsbPT9AtpJGYM4HOqR6hlvPVWoDinhWkfKKKndZ1a0vZAFYxW6fLGtAf2zDAhS3TqocU1L5L2Fdw1p+id0j05p1iqyXEg3ewqd/tsRxGCxAhT89c2vda5Zlm6vCLUZJrM8iGOIlFPc0xeNeR7oW/Kx41qS+3/qHT7GQvj4u89254qm6xrd7rNzm6lOwfKngVDxBt+c0akXTla24vGnH2YcvkXl6foVDyXqp+JRkUmKPfgYotIgUw3itIhIdSMSeduKdWE7A6kL7CshAQdt2afRcEhurNQhqElCQ9HFg4UY6famkVUmww3MRS0CCRer3z9KhBSRuFyx2oKIiUSI+07cUJFEz790tLiwikuS1WUGxRCR1Ctu+tOnYJNidePNC24YFAsg5jOKPhiTmZpf2WoQy3uoUdt8O588jUqmolCPuht9qicxf4artUHJPmkG4cZ2CoTZKSTSyOW2DnWUJFY6ndxrPbwyNE3Y7e+OX+1ZUIS//AOob0PJ6S9WSalaRH+yNXdpo/aKbu8dcrVgvNq+hXqv05p3qnQ7rSNYg41pcLg+6nwynwwrxj9p/2Ya16CuJJJI3vtGLfdX8acv0kH4GqmRMoJlY520jmjOKWjNz2fLSTzyaosb55xSpEA+VS1b2DaTWu3yioQQqZI3dK1rzhKXgnJrC2cBTVEGt2M8q3sbHV05reAPNZnL99q1CCVQZpfQmQp3Vo1o/PioENnx+atHP1WnD+u6kyHKjcahBg4ptwc5XpaiFWkkEZqiBNh6i1GwwOIZYvZqunp7X7TVJBG8QE5/A3mufOoNIXfBIHiJDg5BFJyePNrr2Ox+RcPvtHZLqw0y4UC4WSFqip/TtrA/Hsb94m/hqL9J+uoy622sRhj2Ehq2XWkaTfZuIJnRX7hTyrmPHeJ6o6c5Iyrcjmh6ne268Jpo3bwfD/rT97JYX0rx6hZm3uvLwnBqPh9HxkiS0v3Vv1zUre6VI9uj3a8WeAfOnd1pb4p9BrlrsgLnR2G86bqQb2SbK1HY9SW6iT4fip/BMDipiezuYUeS3uEuIDzjLLzH0NQL+sJNPkMF3buhFNjlXSWxdNT2+h59V1qH/AMxpbsvuMGj7DUjewkPplxt7MFwcUBD6ysZKOs/V1px14RCy+N3n6VKmtfxKmp3/ACJbTYEniISSexvUPJG5hx4IoXVmurReJe2CzL//ADFo21v5VK295aaqhEXQ3cx7sEfVaMWSW15XS/E2+P8AEUdaD6+4pO9Psdra6Ktbay1xGotdQSVDy4Vynn2zT819fw4CQFPfY+R+wajNW9KaXrUEklq/CZ/+pb/7iqxcaR6o0dOHbzJfW47e/wDI02VF+n3/ALi26n2iVe6mkPVdpb57h4iprHtI3jImvBsPsh5/0qnXOv6lZ3IS+sni90YYzSF9UqrkxQbP8r4o349/QCzz9lytDDpLmTTLyaFvIQsFP6gjBqb071qwdY72PLE/PFyz+xqjWfqW3mlRJriZM+T4P1qyn4p4v7vfbfYNyz+hFKqNPVoOa33Jb5LnTdSffK5hn/O67Sf18GkmC504kQmOW3IyA3Nf+VqgXUl9ZHfezzIh/Gy7lP8AKmrf1IYz91ew/tJj+hqvhbX6h/Ml/Iv009lPEY7uHgsfEo3of3qJl9NaWkwvbK3jinj5h0AdM/pUdbeqeIhjuGhbP1WjkuLKeEmGWS2lx+Dt/Sg41Hovc2SC63rEciFre1vUBydrlG/k1SU3re2to83dtfW/0aAt/pVWfUmgIR5YZfqrEU0+vQZIfKsPCuKtbf0U0l9kpc/aVZSzhLRJnc/91hEKLi1bWr5cxWkCIfLTE1WJryzulxKIWz4YZrdsIbMv8E00Le0Lkf0om19IpJ/bLTNa+oCg4Ulov/pJqE1CD1SjnrtQvvwyRS7fX9YgxzEq/wD1Uwf6VL23rKE4F7H8O/8AmDLVLa9FtoqLj1OCeMYni94gKBvRqX4bzhP7PFXR01LTbsk28iK58xNTU9vFOmGWGX+hNUsjT20Timujk9x/bUTcvh5/5qaBk1i/tP8AzdlNH9RzFdTm0mMPmJSi+zrkUw9jbpkONv18U1eTP+qRb8dv1Rzaw1S61O6W3s1cyv7tgD6mr1o/pC2Di4vm+Muv4uUafoKReaPZOemGBm91Az/ShHs7iFDHb6hdW6/k37hV1lVfw6JONz/LsmdRtLeEmNJAzeQAABUY+RksRFEPNATRawif3a6smH1jINQVxFqsc/Eu+Hc/R35D9qGI3/qCda+iZn1IQk/CtNK3jhUOmu6+ZCIljiT+OQk01baoUwLizH/oepFNTsJFxLFIn+YU2bqFpIW5m+2G23qXV1hKXUEMy4IO1/HtRCep03h723m3gY+mKjVm0yQnZcJ/OnkitpM7Lgf61XzUvaJ8Uv0WnS/VEU8LOs53oeIQqc8g8gPpUrY6iqOBFhIiJD08+ZfPn+tc+NljmjQtWRG5TIbhon8BLE1azp+0U8P9M6DDexmeS4eba7sOIXQnIG7aRjkAK1dagZz8O8siQSKqfdDPIjLFzVJOo3XCAWZF9y58e1NL6iFrOeLIJeQGE5du1HOSa9AOKk6RaXbIslwyRq0avJxHk3MD2GB4apSxmCTKbKZ4eGoJdebOW+h8DPOubw+pLI7XeV+s8woJ5nyaN/8AENmk4drwbgvIueaY5csUS0C9/Z2DVuLe2KXmmTPLEiES27gbgeeSRVaeZ3me9mHw9vbwnIZ+WAPlPPzUInriK1iilnu05rlXi55/XyapHrv7SE1Urb2Ra3g2sJUzuMhNE+/RU9DmoetrqbUzdxfEWkpHyRNlB+lRnqH1He62sCX1w8qQtvUNjv8AXFUu4v7iR/7tavt95DSBBqd1jiSiJfaMYpfwJvlTD+ZpalE/eazLG0hdwGf3J/0qNe/u7o4Xe6/XpX+VLs9Lhg5ytl/c8zUvFbjkUXb7O3+woNxPpbGauvbB7DT1OJbuQu3gf8Cj5wI4SXPBT2HNjW3IskMkp2Z7F/meqzquvIHIB4svgDslVMVkfRVVONdi72W5fKW68JKj1jvS/wB7dlB7JTB12X/tinEnvbv/AAoBWpRULtIz1c2+gj4ZOG+55HY+SaJs4GMgjhgLuewAyakNB9KanqTh7h+DBV9sbLTtHhdLeQK4Xql7kn2FIyZVPSex+PE67fRUDBf6dbPPLHwVA7Z51V7o3uoTGS4d/oParRr+pRqCbubCZJCZqlahrbSkx2i7E96Px4qu0hee5nrY1eOLY4Lbn9qj3mklPU2BWLEz82OaIWHHiuhMKUc6rdDEUO40RFF4aiOEBjae4p5YChI+ajBGuCcqF80QsTxyFKeWE5wnVRB2lTyP61CCYgwUcxR6gIgG3d5JWmFj57IuvlT8MTpyUHa/cVCx22LFnKLtXwWoqKbgmTGGV6bXCHhOdyjuKeJjc4VdqeBtqEMVScOqncexpS2pkIQdPvup+FTtMh+VOQog7NvYoh+Yt/pVkBCqI7lRuXsPrSlAwvbtzC0/FAkjoJSW9wrUQ+yMvtUJj5UTnUKGLe0Z87lZM9jTjyRwkJjbs/cmlocKsksp2k4O5sU05AWTYNuTydeZxVkFxbXkzOJGZz+FamNB02+17VoNL0yHN1O2xBjkg8u30FAenNE1X1Dqa2GiW01zKe/tH9XPYCvVX2Yegbb0dYM8sgutVnUCe58AfkT2WoQnPTXpuw0LQrLTLe3SaO2jCcRl5ue5J/Uk1lWDl7VlUCapEsaTI0UqK8bgqysMgj9KysqEPNf/AOo70N6b0TTG1HR9Jgsbt87jblkU/wDoB2/0rzMJHK82NZWULCXoZNzKC+G7jnyFPcR9g6jWVlQsaeR/zGkcVw3JjWVlQghZHz8xrUk0m75zWVlQIQs0n5zTjyvsHUaysqMFCVmk2nrNKR22dzWVlQI0ZH/Ma1xH2nqNZWVRBKyP+Y028jfmNZWVaIDOx586tXofUrxbxYluHEf5c1lZSfJX+Wxnif8AkR1OYBLcTJ0y/mHI1L6LczSoeJIzcvNZWVxH6O4vZWvUsr2Wrf3VjFvbq2+ab1W2hkVi8SE/pWVlX/QuvsijptkUObSD/wBgoXUNG09BlLZAfoTWVlOiq37M1pEnLZwWttFPbx8OYEYZSQaumhTyXEKcYh+XlRWVlKy+jTiIT1SBYagsll9w7DmU5ZqZhuZZIUMj7jjyBWVlAvSGz7A9UxIhEiow+qiq7eWFo6kvbxE/5RWVlHLYuktiTpViYudrF/KntAcxXrwR7RDtPRtGKysqNt7Il2TW4id0AXYRzG0VXfVOkafwXf4SIP7gYrKyixNpgZUtFJe1h2t92vIcqYs55IX+6cp/l5VlZW99yZJ/kWO01G6mi+9l3/5lB/2oq3jSRwXRCfqorKysdD0TllGkcO5EQN77RWXMzxQO0ZCt7hRWVlJfscRRmklT7xy2TzzUnBZWrx9dvCf1QVlZVopegW6sraLqjhRG9xyom1vrlYcLM4FZWVb9EXsJ0nVb2RiHuGYfUA1M3RJTJ71lZS6GSQ2qxoqFlRQ3uBioZ2baJM9Y7N5rKyrglCVuZth6/wCgpqWRyvNjWVlEC/Q1GdmdoUf+kUFd3c+35/6CsrKOPYqgCaRj3x/7RQy3c6HpfH7CsrK0yKY9/aN0EJExz+gqJv8AVL522tdSlfbNZWU7DK36Ayt6Ju0ZjaLk+KLgjQ91FZWVlr7HT6Q5qEzw2n3RC/ooqChkZtxZiTWVlFg/iVk/kC391PIIUeVigXkKmtCt4RDuEa7vfFZWU7L/AAEz/MliBsbkP5UBdSum0KxArKysmP2a2H6eqi2L7Rv9yM1K6M5aAyttMn5ioNZWUqgoKjr9xNJNKXkJNViFVL8xWVldXxv/ABnO8j+ZP2FtDxR90n8qteiqodcIn/tFZWVj8hs1eMlosd/cSpb8NHKoe4HKqp6yvri2shwJNn6AVlZWfB/OR+X+DObSTyTyl5nLv7mkKTWVld9HAodhmf3H8hTyzybT1D+QrKyoQfjkYrzY0/buwQ4JrKyoQJilfA6jRCyNwm6jWVlQsJs2PvRkv3Uq8Pp+78VlZU+yDFq7fH9/NTNuSZpM1lZVsiGEc4nbp3DsdorczM3D3HPTWVlUUG25PBl/Qf607GxM/M+aysqyAs8jG4lyfxHxV6+yjQ9O1/1BaW+r2/xELd03soP/ALSKysqyHq/TdJ0/RbNLXSbOC0tx2jhQKKkKysqgTdZWVlQh/9k=", own: true },
  "ful-sandwich": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Foul_with_tahina_and_pita_bread_at_Agasi%2C_Lajpat_Nagar%2C_Delhi_%282025-10-04%29.jpg/250px-Foul_with_tahina_and_pita_bread_at_Agasi%2C_Lajpat_Nagar%2C_Delhi_%282025-10-04%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Foul_with_tahina_and_pita_bread_at_Agasi%2C_Lajpat_Nagar%2C_Delhi_%282025-10-04%29.jpg/960px-Foul_with_tahina_and_pita_bread_at_Agasi%2C_Lajpat_Nagar%2C_Delhi_%282025-10-04%29.jpg", credit: "صورة: Contrapunctus-1 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Foul_with_tahina_and_pita_bread_at_Agasi,_Lajpat_Nagar,_Delhi_(2025-10-04).jpg" },
  "tamia-sandwich": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Falafel_in_a_pita.jpg/250px-Falafel_in_a_pita.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Falafel_in_a_pita.jpg/960px-Falafel_in_a_pita.jpg", credit: "صورة: Israel_photo_gallery · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Falafel_in_a_pita.jpg" },
  "liver-sandwich": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Alexandria_delight_Liver_sandwiches.jpg/250px-Alexandria_delight_Liver_sandwiches.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Alexandria_delight_Liver_sandwiches.jpg/960px-Alexandria_delight_Liver_sandwiches.jpg", credit: "صورة: Bastique · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Alexandria_delight_Liver_sandwiches.jpg" },
  "sausage-sandwich": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Sausage_bap_-_Cadence_Clubhouse%2C_Newhaven_Fort_2025-05-06.jpg/250px-Sausage_bap_-_Cadence_Clubhouse%2C_Newhaven_Fort_2025-05-06.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Sausage_bap_-_Cadence_Clubhouse%2C_Newhaven_Fort_2025-05-06.jpg/960px-Sausage_bap_-_Cadence_Clubhouse%2C_Newhaven_Fort_2025-05-06.jpg", credit: "صورة: Andy Li · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Sausage_bap_-_Cadence_Clubhouse,_Newhaven_Fort_2025-05-06.jpg" },
  "shawarma-sandwich": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Shawarma_Sandwich.jpg/250px-Shawarma_Sandwich.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Shawarma_Sandwich.jpg/960px-Shawarma_Sandwich.jpg", credit: "صورة: Siqbal at English Wikipedia · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Shawarma_Sandwich.jpg" },
  "burger": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Big_Mac_hamburger.jpg/250px-Big_Mac_hamburger.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Big_Mac_hamburger.jpg/960px-Big_Mac_hamburger.jpg", credit: "صورة: Evan-Amos · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Big_Mac_hamburger.jpg" },
  "pizza-slice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Two_pizza_slices.jpg/250px-Two_pizza_slices.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Two_pizza_slices.jpg/960px-Two_pizza_slices.jpg", credit: "صورة: Douglas Perkins · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Two_pizza_slices.jpg" },
  "fried-chicken": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/250px-Fried-Chicken-Set.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/960px-Fried-Chicken-Set.jpg", credit: "صورة: Evan-Amos · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried-Chicken-Set.jpg" },
  "fried-chicken-thigh": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/250px-Fried-Chicken-Set.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/960px-Fried-Chicken-Set.jpg", credit: "صورة: Evan-Amos · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried-Chicken-Set.jpg" },
  "fried-chicken-wing": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/250px-Fried-Chicken-Set.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/960px-Fried-Chicken-Set.jpg", credit: "صورة: Evan-Amos · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried-Chicken-Set.jpg" },
  "fried-chicken-drumstick": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/250px-Fried-Chicken-Set.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/960px-Fried-Chicken-Set.jpg", credit: "صورة: Evan-Amos · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried-Chicken-Set.jpg" },
  "nuggets": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Chicken_nuggets_on_a_plate.jpg/250px-Chicken_nuggets_on_a_plate.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Chicken_nuggets_on_a_plate.jpg/960px-Chicken_nuggets_on_a_plate.jpg", credit: "صورة: Jiafei Slay Queen · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Chicken_nuggets_on_a_plate.jpg" },
  "hotdog": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Hot_dog_01.jpg/250px-Hot_dog_01.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Hot_dog_01.jpg/960px-Hot_dog_01.jpg", credit: "صورة: stu_spivack · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Hot_dog_01.jpg" },
  "pasta-mince": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Home-made_pasta_bolognese.jpg/250px-Home-made_pasta_bolognese.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Home-made_pasta_bolognese.jpg/960px-Home-made_pasta_bolognese.jpg", credit: "صورة: JIP · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Home-made_pasta_bolognese.jpg" },
  "potato-chicken": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Pollastre_al_forn.jpg/250px-Pollastre_al_forn.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Pollastre_al_forn.jpg/960px-Pollastre_al_forn.jpg", credit: "صورة: E4024 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Pollastre_al_forn.jpg" },
  "chicken-liver": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Fried_Chicken_Liver.jpg/250px-Fried_Chicken_Liver.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Fried_Chicken_Liver.jpg/960px-Fried_Chicken_Liver.jpg", credit: "صورة: Kevin628 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried_Chicken_Liver.jpg" },
  "chicken-soup": { thumb: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Bowl_of_chicken_soup.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Bowl_of_chicken_soup.jpg", credit: "صورة: RWS · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Bowl_of_chicken_soup.jpg" },
  "veg-soup": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/-2022-02-01_Bowl_of_spring_vegetable_soup%2C_Trimingham%2C_Norfolk.JPG/250px--2022-02-01_Bowl_of_spring_vegetable_soup%2C_Trimingham%2C_Norfolk.JPG", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/-2022-02-01_Bowl_of_spring_vegetable_soup%2C_Trimingham%2C_Norfolk.JPG/960px--2022-02-01_Bowl_of_spring_vegetable_soup%2C_Trimingham%2C_Norfolk.JPG", credit: "صورة: Kolforn (Kolforn) · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:-2022-02-01_Bowl_of_spring_vegetable_soup,_Trimingham,_Norfolk.JPG" },
  "stuffed-zucchini": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kousa_Mahshi.jpg/250px-Kousa_Mahshi.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kousa_Mahshi.jpg/960px-Kousa_Mahshi.jpg", credit: "صورة: Bazel · ملكية عامة · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Kousa_Mahshi.jpg" },
  "spinach-stew": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Sabanekh.jpg/250px-Sabanekh.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Sabanekh.jpg/960px-Sabanekh.jpg", credit: "صورة: Ibcresgjn · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Sabanekh.jpg" },
  "peas-carrots": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Peas_and_carrots_%2819675818713%29.jpg/250px-Peas_and_carrots_%2819675818713%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Peas_and_carrots_%2819675818713%29.jpg/960px-Peas_and_carrots_%2819675818713%29.jpg", credit: "صورة: terri_bateman · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Peas_and_carrots_(19675818713).jpg" },
  "green-beans": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%D0%91%D0%BE%D1%80%D0%B0%D0%BD%D0%B8%D1%98%D0%B0_-_%D0%BA%D0%B0%D0%BA%D0%BE_%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%BE_%D0%B1%D0%B5%D0%B7_%D0%BC%D0%B5%D1%81%D0%BE.jpg/250px-%D0%91%D0%BE%D1%80%D0%B0%D0%BD%D0%B8%D1%98%D0%B0_-_%D0%BA%D0%B0%D0%BA%D0%BE_%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%BE_%D0%B1%D0%B5%D0%B7_%D0%BC%D0%B5%D1%81%D0%BE.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%D0%91%D0%BE%D1%80%D0%B0%D0%BD%D0%B8%D1%98%D0%B0_-_%D0%BA%D0%B0%D0%BA%D0%BE_%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%BE_%D0%B1%D0%B5%D0%B7_%D0%BC%D0%B5%D1%81%D0%BE.jpg/960px-%D0%91%D0%BE%D1%80%D0%B0%D0%BD%D0%B8%D1%98%D0%B0_-_%D0%BA%D0%B0%D0%BA%D0%BE_%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%BE_%D0%B1%D0%B5%D0%B7_%D0%BC%D0%B5%D1%81%D0%BE.jpg", credit: "صورة: Orhidejasonce · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:%D0%91%D0%BE%D1%80%D0%B0%D0%BD%D0%B8%D1%98%D0%B0_-_%D0%BA%D0%B0%D0%BA%D0%BE_%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%BE_%D0%B1%D0%B5%D0%B7_%D0%BC%D0%B5%D1%81%D0%BE.jpg" },
  "white-rice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/250px-A_bowl_of_rice.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/960px-A_bowl_of_rice.jpg", credit: "صورة: Douglas Perkins · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:A_bowl_of_rice.jpg" },
  "steak": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Steack_sauce_au_mad%C3%A8re.jpg/250px-Steack_sauce_au_mad%C3%A8re.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Steack_sauce_au_mad%C3%A8re.jpg/960px-Steack_sauce_au_mad%C3%A8re.jpg", credit: "صورة: _e.t · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Steack_sauce_au_mad%C3%A8re.jpg" },
  "shrimp": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Grilled_Shrimp_Kebab_and_Basmati_Rice%2C_Saba_New_Orleans_April_2025.jpg/250px-Grilled_Shrimp_Kebab_and_Basmati_Rice%2C_Saba_New_Orleans_April_2025.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Grilled_Shrimp_Kebab_and_Basmati_Rice%2C_Saba_New_Orleans_April_2025.jpg/960px-Grilled_Shrimp_Kebab_and_Basmati_Rice%2C_Saba_New_Orleans_April_2025.jpg", credit: "صورة: Paul Lowry · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Grilled_Shrimp_Kebab_and_Basmati_Rice,_Saba_New_Orleans_April_2025.jpg" },
  "squid": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Deep-fried_Calamari_Rings.jpg/250px-Deep-fried_Calamari_Rings.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Deep-fried_Calamari_Rings.jpg/960px-Deep-fried_Calamari_Rings.jpg", credit: "صورة: Ceeseven · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Deep-fried_Calamari_Rings.jpg" },
  "tea": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Cup_of_black_tea.JPG/250px-Cup_of_black_tea.JPG", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Cup_of_black_tea.JPG/960px-Cup_of_black_tea.JPG", credit: "صورة: AntanO · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Cup_of_black_tea.JPG" },
  "turkish-coffee": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Turkish_Coffee_with_Crema.jpg/250px-Turkish_Coffee_with_Crema.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Turkish_Coffee_with_Crema.jpg/960px-Turkish_Coffee_with_Crema.jpg", credit: "صورة: Garrett Ziegler · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Turkish_Coffee_with_Crema.jpg" },
  "nescafe": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Instant_coffee_with_milk%2C_Rostov-on-Don%2C_Russia.jpg/250px-Instant_coffee_with_milk%2C_Rostov-on-Don%2C_Russia.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Instant_coffee_with_milk%2C_Rostov-on-Don%2C_Russia.jpg/960px-Instant_coffee_with_milk%2C_Rostov-on-Don%2C_Russia.jpg", credit: "صورة: Vyacheslav Argenberg · CC BY 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Instant_coffee_with_milk,_Rostov-on-Don,_Russia.jpg" },
  "cola": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Cola_glass_%284343698290%29.jpg/250px-Cola_glass_%284343698290%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Cola_glass_%284343698290%29.jpg/960px-Cola_glass_%284343698290%29.jpg", credit: "صورة: Lee Haywood from Wollaton, Nottingham, E · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Cola_glass_(4343698290).jpg" },
  "mango-juice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Glass_of_Mango_Juice.jpg/250px-Glass_of_Mango_Juice.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Glass_of_Mango_Juice.jpg/960px-Glass_of_Mango_Juice.jpg", credit: "صورة: Lisa Pinehill · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Glass_of_Mango_Juice.jpg" },
  "orange-juice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/250px-Orange_juice_1_edit1.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/960px-Orange_juice_1_edit1.jpg", credit: "صورة: Agency of the United States Department o · ملكية عامة · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg" },
  "guava-juice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Guava_juice_%283110765359%29.jpg/250px-Guava_juice_%283110765359%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Guava_juice_%283110765359%29.jpg/960px-Guava_juice_%283110765359%29.jpg", credit: "صورة: Eugene Peretz from Northampton, MA, USA · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Guava_juice_(3110765359).jpg" },
  "lemon-juice": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Glass_of_lemonade.jpg/250px-Glass_of_lemonade.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Glass_of_lemonade.jpg/960px-Glass_of_lemonade.jpg", credit: "صورة: Lemur12 · نسب المصنّف · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Glass_of_lemonade.jpg" },
  "sobeya": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/%D8%B3%D9%88%D8%A8%D9%8A%D8%A7_%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A9_%D9%85%D8%B6%D8%A7%D9%81%D8%A7_%D8%A5%D9%84%D9%8A%D9%87%D8%A7_%D9%82%D8%B1%D9%81%D8%A9.jpg/250px-%D8%B3%D9%88%D8%A8%D9%8A%D8%A7_%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A9_%D9%85%D8%B6%D8%A7%D9%81%D8%A7_%D8%A5%D9%84%D9%8A%D9%87%D8%A7_%D9%82%D8%B1%D9%81%D8%A9.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/%D8%B3%D9%88%D8%A8%D9%8A%D8%A7_%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A9_%D9%85%D8%B6%D8%A7%D9%81%D8%A7_%D8%A5%D9%84%D9%8A%D9%87%D8%A7_%D9%82%D8%B1%D9%81%D8%A9.jpg/960px-%D8%B3%D9%88%D8%A8%D9%8A%D8%A7_%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A9_%D9%85%D8%B6%D8%A7%D9%81%D8%A7_%D8%A5%D9%84%D9%8A%D9%87%D8%A7_%D9%82%D8%B1%D9%81%D8%A9.jpg", credit: "صورة: Mo Hany.Afife · ملكية عامة · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%B3%D9%88%D8%A8%D9%8A%D8%A7_%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A9_%D9%85%D8%B6%D8%A7%D9%81%D8%A7_%D8%A5%D9%84%D9%8A%D9%87%D8%A7_%D9%82%D8%B1%D9%81%D8%A9.jpg" },
  "rayeb": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Buttermilk_glass.jpg/250px-Buttermilk_glass.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Buttermilk_glass.jpg/960px-Buttermilk_glass.jpg", credit: "صورة: Dr. Satish Upalkar · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Buttermilk_glass.jpg" },
  "qatayef": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg/250px-%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg/960px-%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg", credit: "صورة: Fjmustak · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg" },
  "zalabia": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Zlabia_%28P%C3%A2tisserie_orientale%29.jpg/250px-Zlabia_%28P%C3%A2tisserie_orientale%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Zlabia_%28P%C3%A2tisserie_orientale%29.jpg/960px-Zlabia_%28P%C3%A2tisserie_orientale%29.jpg", credit: "صورة: Opsylac · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Zlabia_(P%C3%A2tisserie_orientale).jpg" },
  "loqmet-elqadi": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Lokma123.jpg/250px-Lokma123.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Lokma123.jpg/960px-Lokma123.jpg", credit: "صورة: Satirdan kahraman · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Lokma123.jpg" },
  "kahk": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Kahk.jpg/250px-Kahk.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Kahk.jpg/960px-Kahk.jpg", credit: "صورة: Michelle Sym · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Kahk.jpg" },
  "termes": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ciotola_di_lupini.jpg/250px-Ciotola_di_lupini.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ciotola_di_lupini.jpg/960px-Ciotola_di_lupini.jpg", credit: "صورة: Lupino · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Ciotola_di_lupini.jpg" },
  "cottage": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/01._varenyky_with_cheese_-_cottage_cheese.jpg/250px-01._varenyky_with_cheese_-_cottage_cheese.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/01._varenyky_with_cheese_-_cottage_cheese.jpg/960px-01._varenyky_with_cheese_-_cottage_cheese.jpg", credit: "صورة: Валентина Тимків · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:01._varenyky_with_cheese_-_cottage_cheese.jpg" },
  "tuna": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Lata_de_at%C3%BAn-Albo.jpg/250px-Lata_de_at%C3%BAn-Albo.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Lata_de_at%C3%BAn-Albo.jpg/960px-Lata_de_at%C3%BAn-Albo.jpg", credit: "صورة: Tamorlan · CC BY 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Lata_de_at%C3%BAn-Albo.jpg" },
  "oats": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Rolled_Oats.jpg/250px-Rolled_Oats.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Rolled_Oats.jpg/960px-Rolled_Oats.jpg", credit: "صورة: Gaurav Dhwaj Khadka · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Rolled_Oats.jpg" },
  "peanut-butter": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Peanut_butter_glass.jpg/250px-Peanut_butter_glass.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Peanut_butter_glass.jpg/960px-Peanut_butter_glass.jpg", credit: "صورة: Shisma · CC BY 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Peanut_butter_glass.jpg" },
  "mixed-nuts": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/MixedNutsInGlassBowl.JPG/250px-MixedNutsInGlassBowl.JPG", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/MixedNutsInGlassBowl.JPG/960px-MixedNutsInGlassBowl.JPG", credit: "صورة: Simon Speed · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:MixedNutsInGlassBowl.JPG" },
  "peanuts": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Roasted_peanuts_in_a_bowl.jpg/250px-Roasted_peanuts_in_a_bowl.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Roasted_peanuts_in_a_bowl.jpg/960px-Roasted_peanuts_in_a_bowl.jpg", credit: "صورة: Chandapiwa Malema · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Roasted_peanuts_in_a_bowl.jpg" },
  "pistachio": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Pistachio_Nuts_%28Unsplash%29.jpg/250px-Pistachio_Nuts_%28Unsplash%29.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Pistachio_Nuts_%28Unsplash%29.jpg/960px-Pistachio_Nuts_%28Unsplash%29.jpg", credit: "صورة: Mohd Radhi Noror Gumiet mohdradhi · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Pistachio_Nuts_(Unsplash).jpg" },
  "honey": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Honey_jars.jpg/250px-Honey_jars.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Honey_jars.jpg/960px-Honey_jars.jpg", credit: "صورة: Deerpeter · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Honey_jars.jpg" },
  "jam": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Fruit_jam.JPG/250px-Fruit_jam.JPG", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Fruit_jam.JPG/960px-Fruit_jam.JPG", credit: "صورة: Eurico Zimbres · CC BY-SA 2.5 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fruit_jam.JPG" },
  "whey": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Bodybuilding_supplement_high_protein_drink_mix_700g.jpg/250px-Bodybuilding_supplement_high_protein_drink_mix_700g.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Bodybuilding_supplement_high_protein_drink_mix_700g.jpg/960px-Bodybuilding_supplement_high_protein_drink_mix_700g.jpg", credit: "صورة: Mike1024 · ملكية عامة · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Bodybuilding_supplement_high_protein_drink_mix_700g.jpg" },
  "raisins": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Raisins_01.jpg/250px-Raisins_01.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Raisins_01.jpg/960px-Raisins_01.jpg", credit: "صورة: Paweł Kuźniar (Jojo_1, Jojo) · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Raisins_01.jpg" },
  "dark-chocolate": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Green_and_Black%27s_dark_chocolate_bar_2.jpg/250px-Green_and_Black%27s_dark_chocolate_bar_2.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Green_and_Black%27s_dark_chocolate_bar_2.jpg/960px-Green_and_Black%27s_dark_chocolate_bar_2.jpg", credit: "صورة: Mx. Granger · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Green_and_Black%27s_dark_chocolate_bar_2.jpg" },
  "ice-cream": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Mango_Ice_Cream_Scoop.jpg/250px-Mango_Ice_Cream_Scoop.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Mango_Ice_Cream_Scoop.jpg/960px-Mango_Ice_Cream_Scoop.jpg", credit: "صورة: Sannidhishetty · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Mango_Ice_Cream_Scoop.jpg" },
  "biscuit": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Breakfast_tea_biscuits.jpg/250px-Breakfast_tea_biscuits.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Breakfast_tea_biscuits.jpg/960px-Breakfast_tea_biscuits.jpg", credit: "صورة: JogiAsad · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Breakfast_tea_biscuits.jpg" },
  "chips": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Opened_bag_of_Ruffles_All_Dressed_potato_chips.jpg/250px-Opened_bag_of_Ruffles_All_Dressed_potato_chips.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Opened_bag_of_Ruffles_All_Dressed_potato_chips.jpg/960px-Opened_bag_of_Ruffles_All_Dressed_potato_chips.jpg", credit: "صورة: Ser Amantio di Nicolao · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Opened_bag_of_Ruffles_All_Dressed_potato_chips.jpg" },
  "instant-noodles": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Production_of_instant_noodles.jpg/250px-Production_of_instant_noodles.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Production_of_instant_noodles.jpg/960px-Production_of_instant_noodles.jpg", credit: "صورة: Portal Vlade APV · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Production_of_instant_noodles.jpg" },
  "toast": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Toast-2.jpg/250px-Toast-2.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Toast-2.jpg/960px-Toast-2.jpg", credit: "صورة: Rainer Z ... · CC BY-SA 3.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Toast-2.jpg" },
  "brown-bread": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg/250px-Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg/960px-Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg", credit: "صورة: Veganbaking.net · CC BY-SA 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Vegan_no-knead_whole_wheat_bread_loaf,_sliced,_September_2010.jpg" },
  "milk-choc": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Chocolate_milk.JPG/250px-Chocolate_milk.JPG", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Chocolate_milk.JPG/960px-Chocolate_milk.JPG", credit: "صورة: stevepb · CC0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Chocolate_milk.JPG" },
  "cauliflower": { thumb: "https://upload.wikimedia.org/wikipedia/commons/4/42/Fried_cauliflower_with_agliata.jpg", hero: "https://upload.wikimedia.org/wikipedia/commons/4/42/Fried_cauliflower_with_agliata.jpg", credit: "صورة: Krista · CC BY 2.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Fried_cauliflower_with_agliata.jpg" },
  "water": { thumb: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Glass_of_water_on_vintage_sheet.jpg/250px-Glass_of_water_on_vintage_sheet.jpg", hero: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Glass_of_water_on_vintage_sheet.jpg/960px-Glass_of_water_on_vintage_sheet.jpg", credit: "صورة: Zmrob25 · CC BY-SA 4.0 · ويكيميديا كومنز", creditUrl: "https://commons.wikimedia.org/wiki/File:Glass_of_water_on_vintage_sheet.jpg" },

};
window.DISH_ALIASES = {
  "arugula": "روكا روكيت",
  "baba": "متبل",
  "baladi": "خبز خبزة خبزه خبز بلدي",
  "basbousa": "هريسة هريسه",
  "basmati": "ارز",
  "basturma": "بسطرمة",
  "batata-sweet-fry": "بطاطا مقلية بطاطا مقليه",
  "batata-sweet-roast": "بطاطا مشوية بطاطا مشويه",
  "batatas-oven": "بطاطس مشوية بطاطس مشويه",
  "bechamel": "بشاميل معكرونة بشاميل مكرونة بالبشاميل",
  "besara": "بصاره",
  "biryani": "برياني بريانى",
  "biscuit": "بسكويت كوكيز",
  "brown-bread": "خبز اسمر عيش اسمر خبز سن",
  "burger": "برغر هامبرجر هامبرغر",
  "cantaloupe": "كنتالوب",
  "carob": "خرنوب",
  "chicken-breast": "صدر فراخ صدور دجاج",
  "chicken-grill": "دجاج جاج دجاج مشوي دجاج مشوى",
  "chicken-liver": "كبدة دجاج كبده دجاج",
  "chicken-pane": "اسكالوب اسكالب بانية",
  "chicken-soup": "شوربة دجاج شوربه دجاج",
  "chips": "بطاطس شيبس",
  "cola": "بيبسي كوكاكولا كوكا",
  "cottage": "جبن قريش",
  "couscous": "كسكس",
  "dark-chocolate": "شكولاتة شوكلت",
  "dates": "بلح",
  "domiati": "دمياطى",
  "duck-mahshi": "بط",
  "egga": "عجه",
  "eggplant": "باذنجان بتنجان مقلي بتنجان مقلي",
  "fattah": "فته",
  "fattoush": "فتوش",
  "fesikh": "سمك مملح",
  "feteer": "فطير مشلتت",
  "fino": "خبز فينو خبز ابيض",
  "fried-chicken": "فرايد تشيكن دجاج مقلي بروستد",
  "fried-chicken-thigh": "ورك فراخ ورك فراخ مقلي وركة ورك دجاج مقلي فخدة",
  "fried-chicken-wing": "جناح فراخ جناح فراخ مقلي أجنحة اجنحة دجاج مقلي",
  "fried-chicken-drumstick": "دبوس فراخ دبوس فراخ مقلي دبوسة دبابيس ساق فراخ",
  "fries": "بطاطس مقلية بطاطس مقليه",
  "ful-egg": "بيض بالفول فول ببيض",
  "ful-sandwich": "ساندويتش سندوتش فول بالعيش",
  "ghee": "سمن سمنه",
  "ghorayeba": "غريبه",
  "gizzards": "قونصة قونصه",
  "grapefruit": "جريبفروت",
  "green-beans": "فاصوليا فاصوليه",
  "halawa": "حلاوه طحينيه",
  "halloumi": "حلومي جبنة حلوم",
  "hamam-mahshi": "حمام",
  "harees": "هريسة قمح",
  "harira": "حريره",
  "hawawshi": "حواوشى",
  "honey": "عسل نحل",
  "hotdog": "هوتدوج سجق امريكي",
  "hummus": "حمص بطحينة",
  "hummus-sham": "حلبسة حلبسه حمص مسلوق",
  "ice-cream": "بوز جيلاتي مثلجات",
  "instant-noodles": "نودلز نودل",
  "jareesh": "جريش قمح",
  "jujube": "نبق",
  "kabsa": "كبسه",
  "kahk": "كعك كحك العيد",
  "karkade": "كركدية",
  "kaware": "كوارع فوارغ",
  "kebab": "كباب مشوي كباب مشوى",
  "khebeiza": "خبيزه",
  "kibbeh": "كبه",
  "kofta": "كفته كفتة مشوية كفتة مشويه",
  "koshari": "كشرى",
  "kunafa": "كنافه",
  "labneh": "لبنه",
  "lamb-chops": "ضاني ريش ضاني",
  "lemon": "لمون ليمونه",
  "lemon-juice": "ليموناضة ليموناضه لموناضة",
  "licorice": "عرق سوس ارك سوس",
  "liver-sandwich": "ساندويتش سندوتش كبدة بالعيش",
  "loqmet-elqadi": "لوكمه لقيمات",
  "loquat": "اكي دنيا اسكدنيا",
  "luqaimat": "لقيمات",
  "machboos": "مجبوس",
  "mahshi": "ورق عنب محشي",
  "mandarin": "يوسف افندي مندرين",
  "mandi": "مندى",
  "mango": "مانجا",
  "mango-juice": "مانجا عصير مانجو",
  "mansaf": "منسف",
  "maqluba": "مقلوبه",
  "milk": "حليب",
  "milk-choc": "شوكولاتة باللبن",
  "molokhia": "ملوخيه",
  "mombar": "ممبار",
  "muhalabia": "محلبية محلبيه",
  "musakhan": "مسخن",
  "mutabbaq": "مطبق",
  "nescafe": "نسكافية قهوة باللبن",
  "nuggets": "ناجت ناغتس قطع دجاج",
  "oats": "اوتس",
  "olive-oil": "زيت",
  "om-ali": "ام على",
  "orange": "برتقاله برتقان",
  "pasta": "معكرونة معكرونه باستا مكرونة بصوص",
  "pasta-mince": "معكرونة باللحمة معكرونه باللحمه مكرونة باللحمه",
  "peanut-butter": "زبدة الفول السوداني زبده فول سوداني",
  "peanuts": "سوداني فول سودانى",
  "peas-carrots": "بسلة بسله بازلاء",
  "persimmon": "كاكي",
  "pistachio": "فستق حلبي بستق",
  "pizza-slice": "بيتزه بيتزة",
  "potato-chicken": "دجاج بالبطاطس فراخ بالبطاطس بالفرن",
  "potato-meat": "بطاطس باللحمه بطاطس باللحمة بطاطس بالفرن باللحمه",
  "prickly-pear": "برشومي برشومة",
  "qatayef": "قطائف",
  "reqaq": "رقاق",
  "rice": "شعرية رز بشعرية",
  "rice-milk": "رز باللبن ارز باللبن",
  "romi-cheese": "رومى",
  "sambusa": "سمبوسك",
  "sausage-sandwich": "ساندويتش سندوتش سجق بالعيش",
  "shawarma-beef": "شورما شاورمه شاورمة",
  "shawarma-chicken": "شورما شاورمه شاورمة",
  "shawarma-sandwich": "ساندويتش سندوتش شورما شاورمه",
  "shrimp": "روبيان قريدس جمبري مشوي جمبري مشوى",
  "sogaa": "سجوك سجق لحمة",
  "squid": "كلماري كلمارى سبيدج",
  "steak": "بفتيك بفتيكة",
  "strawberry": "فريز",
  "stuffed-zucchini": "كوسا محشي كوسه محشي محشي كوسة محشي كوسا",
  "tabbouleh": "تبوله",
  "tagine": "طاجن دجاج",
  "tamia": "فلافل",
  "tamia-sandwich": "ساندويتش سندوتش فلافل ساندويتش",
  "taro": "قلقاس",
  "toast": "خبز توست",
  "torshi": "مخلل مخللات طراشي",
  "tuna": "تونا تونة معلبة",
  "turkish-coffee": "قهوه قهوة عربي",
  "watermelon": "رقي رقى بطيخة",
  "white-cheese": "جبن جبنة بيضا",
  "white-rice": "رز مفلفل ارز ابيض رز ابيض",
  "yogurt": "روب",
  "zalabia": "زلابيا زلابيه مشبك",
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
const VIEWS = ['home', 'camera', 'result', 'progress', 'settings', 'diary', 'profile', 'onboarding', 'credits', 'chat'];

const DEFAULT_SETTINGS = {
  lang: 'ar',     // his audience is Egyptian, and the model answers in Arabic
  theme: 'night',  // auto | light | night
  kcal: 2000,
  protein: 150,
  carbs: 220,
  fat: 65,
  goal: 'build',
  name: '',        // what he typed on step 1, if anything
  body: null,      // the onboarding answers, once they exist
  camTipsSeen: false // the shooting tips were shown once: the card does not open again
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
const CHIP_ORDER = ['plate', 'cup', 'halfCup', 'bowl', 'piece', 'skewer', 'slice', 'bunch', 'loaf', 'half', 'spoon'];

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
    entryChat: 'Tell it what you ate',
    entryChatSub: 'Type what you ate and it works it out',
    chatTitle: 'Tell it what you ate',
    chatSub: 'Type what you ate and it works it out',
    chatPh: 'Type your food here...',
    chatBack: 'Back',
    chatSendAria: 'Send',
    chatEdit: 'Change the amount',
    chatUnderstood: 'Got it - fix anything',
    chatTotal: 'Total',
    chatSee: 'See the meal',
    chatRetry: 'Try again',
    chatHalf: 'Half the amount',
    chatSame: 'Same amount',
    chatDouble: 'Double the amount',
    chatFromWords: 'From words',
    chatItems: 'From words \u00b7 {n} items',
    chatItemsOne: 'From words \u00b7 one item',
    chatChange: 'Change dish',
    chatErrKey: 'This needs a key. Add it in Settings.',
    chatErrNet: 'No connection. Try again when the network is back.',
    chatErrBusy: 'The model is busy right now. Try again in a bit.',
    chatErrQuota: 'Too many requests on the key right now. Try again in a bit.',
    chatErrServer: 'Something went wrong working it out. Try again.',
    chatErrBad: 'I did not understand that. Say it again and name the food you ate, like: I ate koshari and chicken.',
    chatEst: 'estimate',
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
    demoNote: 'Photo recognition is off right now: pick the dish from the list',
    backToPhoto: 'Back to photo',
    labelHint: 'Get close and keep the whole table in frame',
    labelShotReady: 'The table looks clear, ready to read',
    labelRead: 'Read the label',
    labelAgain: 'Take another',
    labelReading: 'Reading the label...',
    labelDone: 'Label read',
    labelDoneSub: 'From the label, per {n} {u}. The numbers below are per 100 g.',
    labelPrinted: 'On the label, per {n} {u}:',
    labelCheck: '{kj} kJ = {kcal} kcal',
    labelKcal: 'Calories',
    labelGrams: 'Amount to log (g)',
    labelLogNote: 'Logs {g} g = {k} kcal. From the label, and it will not be added to the list.',
    dbField: 'Search a product by name',
    dbPill: 'Database',
    dbIdle: 'Type the name of the product in your hand.',
    dbSearching: 'Searching the product database...',
    dbCap: 'Results from the product database, not your list',
    dbCount: '{n} results',
    db100: '100 g',
    dbPer100: 'per 100 g',
    dbDone: 'Found it',
    dbDoneSub: 'From the product database. The numbers are per 100 g.',
    dbLogNote: 'Logs {g} g = {k} kcal. From the database, and it will not be added to the list.',
    dbEmptyTitle: 'No results',
    dbEmptySub: 'Nothing for "{q}" in the product database. Read the label, or type the numbers yourself.',
    dbNoNumsTitle: 'Found it, but no numbers',
    dbNoNumsSub: '"{q}" is in the database without a nutrition table, so there is nothing to log from it. Read the label, or type the numbers yourself.',
    dbBusyTitle: 'The database is busy right now',
    dbBusySub: 'The database did not answer. Try again, or take the other route.',
    dbRetry: 'Try again',
    dbShoot: 'Photograph the label',
    dbManual: 'Type it yourself',
    labelLog: 'Log',
    labelFailTitle: 'Could not read the label',
    labelFailSub: 'The table is not fully in view, there is glare, or it gives no serving size so the numbers cannot be converted.',
    labelFailNote: 'I will not guess numbers I cannot see.',
    labelNetFail: 'Could not reach the server. Try reading the label again.',
    labelManual: 'Type it in myself',
    labelEntry: 'Label',
    labelNeedGrams: 'Enter the weight in grams',
    barcodeTitle: 'Barcode scanning is not in this version',
    barcodeText: 'The tab is here so the flow is ready. For now, photograph the plate from the Food tab.',
    labelTitle: 'Label reading is not in this version',
    labelText: 'Reading a label needs the same AI step as the plate photo. For now, log the dish from the Food tab.',
    match: '{n}% match',
    demoPill: 'DEMO',
    estPill: 'ESTIMATE',
    gramsEst: 'estimated',
    aiRange: 'between {lo} and {hi} {u}',
    aiAssume: '{x}',
    aiWarnSoft: 'This is a wide guess. Adjust it if you know the weight.',
    aiConf: 'estimate confidence',
    vesselPlate: 'plate', vesselBowl: 'bowl', vesselTagine: 'tagine', vesselTray: 'tray',
    vesselBox: 'box', vesselGlass: 'glass', vesselHand: 'hand', halfOf: 'Half {x}',
    aiChipFull: 'Whole {x}', aiChipFullF: 'Whole {x}', aiChipHalf: 'Half {x}', aiChipQuarter: 'Quarter {x}',
    aiChipAll: 'All of it', aiChipHalfAll: 'Half of it', aiChipQuarterAll: 'A quarter of it',
    camTipsTitle: 'Before you shoot',
    camTipsNote: 'This list will not appear again, so keep it in mind.',
    camTip1: 'The whole plate is in the frame',
    camTip2: 'Shoot from above with a slight tilt, not from the side',
    camTip3: 'Good light, no shadow',
    camTip4: 'Put something of known size beside the plate (a can, a loaf, your hand)',
    camTip5: 'Leave the food as it is, do not pile it up on itself',
    camTipsGo: 'Got it, open the camera',
    aiEstimateNote: 'These numbers are the model\'s estimate for this dish, not from the food list.',
    aiNotListed: 'Not in the list, these numbers are the photo\'s estimate',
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
    reminders: 'Reminders', soon: 'Coming soon', dishUnit: 'dishes',
    recognition: 'Photo recognition', recognitionDemo: 'Demo',
    resetToday: "Clear today's meals", resetAll: 'Erase all data',
    footnote: 'Your data is saved on this phone and in your account, and opens on any phone with your email.',
    diaryTitle: 'Diary', totalToday: 'kcal today', diaryEmpty: 'Nothing logged today',
    logged: 'Logged · {kcal} kcal', saved: 'Updated', deleted: 'Deleted',
    changeDish: 'Change dish', searchDish: 'Search a dish', noResults: 'No dish found',
    creditsTitle: 'Credits', creditsNote: 'Dish photos come from Wikimedia Commons or from the app owner. Commons photos are used under the licence written next to them.',
    backupSave: 'Save a copy of your data', backupRestore: 'Restore from a copy',
    backupSaveTitle: 'Save a copy of your data',
    backupSaveSub: 'This is everything in the app: your days, your meals and your settings. Download the file and keep it somewhere safe, or copy the code below into a note. Either one is enough.',
    backupSummary: '{d} days and {m} meals',
    backupDownload: 'Download the file',
    backupCodeHint: 'Or the code, if the file is hard to keep:',
    backupCopy: 'Copy the code', backupCopied: 'Code copied', backupSaved: 'Saved',
    backupDownloadFail: 'The file would not download. Use the code instead.',
    backupClose: 'Done',
    backupRestoreTitle: 'Restore your data',
    backupRestoreSub: 'Pick the backup file you downloaded, or paste the code you saved.',
    backupPickFile: 'Pick the backup file',
    backupPasteLabel: 'Or paste the code here:',
    backupCheck: 'Check this copy',
    backupBadFile: 'That file is not a Kalvyn backup. Pick the file you downloaded from the app.',
    backupBadCode: 'That is not a Kalvyn backup code, or it is incomplete. Copy the whole thing again.',
    backupEmpty: 'That copy has no meals in it.',
    backupOlder: 'Careful: this copy is older than what is on the app now ({d} days and {m} meals). Restoring takes you back to {last} and anything after that is lost.',
    backupLastDay: 'Its last day is {d}',
    backupConfirmQ: 'This puts your data back to how it was on {last}. Sure?',
    backupRestoreBtn: 'Restore',
    backupDoneTitle: 'Your data is back',
    backupDoneSub: 'Everything came back the way it was when you saved the copy. Open the app to see it.',
    backupDoneBtn: 'Open the app',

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
    noFlash: 'The flash is not available inside the app. Take the photo with your phone camera, then upload it from the pictures button below.'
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
    entryChat: 'احكيلي',
    entryChatSub: 'اكتب اللي أكلته وأنا أحسبه',
    chatTitle: 'احكيلي',
    chatSub: 'اكتب اللي أكلته وأنا أحسبه',
    chatPh: 'اكتب أكلك هنا...',
    chatBack: 'رجوع',
    chatSendAria: 'ابعت',
    chatEdit: 'عدّل الكمية',
    chatUnderstood: 'فهمت كده — عدّل أي حاجة',
    chatTotal: 'الإجمالي',
    chatSee: 'شوف الوجبة',
    chatRetry: 'جرّب تاني',
    chatHalf: 'نص الكمية',
    chatSame: 'الكمية زي ما هي',
    chatDouble: 'ضعف الكمية',
    chatFromWords: 'من الكلام',
    chatItems: 'من الكلام \u00b7 {n} حاجات',
    chatItemsOne: 'من الكلام \u00b7 حاجة واحدة',
    chatChange: 'غيّر الطبق',
    chatErrKey: 'احكيلي محتاج مفتاح من الإعدادات.',
    chatErrNet: 'مفيش نت. جرّب تاني لما الشبكة ترجع.',
    chatErrBusy: 'الموديل مشغول دلوقتي، جرّب تاني بعد شوية.',
    chatErrQuota: 'الطلبات كتير على المفتاح دلوقتي، جرّب تاني بعد شوية.',
    chatErrServer: 'حصلت مشكلة في الحساب، جرّب تاني.',
    chatErrBad: 'مش فاهم اللي كتبته. اكتبه تاني وقوللي اسم الأكل اللي أكلته، زي: أكلت كشري وفراخ.',
    chatEst: 'تقدير',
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
    demoNote: 'التعرّف على الصورة مش شغال دلوقتي: اختار الطبق من القايمة',
    backToPhoto: 'ارجع للصورة',
    labelHint: 'قرّب على الجدول وخليه كله في الكادر',
    labelShotReady: 'الجدول باين كويس، جاهز للقراءة',
    labelRead: 'اقرأ الملصق',
    labelAgain: 'صوّر تاني',
    labelReading: 'بقرأ الملصق...',
    labelDone: 'الملصق اتقرا',
    labelDoneSub: 'من الملصق لكل {n} {u}. الأرقام تحت لكل 100 جم.',
    labelPrinted: 'على الملصق، لكل {n} {u}:',
    labelCheck: '{kj} كيلوجول = {kcal} سعرة',
    labelKcal: 'سعرات',
    labelGrams: 'الكمية اللي هتسجلها (جم)',
    labelLogNote: 'هيتسجل {g} جم = {k} سعرة. من الملصق، ومش هيتضاف للقايمة.',
    dbField: 'دوّر على منتج بالاسم',
    dbPill: 'قاعدة البيانات',
    dbIdle: 'اكتب اسم المنتج اللي في إيدك.',
    dbSearching: 'بدوّر في قاعدة البيانات...',
    dbCap: 'نتايج من قاعدة بيانات المنتجات، مش من قايمتك',
    dbCount: '{n} نتايج',
    db100: '100 جم',
    dbPer100: 'لكل 100 جم',
    dbDone: 'لقيت المنتج',
    dbDoneSub: 'من قاعدة البيانات. الأرقام لكل 100 جم.',
    dbLogNote: 'هيتسجل {g} جم = {k} سعرة. من قاعدة البيانات، ومش هيتضاف للقايمة.',
    dbEmptyTitle: 'مفيش نتايج',
    dbEmptySub: 'مش لاقي "{q}" في قاعدة البيانات. تقدر تقرا اللافتة، أو تكتب الأرقام بنفسك.',
    dbNoNumsTitle: 'لقيته، بس من غير أرقام',
    dbNoNumsSub: '"{q}" موجود في قاعدة البيانات بس من غير جدول تغذية، فمفيش أرقام أسجلها. اقرا اللافتة، أو اكتب الأرقام بنفسك.',
    dbBusyTitle: 'السيرفر مشغول دلوقتي',
    dbBusySub: 'قاعدة البيانات مردّتش. جرّب تاني، أو خد الطريق التاني.',
    dbRetry: 'جرّب تاني',
    dbShoot: 'صوّر اللافتة',
    dbManual: 'اكتبها بنفسك',
    labelLog: 'سجّل',
    labelFailTitle: 'مقدرتش أقرا الملصق',
    labelFailSub: 'الجدول مش باين كامل، أو فيه لمعة، أو مفيش عليه حجم الحصة عشان أحوّل الأرقام.',
    labelFailNote: 'مش هخمّن أرقام مش باينة.',
    labelNetFail: 'مش قادر أوصل للسيرفر دلوقتي. جرّب تقرا اللافتة تاني.',
    labelManual: 'اكتبها بنفسك',
    labelEntry: 'ملصق',
    labelNeedGrams: 'اكتب الوزن بالجرام',
    barcodeTitle: 'الباركود لسه مش في النسخة دي',
    barcodeText: 'التاب موجود عشان يبقى فيه مكان للباركود بعدين. دلوقتي صوّر الطبق من تاب "أكل".',
    labelTitle: 'قراءة الملصق لسه مش في النسخة دي',
    labelText: 'قراءة الملصق محتاجة نفس خطوة الـ AI بتاعة الصورة. دلوقتي سجّل الطبق من تاب "أكل".',
    match: 'تطابق {n}%',
    demoPill: 'ديمو',
    estPill: 'تقدير',
    gramsEst: 'تقدير',
    aiRange: 'من {lo} لـ {hi} {u}',
    aiAssume: '{x}',
    aiWarnSoft: 'التقدير واسع. عدّله لو تعرف الوزن.',
    aiConf: 'ثقة التقدير',
    vesselPlate: 'طبق', vesselBowl: 'سلطانية', vesselTagine: 'طاجن', vesselTray: 'صينية',
    vesselBox: 'علبة', vesselGlass: 'كوباية', vesselHand: 'إيد', halfOf: 'نص {x}',
    aiChipFull: '{x} كامل', aiChipFullF: '{x} كاملة', aiChipHalf: 'نص {x}', aiChipQuarter: 'ربع {x}',
    aiChipAll: 'الكمية كلها', aiChipHalfAll: 'نص الكمية', aiChipQuarterAll: 'ربع الكمية',
    camTipsTitle: 'قبل ما تصوّر',
    camTipsNote: 'القايمة دي مش هتظهر تاني، خد بالك.',
    camTip1: 'الطبق كله باين في الكادر',
    camTip2: 'صوّر من فوق بميل بسيط، مش من الجنب',
    camTip3: 'إضاءة كويسة من غير ظل',
    camTip4: 'حط جنب الطبق حاجة معروفة الحجم (كانز، رغيف، إيدك)',
    camTip5: 'سيب الأكل زي ما هو، متكوّموش فوق بعضه',
    camTipsGo: 'تمام، افتح الكاميرا',
    aiEstimateNote: 'الأرقام دي تقدير الموديل للطبق، مش من قايمة الأكل. عدّل الجرامات لو شايفها بعيدة.',
    aiNotListed: 'مش في القايمة، الأرقام تقدير من الصورة',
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
    reminders: 'تذكيرات', soon: 'قريبًا', dishUnit: 'طبق',
    recognition: 'التعرّف على الصورة', recognitionDemo: 'تجريبي',
    resetToday: 'امسح أكل النهاردة', resetAll: 'امسح كل البيانات',
    footnote: 'بياناتك محفوظة على الموبايل، ولما تدخل بحسابك تفتحها من أي موبايل.',
    diaryTitle: 'اليوميات', totalToday: 'سعرة النهاردة', diaryEmpty: 'مفيش حاجة متسجلة النهاردة',
    logged: 'اتسجلت · {kcal} سعرة', saved: 'اتعدلت', deleted: 'اتمسحت',
    changeDish: 'غيّر الطبق', searchDish: 'دوّر على طبق', noResults: 'مفيش طبق بالاسم ده',
    creditsTitle: 'المصادر', creditsNote: 'صور الأطباق من ويكيميديا كومنز أو من صاحب التطبيق، وكل صورة من كومنز مكتوب ترخيصها جنبها.',
    backupSave: 'احفظ نسخة من بياناتك', backupRestore: 'استرجع من نسخة',
    backupSaveTitle: 'احفظ نسخة من بياناتك',
    backupSaveSub: 'دي نسخة من كل حاجة في التطبيق: أيامك ووجباتك وإعداداتك. نزّل الملف واحفظه في مكان آمن، أو انسخ الكود اللي تحت وحطه في ملاحظة. أي واحد فيهم يكفي.',
    backupSummary: '{d} يوم و {m} وجبة',
    backupDownload: 'نزّل الملف',
    backupCodeHint: 'أو الكود، لو الملف مش سهل تحفظه:',
    backupCopy: 'انسخ الكود', backupCopied: 'الكود اتنسخ', backupSaved: 'النسخة اتحفظت',
    backupDownloadFail: 'مقدرناش ننزّل الملف. استخدم الكود.',
    backupClose: 'تمام',
    backupRestoreTitle: 'استرجع بياناتك',
    backupRestoreSub: 'اختار ملف النسخة اللي نزّلته، أو الصق الكود اللي حفظته.',
    backupPickFile: 'اختار ملف النسخة',
    backupPasteLabel: 'أو الصق الكود هنا:',
    backupCheck: 'راجع النسخة',
    backupBadFile: 'الملف ده مش نسخة من كالڤين. اختار الملف اللي نزّلته من التطبيق.',
    backupBadCode: 'الكود ده مش كود نسخة من كالڤين، أو ناقص. انسخه كله من الأول للآخر.',
    backupEmpty: 'النسخة دي مفيهاش وجبات.',
    backupOlder: 'خد بالك: النسخة دي أقدم من بياناتك اللي على التطبيق دلوقتي ({d} يوم و {m} وجبة). لو رجّعتها هترجع لحالة {last} واللي بعد كده هيضيع.',
    backupLastDay: 'آخر يوم فيها {d}',
    backupConfirmQ: 'هنرجع بياناتك زي ما كانت في {last}؟',
    backupRestoreBtn: 'استرجع',
    backupDoneTitle: 'رجعت بياناتك',
    backupDoneSub: 'كل حاجة رجعت زي ما كانت وقت ما حفظت النسخة. افتح التطبيق وهتلاقيه زي ما هو.',
    backupDoneBtn: 'افتح التطبيق',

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
    noFlash: 'الفلاش مش متاح جوه التطبيق. صوّر بكاميرا الموبايل العادية، وبعدين ارفع الصورة من زرار الصور اللي تحت.'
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
    camAiHint: 'The AI names the dish from the photo',
    unsureTitle: 'Not sure about this one',
    unsureSub: 'The photo was not clear enough to confirm the dish. Closest guesses:',
    failedTitle: 'Could not read the plate',
    failedSub: 'Pick the dish yourself and the numbers follow.',
    altSwitch: 'Switch to this',
    errKey: 'Photo recognition is not set up yet. Pick the dish from the list.',
    errQuota: 'Photo recognition is not available right now. Try again in a bit.',
    errNetwork: 'No connection. Photo recognition needs a connection.',
    errTimeout: 'Photo recognition took too long to answer. Try again.',
    errServer: 'Something went wrong with photo recognition. Pick the dish from the list.',
    errBusy: 'Something went wrong with photo recognition. Pick the dish from the list.',
    errBad: 'Something went wrong with photo recognition. Pick the dish from the list.',
    readingSlow: 'Still reading, this is taking longer than usual...',
    photoUnreadable: 'This photo could not be read. Pick another photo, or shoot it with the red button inside the app.',
    heicConverting: 'Getting the photo ready... one moment.',
    photoRawRead: 'Reading the photo file... one moment.',
    photoNoPreview: 'This photo will not show in your diary, but the dish was read from it.',
    dayPrevAria: 'The day before',
    dayNextAria: 'The day after',
    dayBackToday: 'Today',
    dayTodayLabel: 'Today',
    dayYesterday: 'Yesterday',
    daySheetTitle: 'Pick a day',
    dayKcalUnit: 'kcal',
    totalThatDay: 'kcal that day',
    diaryEmptyPast: 'No meals were saved on this day.'
  },
  ar: {
    aiOn: 'شغّال', aiOff: 'مقفول',
    camAiHint: 'الـ AI بيقولك الطبق من الصورة',
    unsureTitle: 'مش متأكد من الطبق ده',
    unsureSub: 'الصورة مش واضحة كفاية أتأكد منها. أقرب احتمالات:',
    failedTitle: 'مقدرتش أقرا الطبق',
    failedSub: 'اختار الطبق بنفسك والسعرات هتتحسب.',
    altSwitch: 'غيّر لهذا',
    errKey: 'التعرّف على الصورة لسه مش متظبط. اختار الطبق من القايمة.',
    errQuota: 'التعرّف على الصورة مش متاح دلوقتي، جرّب تاني بعد شوية.',
    errNetwork: 'مفيش نت. التعرّف على الصورة محتاج اتصال.',
    errTimeout: 'التعرّف على الصورة واخد وقت أطول من اللازم. جرّب تاني.',
    errServer: 'حصلت مشكلة في التعرّف على الصورة. اختار الطبق من القايمة.',
    errBusy: 'حصلت مشكلة في التعرّف على الصورة. اختار الطبق من القايمة.',
    errBad: 'حصلت مشكلة في التعرّف على الصورة. اختار الطبق من القايمة.',
    readingSlow: 'لسه بقرا، خد وقت أطول من المتوقع...',
    photoUnreadable: 'الصورة دي مقرتش أفتحها. اختار صورة تانية، أو صوّر بالزرار الأحمر من جوه التطبيق.',
    heicConverting: 'بجهّز الصورة... لحظة.',
    photoRawRead: 'بقرا ملف الصورة... لحظة.',
    photoNoPreview: 'الصورة دي مش هتظهر في اليوميات، بس قريت الطبق منها.',
    dayPrevAria: 'اليوم اللي قبله',
    dayNextAria: 'اليوم اللي بعده',
    dayBackToday: 'النهاردة',
    dayTodayLabel: 'النهاردة',
    dayYesterday: 'امبارح',
    daySheetTitle: 'اختار يوم',
    dayKcalUnit: 'سعرة',
    totalThatDay: 'سعرة اليوم ده',
    diaryEmptyPast: 'مفيش وجبات مسجّلة في اليوم ده.'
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
  torch: false,       // the light as the track last reported it, never as hoped
  zoom: 1,            // how far the camera is pushed in: 1..3
  camCaps: null,      // what the running track says it can do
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
  // the phone is the working copy; this only queues a push, it never blocks a write
  if (window.KVACCT) KVACCT.afterSave();
}

/* The list he can pick from: the built-in dishes plus anything he added himself. */
/* Words an Egyptian types that the dish name does not contain - خبز for عيش,
   بفتيك for ستيك. Search only, never shown on screen. */
function dishAlias(f) { return (window.DISH_ALIASES || {})[f && f.id] || ''; }

function allFoods() {
  return (window.FOODS || []).concat(state.custom || [], state.ai || []);
}

const getFood = (id) => allFoods().find((f) => f.id === id) || null;

/* Arabic search should not care about hamza, taa marbuta, alef maqsura or diacritics. */
function normText(v) {
  return String(v == null ? '' : v)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(/\u06A9/g, '\u0643')
    .replace(/\u06CC/g, '\u064A')
    .replace(/\u06D2/g, '\u064A')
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
  if (k === 'half' && food.halfName) return food.halfName;
  if (k === 'plate' && food.unit === 'ml') return t('portionServing');
  return t(PKEY[k] || 'portionPlate');
}

/* "حبة", "حبتين", "5 حبات" or "2.5 سيخ" */
function countText(food, key, n) {
  n = Math.round(n * 10) / 10;
  // A piece and a bit is a piece: 0.9 of a potato is a potato, and a count that
  // lands within a rounding of a whole one is said as that whole one.
  const whole = Math.round(n);
  if (whole >= 1 && Math.abs(n - whole) <= 0.15) n = whole;
  if (key === 'piece' && food.pieceName) {
    if (n === 1) return food.pieceName;
    if (n === 2) return food.pieceName2 || food.pieceName;
    return plain(n) + ' ' + (food.pieceNameN || food.pieceName);
  }
  return plain(n) + ' ' + portionLabel(food, key);
}

/* "1 حبة", "حبتين", "حبة ونص". A count the way a person says it, so a piece
   and a half is never "1.5 حبات". */
function pieceEq(food, n) {
  n = Math.round(n * 10) / 10;
  const whole = Math.round(n);
  if (whole >= 1 && Math.abs(n - whole) <= 0.15) n = whole;
  if (n === 1) return '1 ' + (food.pieceName || t('portionPiece'));
  if (Math.abs(n - Math.floor(n) - 0.5) < 0.01) {
    const base = Math.floor(n);
    if (base === 1) return (food.pieceName || '') + ' ونص';
    if (base === 2 && food.pieceName2) return food.pieceName2 + ' ونص';
  }
  return countText(food, 'piece', n);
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

/* The file for a dish, when the map names one. Empty string when it does not. */
function dishPhoto(id) {
  var m = window.DISH_PHOTOS || {};
  var f = id ? m[id] : '';
  return f ? PHOTO_DIR + f : '';
}
/* What to put in src: the file first, the photo built into this file second. */
function dishPhotoSrc(id) {
  return dishPhoto(id) || (DISH_IMAGES[id] && DISH_IMAGES[id].thumb) || '';
}

/* One row of a chat answer: the dish file when the map names one, the built-in
   photo when it does not, nothing at all when neither exists. */
function chatPartImg(p) {
  var file = dishPhoto(p.foodId);
  var src = file || p.thumb;
  if (!src) return '';
  var fb = (file && p.thumb) ? ' data-fb="' + esc(p.thumb) + '"' : '';
  return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"' + fb + '>';
}

/* A file that is not there must never leave a broken image on the screen. The
   fallback is the photo built into this file, then the letter tile, then
   nothing. Image errors do not bubble, so this listens on the way down. */
document.addEventListener('error', function (ev) {
  var img = ev.target;
  if (!img || img.tagName !== 'IMG') return;
  var fb = img.getAttribute('data-fb');
  if (fb) { img.removeAttribute('data-fb'); img.src = fb; return; }
  var letter = img.getAttribute('data-tile');
  if (letter !== null && img.parentNode && String(img.parentNode.className).indexOf('dish-thumb') >= 0) {
    var span = img.parentNode;
    span.className = 'dish-thumb is-empty is-' + (img.getAttribute('data-tile-c') || 'basic');
    span.innerHTML = '<span>' + esc(letter) + '</span>';
    return;
  }
  img.style.display = 'none';
  if (img.id === 'resultImg') img.style.visibility = 'hidden';
}, true);

function cuisineLabel(c) {
  const l = CUISINE_LABEL[c] || CUISINE_LABEL.basic;
  return state.settings.lang === 'ar' ? l.ar : l.en;
}

function dishThumbHtml(f) {
  const src = dishPhotoSrc(f.id);
  const initial = (foodName(f) || '?').trim().charAt(0);
  if (src) {
    const im = dishImage(f.id);
    const fb = (dishPhoto(f.id) && im) ? ' data-fb="' + esc(im.thumb) + '"' : '';
    return '<span class="dish-thumb"><img src="' + esc(src) + '" alt="" width="46" height="46" loading="lazy" decoding="async"' +
      fb + ' data-tile="' + esc(initial) + '" data-tile-c="' + esc(f.cuisine || 'basic') + '"></span>';
  }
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
const DEEP_VIEWS = ['settings', 'credits', 'result', 'camera', 'onboarding', 'chat'];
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
    // The diary always opens on today; walking back is a choice he makes there.
    if (view === 'diary') { ui.diaryDay = dayKey(); renderDiary(); }
    if (view === 'progress') renderProgress();
    if (view === 'settings') renderSettings();
    if (view === 'profile') renderProfile();
    if (view === 'onboarding') renderOnboarding();
    if (view === 'camera') renderCamera();
    if (window.KVACCT) KVACCT.onView(view);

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
  const file = dishPhoto(e.foodId);
  const dish = dishImage(e.foodId);
  const src = file || (dish ? dish.thumb : '');
  if (src) {
    const fb = (file && dish) ? ' data-fb="' + esc(dish.thumb) + '"' : '';
    return '<img class="meal-thumb" src="' + esc(src) + '" alt="" loading="lazy" decoding="async"' + fb + '>';
  }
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
  // The label tab reads the camera too, so it is live like the food tab.
  const live = tab === 'food' || tab === 'label';
  $('camControls').hidden = !live;
  $('camHint').hidden = !live;
  $('camDemo').hidden = tab !== 'food';
  if (tab === 'food') $('camDemo').textContent = t(recognitionReady() ? 'camAiHint' : 'demoNote');
  $('camPlaceholder').hidden = live;
  $('viewfinder').hidden = !live;
  labelActionsHide();
  dbFieldSync(tab);
  if (!live) {
    $('camAnalyzing').hidden = true;
    $('phTitle').textContent = t('barcodeTitle');
    $('phText').textContent = t('barcodeText');
    stopPreview();
  } else {
    // a fresh visit starts from the live preview, never a stale shot
    $('camShot').hidden = true;
    $('camShot').removeAttribute('src');
    setCamHint(tab === 'label' ? 'labelHint' : 'camHint');
    ui.labelShot = null;
    setZoom(1, true);
    wireZoom();
    startPreview();
  }
  icons();
}

/* ------------------------------------------------------------ label scan --
   The label tab photographs a printed nutrition table and reads four numbers
   off it. Nothing is written until he taps سجّل, and nothing joins the dish
   list: the entry lives in the day it was logged in, the way a chat estimate
   does. If the table cannot be read the sheet says so and offers his own form
   instead of a number nobody measured.
   ------------------------------------------------------------------------ */

/* The label photo keeps the resolution the camera actually gave, because a
   nutrition table is small print and every pixel of it is signal. 2600 px is the
   cap, and the JPEG is held under about 1.6 MB: request bodies up to 4 MB reach
   the model, and this stays well inside that. */
const LABEL_PHOTO = { maxEdge: 2600, quality: 0.9, budget: 1600000 };
/* A plate needs the food, not the print. 1024 is twice the old 512 cap. */
const PLATE_PHOTO = { maxEdge: 1024, quality: 0.85 };

function labelStyles() {
  if ($('labelStyle')) return;
  const st = document.createElement('style');
  st.id = 'labelStyle';
  st.textContent =
    '#labelActions{display:flex;gap:10px;padding:0 var(--pad) 26px;}' +
    '#labelActions .btn-ghost{border-color:rgba(245,241,232,.28);background:rgba(245,241,232,.06);color:var(--bone);}' +
    '#labelActions .btn-primary{background:var(--ember);color:#fff;}' +
    '.label-read{background:var(--surface);border-radius:16px;padding:14px 16px;margin:0 0 4px;}' +
    '.label-read-cap{font-size:13px;color:var(--muted);line-height:1.7;}' +
    '.label-read-line{font-size:14.5px;color:var(--text);line-height:1.8;font-weight:600;}' +
    '.label-read-check{font-size:13px;color:var(--muted);line-height:1.7;margin-top:2px;}';
  document.head.appendChild(st);
}

function setCamHint(key) {
  const h = $('camHint');
  if (!h) return;
  const span = h.querySelector('span');
  if (span) span.textContent = t(key);
}

function labelActions() {
  let row = $('labelActions');
  if (row) return row;
  const stage = document.querySelector('#view-camera .cam-stage');
  if (!stage) return null;
  labelStyles();
  row = document.createElement('div');
  row.id = 'labelActions';
  row.hidden = true;
  row.innerHTML =
    '<button class="btn-ghost" id="labelAgain">' + t('labelAgain') + '</button>' +
    '<button class="btn-primary" id="labelRead">' + t('labelRead') + '</button>';
  stage.parentNode.insertBefore(row, stage.nextSibling);
  $('labelAgain').addEventListener('click', labelRetake);
  $('labelRead').addEventListener('click', readLabel);
  return row;
}

function labelActionsShow() {
  const row = labelActions();
  if (!row) return;
  row.hidden = false;
  $('camControls').hidden = true;
  icons();
}

function labelActionsHide() {
  const row = $('labelActions');
  if (row) row.hidden = true;
  if (ui.camTab === 'label') $('camControls').hidden = false;
}

function labelRetake() {
  labelActionsHide();
  ui.labelShot = null;
  const shot = $('camShot');
  shot.hidden = true;
  shot.removeAttribute('src');
  setCamHint('labelHint');
  startPreview();
}

async function handleLabelPhoto(input) {
  if (ui.busy) return;
  ui.busy = true;
  const prepared = await preparePhoto(input, LABEL_PHOTO);
  ui.busy = false;
  useLabelShot(prepared);
}

/* A shot straight from the camera, already cropped and encoded. */
function useLabelShot(prepared) {
  if (!prepared || prepared.error || !prepared.photo) { toast(t('photoUnreadable'), 7000); return; }
  ui.labelShot = prepared.photo;
  const shot = $('camShot');
  shot.src = prepared.photo;
  shot.hidden = false;
  const video = $('camVideo');
  if (video) video.hidden = true;
  const empty = $('camEmpty');
  if (empty) empty.hidden = true;
  setCamHint('labelShotReady');
  labelActionsShow();
}

async function readLabel() {
  if (!ui.labelShot || ui.busy) return;
  ui.busy = true;
  labelActionsHide();
  const box = $('camAnalyzing');
  const label = box ? box.querySelector('span') : null;
  const before = label ? label.textContent : '';
  if (label) label.textContent = t('labelReading');
  if (box) box.hidden = false;
  const bar = $('camProgressBar');
  let pct = 6;
  if (bar) bar.style.width = '6%';
  const tick = setInterval(() => {
    pct = Math.min(92, pct + 4 + Math.random() * 6);
    if (bar) bar.style.width = pct + '%';
  }, 380);

  let res = null;
  let err = null;
  try { res = await recognizeLabel(ui.labelShot); } catch (e) { err = e; res = null; }
  clearInterval(tick);
  if (bar) bar.style.width = '100%';
  await new Promise((r) => setTimeout(r, 200));
  if (box) box.hidden = true;
  if (label) label.textContent = before;
  if (bar) bar.style.width = '0%';
  ui.busy = false;
  if (res && res.per100) { openLabelSheet(res); return; }
  // A busy model or a dropped connection is not a bad photo: say so and keep
  // the shot, so he can press read again instead of being told his label is
  // unreadable.
  const code = err && err.code;
  if (code === 'busy' || code === 'timeout' || code === 'network' || code === 'server' || code === 'model' || code === 'quota') {
    toast(t('labelNetFail'), 6000);
    labelActionsShow();
    return;
  }
  openLabelFail();
}

function openLabelSheet(res) {
  labelStyles();
  const per = res.per100;
  const printed = res.printed || {};
  const unit = res.servingUnit === 'ml' ? t('mlShort') : t('gramsShort');
  const size = res.servingSize || 100;
  const printedLine = [
    fmt(printed.kcal) + ' ' + t('labelKcal'),
    fmt(printed.fat) + ' ' + t('fat'),
    fmt(printed.carbs) + ' ' + t('carbs'),
    fmt(printed.protein) + ' ' + t('protein')
  ].join(' · ');
  const check = res.kj > 0 ? t('labelCheck', { kj: fmt(Math.round(res.kj)), kcal: fmt(Math.round(printed.kcal)) }) : '';

  openSheet(
    '<h2>' + t('labelDone') + '</h2>' +
    '<p class="sub">' + t('labelDoneSub', { n: fmt(size), u: unit }) + '</p>' +
    '<div class="label-read">' +
      '<div class="label-read-cap">' + t('labelPrinted', { n: fmt(size), u: unit }) + '</div>' +
      '<div class="label-read-line">' + esc(printedLine) + '</div>' +
      (check ? '<div class="label-read-check">' + esc(check) + ' ✓</div>' : '') +
    '</div>' +
    '<div class="ff2">' +
      '<label class="ff"><span>' + t('labelKcal') + '</span><input id="lblKcal" type="number" inputmode="decimal" min="0" step="1" value="' + per.kcal + '" data-exact="' + (res.kcalExact || per.kcal) + '"></label>' +
      '<label class="ff"><span>' + t('protein') + '</span><input id="lblP" type="number" inputmode="decimal" min="0" step="0.1" value="' + per.p + '"></label>' +
    '</div>' +
    '<div class="ff2">' +
      '<label class="ff"><span>' + t('carbs') + '</span><input id="lblC" type="number" inputmode="decimal" min="0" step="0.1" value="' + per.c + '"></label>' +
      '<label class="ff"><span>' + t('fat') + '</span><input id="lblF" type="number" inputmode="decimal" min="0" step="0.1" value="' + per.f + '"></label>' +
    '</div>' +
    '<label class="ff"><span>' + t('labelGrams') + '</span><input id="lblGrams" type="number" inputmode="numeric" min="1" step="1" value="' + size + '"></label>' +
    '<p class="ff-note" id="lblNote"></p>' +
    '<div class="sheet-actions"><button class="btn-primary" id="lblLog">' + t('labelLog') + '</button></div>'
  );

  const refresh = () => {
    const g = Number($('lblGrams').value) || 0;
    const kField = Number($('lblKcal').value) || 0;
    const kExact = Number($('lblKcal').dataset.exact || '');
    const k = (kExact && Math.abs(kField - Math.round(kExact)) < 0.001) ? kExact : kField;
    $('lblNote').textContent = t('labelLogNote', { g: fmt(g), k: fmt(Math.round(k * g / 100)) });
  };
  ['lblKcal', 'lblGrams'].forEach((id) => $(id).addEventListener('input', refresh));
  refresh();
  $('lblLog').addEventListener('click', () => logLabel(res));
}

function logLabel(res) {
  const grams = Number($('lblGrams').value) || 0;
  const kField = Number($('lblKcal').value) || 0;
  const kExact = Number($('lblKcal').dataset.exact || '');
  // The field shows a whole number; while he has not touched it, the total is
  // computed from the exact per-100 figure so 200 ml comes back as the 119 kcal
  // the packet prints, not 120.
  const k100 = (kExact && Math.abs(kField - Math.round(kExact)) < 0.001) ? kExact : kField;
  const p100 = Number($('lblP').value) || 0;
  const c100 = Number($('lblC').value) || 0;
  const f100 = Number($('lblF').value) || 0;
  if (!(grams > 0)) { toast(t('labelNeedGrams')); return; }

  const factor = grams / 100;
  const r1 = (n) => Math.round(n * 10) / 10;
  const name = res.name || t('labelEntry');
  const entry = {
    id: uid(),
    foodId: null,
    name: name,
    customName: name,
    grams: grams,
    oil: 0,
    kcal: Math.round(k100 * factor),
    protein: r1(p100 * factor),
    carbs: r1(c100 * factor),
    fat: r1(f100 * factor),
    ts: Date.now(),
    meal: mealType(new Date()),
    thumb: null
  };
  const key = dayKey();
  const list = state.days[key] || (state.days[key] = []);
  list.push(entry);
  save();
  closeSheet();
  toast(t('logged', { kcal: fmt(entry.kcal) }));
  ui.labelShot = null;
  navigate('home');
  renderHome();
}

function openLabelFail() {
  openSheet(
    '<h2>' + t('labelFailTitle') + '</h2>' +
    '<p class="sub">' + t('labelFailSub') + '</p>' +
    '<p class="ff-note">' + t('labelFailNote') + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" id="lblManual">' + t('labelManual') + '</button>' +
      '<button class="btn-primary" id="lblAgain">' + t('labelAgain') + '</button>' +
    '</div>'
  );
  $('lblManual').addEventListener('click', () => openFoodForm(null));
  $('lblAgain').addEventListener('click', () => { closeSheet(); labelRetake(); });
}

/* ------------------------------------------------------- product database --
   The food tab carries a search field for the open product database, so a
   packaged product can be found by name instead of photographed. Nothing here
   joins the dish list: a row he picks is logged with a name of its own and no
   foodId, exactly the way a label reading is, so his own list stays his own.
   The confirm sheet is the label sheet's shape, carrying the numbers the
   database has.
   ------------------------------------------------------------------------ */

const DB_API = 'https://search.openfoodfacts.org/search';
const DB_FIELDS = 'code,product_name,product_name_en,brands,quantity,nutriments,serving_size,serving_quantity';
const DB_ROWS = 8;
const DB_TIMEOUT = 12000;
const DB_CALLS = 4;

/* Word-level Arabic -> English, used only when the Arabic query comes back with
   nothing. Keys are folded the same way normText folds the query. */
const DB_EN_RAW = {
  'شيبسي': 'chipsy', 'بيبسي': 'pepsi', 'كولا': 'cola', 'جبنة': 'cheese',
  'حليب': 'milk', 'لبن': 'milk', 'زبادي': 'yogurt', 'عصير': 'juice',
  'مياه': 'water', 'مكرونة': 'pasta', 'رز': 'rice', 'خبز': 'bread',
  'فراخ': 'chicken', 'لحمة': 'beef', 'سمك': 'fish', 'بيض': 'egg',
  'شوكولاتة': 'chocolate', 'بسكويت': 'biscuit', 'ويفر': 'wafer', 'شاي': 'tea',
  'قهوة': 'coffee', 'نسكافيه': 'nescafe', 'سكر': 'sugar', 'زيت': 'oil',
  'عسل': 'honey', 'تمر': 'dates', 'مكسرات': 'nuts', 'فول': 'fava beans',
  'طعمية': 'falafel', 'كشري': 'koshari', 'حلاوة': 'halva', 'ايس كريم': 'ice cream',
  'كيك': 'cake', 'جيلي': 'jelly', 'بيتزا': 'pizza', 'دومتي': 'domty',
  'جهينة': 'juhayna', 'بيتي': 'beyti', 'لاكتيل': 'lactel', 'مولتو': 'molto',
  'فيتراك': 'vitrac', 'اندومي': 'indomie', 'كورونا': 'corona', 'شيتوس': 'cheetos',
  'دوريتوس': 'doritos', 'كاتشب': 'ketchup', 'مايونيز': 'mayonnaise',
  'تونة': 'tuna', 'سردين': 'sardine', 'مربى': 'jam', 'قرفة': 'cinnamon',
  'كركديه': 'hibiscus', 'بسلة': 'peas', 'لانشون': 'luncheon', 'سجق': 'sausage',
  'برجر': 'burger', 'نودلز': 'noodles', 'شوفان': 'oats', 'كورن فليكس': 'corn flakes'
};
/* The database indexes the letters as they were printed, so the folded form
   normText builds for the dish list is not always the form it has. Strip only
   what never changes a word: diacritics, tatweel and the joiners. */
function dbFold(v) {
  return String(v == null ? '' : v)
    .replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

let dbEnMap = null;
function dbEnglish(q) {
  if (!dbEnMap) {
    dbEnMap = {};
    for (const k in DB_EN_RAW) dbEnMap[normText(k)] = DB_EN_RAW[k];
  }
  const words = normText(q).split(' ').filter(Boolean);
  const out = words.map((w) => dbEnMap[w]).filter(Boolean);
  return out.join(' ');
}

let dbStylesDone = false;
function dbStyles() {
  if (dbStylesDone) return;
  dbStylesDone = true;
  const st = document.createElement('style');
  st.id = 'dbStyle';
  st.textContent =
    '.db-launch{display:flex;align-items:center;gap:10px;margin:12px 18px 0;padding:0 14px;height:50px;' +
      'border:0;border-radius:15px;background:var(--surface);color:var(--text);font:inherit;font-size:15px;' +
      'text-align:start;cursor:pointer;box-shadow:var(--shadow);}' +
    '.db-launch[hidden]{display:none;}' +
    '.db-launch svg{width:18px;height:18px;color:var(--muted);flex:none;}' +
    '.db-launch span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted-2);}' +
    '.db-launch em,.db-pill{font-style:normal;font-size:11.5px;font-weight:700;color:var(--muted-2);' +
      'border:1px solid var(--line-2);border-radius:999px;padding:3px 8px;white-space:nowrap;flex:none;}' +
    '.db-search{margin-bottom:8px;}' +
    '.db-search input::-webkit-search-cancel-button,.db-search input::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none;}' +
    '.db-state-row .btn-primary{background:var(--ember);color:#fff;box-shadow:none;}' +
    '.db-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 4px 8px;}' +
    '.db-cap small{font-size:12px;color:var(--muted);}' +
    '.db-thumb{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;' +
      'background:var(--bone-2);color:var(--muted);flex:none;}' +
    '.db-thumb svg{width:20px;height:20px;}' +
    '.db-row .dish-option-kcal{display:flex;flex-direction:column;align-items:flex-end;gap:1px;}' +
    '.db-row .dish-option-kcal small{font-size:10.5px;font-weight:600;color:var(--muted-2);}' +
    '.db-idle{padding:12px 4px;}' +
    '.db-state{text-align:center;padding:14px 6px 4px;}' +
    '.db-state-ico{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:16px;' +
      'background:rgba(17,21,28,.05);color:var(--muted);margin-bottom:10px;}' +
    '.db-state-ico.is-warn{background:rgba(255,185,56,.18);color:#a97400;}' +
    '.db-state h3{margin:0 0 6px;font-size:17px;}' +
    '.db-state p{margin:0 0 16px;font-size:13.5px;line-height:1.75;color:var(--muted);}' +
    '.db-state-row{display:flex;gap:10px;}' +
    '.db-state-row .btn-ghost{flex:1;}' +
    '.db-state-row .btn-primary{flex:1.2;}' +
    '.db-retry{width:100%;height:48px;border-radius:16px;border:1px solid var(--line-2);background:transparent;' +
      'color:var(--text);font:inherit;font-size:14.5px;font-weight:650;margin-bottom:10px;cursor:pointer;}';
  document.head.appendChild(st);
}

/* The field on the food tab. It opens the sheet rather than typing in place:
   the camera screen keeps its layout and the keyboard never pushes the
   viewfinder around. */
function dbField() {
  let el = $('dbLaunch');
  if (el) return el;
  const tabs = $('camTabs');
  if (!tabs || !tabs.parentNode) return null;
  dbStyles();
  el = document.createElement('button');
  el.id = 'dbLaunch';
  el.type = 'button';
  el.className = 'db-launch';
  el.innerHTML = '<i data-lucide="search"></i><span id="dbLaunchText"></span><em id="dbLaunchPill"></em>';
  tabs.parentNode.insertBefore(el, tabs.nextSibling);
  el.addEventListener('click', openDbSearch);
  return el;
}

function dbFieldSync(tab) {
  const el = dbField();
  if (!el) return;
  el.hidden = tab !== 'food';
  const text = $('dbLaunchText');
  const pill = $('dbLaunchPill');
  if (text) text.textContent = t('dbField');
  if (pill) pill.textContent = t('dbPill');
}

function dbBrand(brands) {
  const raw = Array.isArray(brands) ? brands.join(', ') : String(brands || '');
  const clean = raw.split(',').map((b) => b.trim().replace(/^[a-z]{2}:/i, '')).filter(Boolean);
  return clean.join(', ').slice(0, 60);
}

/* A hit is worth showing only when it carries all four numbers: a row with a
   made-up zero for fat would be worse than no row at all. */
function dbProduct(hit) {
  const n = (hit && hit.nutriments) || {};
  let kcal = Number(n['energy-kcal_100g']);
  if (!(kcal > 0)) {
    const kj = Number(n['energy-kj_100g']);
    if (kj > 0) kcal = kj / 4.184;
  }
  const p = Number(n['proteins_100g']);
  const c = Number(n['carbohydrates_100g']);
  const f = Number(n['fat_100g']);
  if (!(kcal > 0) || !isFinite(p) || !isFinite(c) || !isFinite(f)) return null;
  const name = dbName(hit);
  if (!name) return null;
  const serve = Number(hit.serving_quantity);
  const grams = (isFinite(serve) && serve >= 20 && serve <= 500) ? Math.round(serve) : 100;
  return {
    code: String(hit.code || ''),
    name: name,
    brand: dbBrand(hit.brands),
    qty: String(hit.quantity || '').trim().slice(0, 24),
    kcal: Math.round(kcal),
    p: Math.round(p * 10) / 10,
    c: Math.round(c * 10) / 10,
    f: Math.round(f * 10) / 10,
    grams: grams
  };
}

function dbName(hit) {
  const ar = String((hit && hit.product_name) || '').trim();
  const en = String((hit && hit.product_name_en) || '').trim();
  return state.settings.lang === 'ar' ? (ar || en) : (en || ar);
}

async function dbFetch(q) {
  const ctl = (typeof AbortController === 'function') ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctl) ctl.abort(); }, DB_TIMEOUT);
  try {
    const url = DB_API + '?q=' + encodeURIComponent(q) +
      '&page_size=24&fields=' + encodeURIComponent(DB_FIELDS);
    const res = await fetch(url, { signal: ctl ? ctl.signal : undefined, headers: { Accept: 'application/json' } });
    if (!res.ok) { const e = new Error('db http ' + res.status); e.code = 'busy'; throw e; }
    const data = await res.json();
    if (!data || !Array.isArray(data.hits)) { const e = new Error('db shape'); e.code = 'busy'; throw e; }
    return data.hits;
  } catch (err) {
    if (err && err.code === 'busy') throw err;
    const e = new Error('db down');
    e.code = 'busy';
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

/* The database ANDs its words, so a two-word Arabic query often finds nothing
   even when the product is there. Try the whole phrase, then the words one at
   a time, then the English name of the same words. */
async function dbSearch(q) {
  const base = normText(q);
  const out = { rows: [], named: false };
  if (base.length < 2) return out;
  const seen = {};
  const literal = dbFold(q);
  const terms = [];
  const add = (t, en) => {
    if (!t) return;
    if (terms.some((x) => x.q === t)) return;
    terms.push({ q: t, en: !!en });
  };
  const wordsOf = (t) => t.split(' ').filter((w) => w.length >= 2).sort((a, b) => b.length - a.length).slice(0, 3);
  // The word as he typed it first, then the folded form the dish search uses.
  add(literal, false);
  add(base, false);
  for (const w of wordsOf(literal)) add(w, false);
  for (const w of wordsOf(base)) add(w, false);
  if (/[\u0600-\u06FF]/.test(base)) {
    const en = dbEnglish(base);
    add(en, true);
    for (const w of (en || '').split(' ').filter((x) => x.length >= 3)) add(w, true);
  }

  let calls = 0;
  for (const item of terms) {
    if (calls >= DB_CALLS || out.rows.length >= DB_ROWS) break;
    // English is the last resort, not a second opinion: once the Arabic side has
    // named something, a translated query only fills the list with food he does
    // not have in front of him.
    if (item.en && out.named) break;
    const term = item.q;
    calls++;
    const hits = await dbFetch(term);
    for (const hit of hits) {
      const name = dbName(hit);
      if (!name) continue;
      // A fallback term is only a fragment of what he typed: keep the rows that
      // actually carry it, or a search for "حليب جهينة" fills up with every milk
      // in the database.
      if (term !== base && !dbHitHas(hit, term)) continue;
      out.named = true;
      const prod = dbProduct(hit);
      if (!prod) continue;
      const key = prod.code || (prod.name + '|' + prod.brand);
      if (seen[key]) continue;
      seen[key] = 1;
      out.rows.push(prod);
      if (out.rows.length >= DB_ROWS) break;
    }
    if (out.rows.length >= 3) break;
  }
  return out;
}

function dbHitHas(hit, term) {
  const hay = normText(dbName(hit) + ' ' + dbBrand(hit.brands) + ' ' + String(hit.quantity || ''));
  const t = normText(term);
  if (hay.indexOf(t) >= 0) return true;
  // A brand written in Latin letters is still the brand he typed.
  if (!dbEnMap) dbEnglish(term);
  const en = dbEnMap[t];
  return !!(en && hay.indexOf(normText(en)) >= 0);
}

function dbRowHtml(p) {
  const meta = [p.brand, p.qty].filter(Boolean).join(' · ');
  return '<button class="dish-option db-row" data-db="' + esc(p.code) + '">' +
    '<span class="db-thumb"><i data-lucide="package"></i></span>' +
    '<span class="dish-txt">' +
      '<span class="dish-option-name">' + esc(p.name) + '</span>' +
      '<span class="dish-option-meta">' + esc(meta || t('dbPer100')) + '</span>' +
    '</span>' +
    '<span class="dish-option-kcal">' + fmt(p.kcal) +
      '<small>' + esc(t('kcalUnit')) + ' / ' + esc(t('db100')) + '</small></span>' +
  '</button>';
}

function dbRowsHtml(rows) {
  return '<div class="db-cap"><small>' + esc(t('dbCap')) + '</small>' +
    '<small>' + esc(t('dbCount', { n: fmt(rows.length) })) + '</small></div>' +
    rows.map(dbRowHtml).join('');
}

function dbStateHtml(kind, q) {
  const busy = kind === 'busy';
  const noNums = kind === 'nonums';
  const title = busy ? t('dbBusyTitle') : (noNums ? t('dbNoNumsTitle') : t('dbEmptyTitle'));
  const sub = busy ? t('dbBusySub') : (noNums ? t('dbNoNumsSub', { q: q }) : t('dbEmptySub', { q: q }));
  const ico = busy ? 'wifi-off' : (noNums ? 'file-question' : 'search-x');
  return '<div class="db-state">' +
    '<span class="db-state-ico' + (busy ? ' is-warn' : '') + '"><i data-lucide="' + ico + '"></i></span>' +
    '<h3>' + esc(title) + '</h3>' +
    '<p>' + esc(sub) + '</p>' +
    (busy ? '<button class="db-retry" id="dbRetry">' + esc(t('dbRetry')) + '</button>' : '') +
    '<div class="db-state-row">' +
      '<button class="btn-primary" id="dbShoot">' + esc(t('dbShoot')) + '</button>' +
      '<button class="btn-ghost" id="dbManual">' + esc(t('dbManual')) + '</button>' +
    '</div>' +
  '</div>';
}

function openDbSearch() {
  dbStyles();
  openSheet(
    '<div class="sheet-search db-search">' +
      '<i data-lucide="search"></i>' +
      '<input id="dbQuery" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t('dbField')) + '">' +
      '<em class="db-pill">' + esc(t('dbPill')) + '</em>' +
    '</div>' +
    '<div id="dbResults"><p class="sub db-idle">' + esc(t('dbIdle')) + '</p></div>'
  );
  icons();

  const input = $('dbQuery');
  const box = $('dbResults');
  let rows = [];
  let seq = 0;
  let timer = null;

  const idle = () => { box.innerHTML = '<p class="sub db-idle">' + esc(t('dbIdle')) + '</p>'; };

  const run = async () => {
    const q = input.value.trim();
    if (normText(q).length < 2) { idle(); return; }
    const mine = ++seq;
    box.innerHTML = '<p class="sub db-idle">' + esc(t('dbSearching')) + '</p>';
    let res;
    try {
      res = await dbSearch(q);
    } catch (e) {
      if (mine !== seq) return;
      rows = [];
      box.innerHTML = dbStateHtml('busy', q);
      icons();
      return;
    }
    if (mine !== seq) return;
    rows = res.rows;
    if (rows.length) { box.innerHTML = dbRowsHtml(rows); icons(); return; }
    box.innerHTML = dbStateHtml(res.named ? 'nonums' : 'empty', q);
    icons();
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(run, 420);
  });
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { clearTimeout(timer); ev.preventDefault(); run(); }
  });
  setTimeout(() => { try { input.focus(); } catch (e) { /* no keyboard */ } }, 140);

  ui.sheetHandler = (ev) => {
    const row = ev.target.closest('[data-db]');
    if (row) {
      const p = rows.filter((x) => x.code === row.dataset.db)[0];
      if (p) openDbProduct(p);
      return;
    }
    if (ev.target.closest('#dbRetry')) { run(); return; }
    if (ev.target.closest('#dbShoot')) { dbGoLabel(); return; }
    if (ev.target.closest('#dbManual')) { dbGoManual(); return; }
  };
}

/* The label sheet's shape, with the database's numbers in it. */
function openDbProduct(p) {
  labelStyles();
  const dir = state.settings.lang === 'ar' ? 'rtl' : 'ltr';
  const grams = p.grams || 100;
  const line = [
    fmt(p.kcal) + ' ' + t('kcalUnit'),
    fmt(p.f) + ' ' + t('fat'),
    fmt(p.c) + ' ' + t('carbs'),
    fmt(p.p) + ' ' + t('protein')
  ].join(' · ');
  const cap = [p.name, p.brand, p.qty].filter(Boolean).join(' · ');

  openSheet(
    '<h2 dir="' + dir + '">' + t('dbDone') + '</h2>' +
    '<p class="sub" dir="' + dir + '">' + t('dbDoneSub') + '</p>' +
    '<div class="label-read">' +
      '<div class="label-read-cap" dir="' + dir + '">' + esc(cap) + '</div>' +
      '<div class="label-read-line" dir="' + dir + '">' + esc(line) + '</div>' +
    '</div>' +
    '<div class="ff2">' +
      '<label class="ff"><span>' + t('labelKcal') + '</span><input id="dbKcal" type="number" inputmode="decimal" min="0" step="1" value="' + p.kcal + '"></label>' +
      '<label class="ff"><span>' + t('protein') + '</span><input id="dbP" type="number" inputmode="decimal" min="0" step="0.1" value="' + p.p + '"></label>' +
    '</div>' +
    '<div class="ff2">' +
      '<label class="ff"><span>' + t('carbs') + '</span><input id="dbC" type="number" inputmode="decimal" min="0" step="0.1" value="' + p.c + '"></label>' +
      '<label class="ff"><span>' + t('fat') + '</span><input id="dbF" type="number" inputmode="decimal" min="0" step="0.1" value="' + p.f + '"></label>' +
    '</div>' +
    '<label class="ff"><span>' + t('labelGrams') + '</span><input id="dbGrams" type="number" inputmode="numeric" min="1" step="1" value="' + grams + '"></label>' +
    '<p class="ff-note" id="dbNote" dir="' + dir + '"></p>' +
    '<div class="sheet-actions"><button class="btn-primary" id="dbLog">' + t('labelLog') + '</button></div>'
  );

  const refresh = () => {
    const g = Number($('dbGrams').value) || 0;
    const k = Number($('dbKcal').value) || 0;
    $('dbNote').textContent = t('dbLogNote', { g: fmt(g), k: fmt(Math.round(k * g / 100)) });
  };
  ['dbKcal', 'dbGrams'].forEach((id) => $(id).addEventListener('input', refresh));
  refresh();
  $('dbLog').addEventListener('click', () => logDbProduct(p));
}

/* A database row is logged the way a label reading is: a name, the four
   numbers and a weight, with no foodId, so it never appears in his dish list. */
function logDbProduct(p) {
  const grams = Number($('dbGrams').value) || 0;
  if (!(grams > 0)) { toast(t('labelNeedGrams')); return; }
  const k100 = Number($('dbKcal').value) || 0;
  const p100 = Number($('dbP').value) || 0;
  const c100 = Number($('dbC').value) || 0;
  const f100 = Number($('dbF').value) || 0;
  const factor = grams / 100;
  const r1 = (n) => Math.round(n * 10) / 10;
  const name = p.name || t('labelEntry');
  const entry = {
    id: uid(),
    foodId: null,
    name: name,
    customName: name,
    grams: grams,
    oil: 0,
    kcal: Math.round(k100 * factor),
    protein: r1(p100 * factor),
    carbs: r1(c100 * factor),
    fat: r1(f100 * factor),
    ts: Date.now(),
    meal: mealType(new Date()),
    thumb: null
  };
  const key = dayKey();
  const list = state.days[key] || (state.days[key] = []);
  list.push(entry);
  save();
  closeSheet();
  toast(t('logged', { kcal: fmt(entry.kcal) }));
  navigate('home');
  renderHome();
}

function dbGoLabel() {
  closeSheet();
  if (ui.view !== 'camera') { ui.camTab = 'label'; navigate('camera'); return; }
  setCamTab('label');
}

function dbGoManual() {
  closeSheet();
  openFoodForm(null);
}

async function startPreview() {
  camLock(true);
  const video = $('camVideo');
  if (ui.stream) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  const wanted = !!ui.torch;        // the light he had on before this stream
  try {
    // Ask for the biggest frame the camera will give. A nutrition table is read
    // off the pixels, and the old 1440 square request often landed on a low-res
    // preview mode. `ideal` never fails: it takes the closest mode there is.
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: ui.facing }, width: { ideal: 3840 }, height: { ideal: 2160 } },
      audio: false
    });
    ui.stream = stream;
    video.srcObject = stream;
    video.hidden = false;
    $('camEmpty').hidden = true;
    await video.play().catch(() => {});
    const track = stream.getVideoTracks()[0];
    ui.camCaps = (track && track.getCapabilities) ? (track.getCapabilities() || null) : null;
    // Continuous autofocus, asked for explicitly. Without it the camera can sit
    // in a fixed or single-shot mode and hand back a soft frame.
    try {
      const focus = ui.camCaps && ui.camCaps.focusMode;
      if (focus && focus.indexOf('continuous') >= 0) {
        await track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] });
      }
    } catch (e) {}
    // A camera can report its torch capability a moment after it starts
    // playing, so it is read here as well as at the tap.
    await new Promise((r) => setTimeout(r, 250));
    ui.torchCaps = torchState(track);
    if (wanted) {
      const ok = await setTorch(track, true);
      ui.torch = ok;
      if (!ok) flashHelp();          // the light did not survive the restart
    } else {
      ui.torch = false;
    }
    paintTorch();
  } catch (e) {
    ui.stream = null;
    ui.torch = false;
    paintTorch();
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
  ui.torch = false;
  ui.camCaps = null;
  paintTorch();
  setZoom(1, true);
  camLock(false);
  resetPageZoom();
}

/* If the page itself ever ends up scaled (an older build, or a browser that
   ignored touch-action), put it back when the camera closes. The viewport is
   only pinned for a moment and then restored, so nothing else loses zoom. */
function resetPageZoom() {
  const vv = window.visualViewport;
  if (!vv || !(vv.scale > 1.01)) return;
  const m = document.querySelector('meta[name="viewport"]');
  if (!m) return;
  const orig = m.getAttribute('content') || '';
  try {
    m.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
    void document.documentElement.offsetWidth;
  } catch (e) {}
  setTimeout(() => { try { m.setAttribute('content', orig); } catch (e) {} }, 120);
}

/* ------------------------------------------------------------------ zoom --
   Small print needs the frame filled with the table, not the whole packet. The
   zoom is a crop, not a camera setting: the preview is scaled with CSS, and the
   capture takes the same centre square out of the real still. It behaves the
   same on every phone, and a 3x crop of a 12 megapixel photo still leaves about
   1300 px across the table, more detail than a 1x frame ever had.
   ------------------------------------------------------------------------- */

const ZOOM_MAX = 3;

function camZoomStyles() {
  if ($('camZoomStyle')) return;
  const st = document.createElement('style');
  st.id = 'camZoomStyle';
  st.textContent =
    '#viewfinder{touch-action:none;-webkit-user-select:none;user-select:none;' +
    '-webkit-touch-callout:none;overscroll-behavior:contain;}' +
    '.cam-stage{overscroll-behavior:contain;}' +
    /* While the camera is open the page itself is not zoomable at all. The rule
       has to reach the overlay, every element inside it, and the document,
       because on a real phone the finger lands on the video element or an
       overlay inside the viewfinder, never on the viewfinder box itself. It is
       added when the camera opens and taken away the moment it closes. */
    'html.cam-lock,html.cam-lock body{touch-action:none;overscroll-behavior:none;}' +
    'html.cam-lock #view-camera,html.cam-lock #view-camera *{touch-action:none !important;' +
    'overscroll-behavior:none;-webkit-user-select:none;user-select:none;' +
    '-webkit-touch-callout:none;}' +
    '#camVideo{transition:transform .18s ease-out;transform-origin:50% 50%;}' +
    '.cam-zoom{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);' +
    'padding:4px 12px;border-radius:999px;background:rgba(11,14,19,.72);color:#f5f1e8;' +
    'font-size:13px;font-weight:600;letter-spacing:.02em;pointer-events:none;' +
    'opacity:0;transition:opacity .18s ease-out;z-index:3;}' +
    '.cam-zoom.is-on{opacity:1;}';
  document.head.appendChild(st);
}

/* The lock that exists only while the camera overlay is open. */
let camMetaOrig = null;

function camLock(on) {
  camZoomStyles();
  const root = document.documentElement;
  const m = document.querySelector('meta[name="viewport"]');
  if (on) {
    root.classList.add('cam-lock');
    if (m && camMetaOrig === null) {
      camMetaOrig = m.getAttribute('content') || '';
      m.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
    }
  } else {
    root.classList.remove('cam-lock');
    if (m && camMetaOrig !== null) {
      m.setAttribute('content', camMetaOrig);
      camMetaOrig = null;
    }
  }
}

/* A capturing guard at the document level, acting only when the gesture began
   inside the viewfinder. A non-passive listener here is what makes the browser
   wait for us instead of zooming the page on the compositor first. */
function camGestureGuards() {
  const root = document.documentElement;
  if (root.dataset.camGuard) return;
  root.dataset.camGuard = '1';
  // Anywhere on the camera overlay counts, not just the viewfinder box: his
  // finger can land on the hint, the shutter row or the frame, and a page zoom
  // that starts there is the same bug. Nothing outside the overlay is touched.
  const inside = (t) => {
    const cam = $('view-camera');
    if (!cam || !t || typeof t.clientX !== 'number') return false;
    const r = cam.getBoundingClientRect();
    return t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom;
  };
  const block = (e) => {
    if (!root.classList.contains('cam-lock') && !ui.stream) return;
    const t = (e.touches && e.touches[0]) || e;
    if (!inside(t)) return;
    if (e.cancelable) e.preventDefault();
  };
  ['touchmove', 'gesturestart', 'gesturechange'].forEach((name) => {
    document.addEventListener(name, block, { capture: true, passive: false });
  });
}

function camZoomPill() {
  const vf = $('viewfinder');
  if (!vf) return null;
  let pill = $('camZoom');
  if (!pill) {
    pill = document.createElement('div');
    pill.id = 'camZoom';
    pill.className = 'cam-zoom';
    vf.appendChild(pill);
  }
  return pill;
}

let zoomPillTimer = 0;

function setZoom(z, silent) {
  const next = Math.min(ZOOM_MAX, Math.max(1, Number(z) || 1));
  ui.zoom = Math.round(next * 100) / 100;
  const video = $('camVideo');
  if (video) video.style.transform = ui.zoom > 1.001 ? 'scale(' + ui.zoom + ')' : '';
  const pill = camZoomPill();
  if (!pill) return;
  pill.textContent = fmt(ui.zoom) + '\u00d7';
  if (!silent && ui.zoom > 1.001) {
    pill.classList.add('is-on');
    clearTimeout(zoomPillTimer);
    zoomPillTimer = setTimeout(() => pill.classList.remove('is-on'), 1200);
  } else {
    pill.classList.remove('is-on');
  }
}

function wireZoom() {
  camGestureGuards();
  const vf = $('viewfinder');
  if (!vf || vf.dataset.zoomWired) return;
  vf.dataset.zoomWired = '1';
  camZoomStyles();
  const pts = new Map();
  let startDist = 0;
  let startZoom = 1;
  const dist = () => {
    const a = [...pts.values()];
    if (a.length < 2) return 0;
    return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
  };
  vf.addEventListener('pointerdown', (e) => {
    if (!ui.stream) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { startDist = dist(); startZoom = ui.zoom; }
  });
  vf.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && startDist > 10) {
      setZoom(startZoom * (dist() / startDist));
      if (e.cancelable) e.preventDefault();
    }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) startDist = 0; };
  vf.addEventListener('pointerup', up);
  vf.addEventListener('pointercancel', up);
  vf.addEventListener('pointerleave', up);

  /* Same pinch again from the touch events, because some Android builds route
     the two-finger gesture there and never send a second pointermove. Both
     paths set the same absolute zoom, so they cannot double each other. */
  const touchDist = (tl) => Math.hypot(tl[0].clientX - tl[1].clientX, tl[0].clientY - tl[1].clientY);
  const stop = (e) => { if (e.cancelable) e.preventDefault(); };
  let tDist = 0;
  let tZoom = 1;
  vf.addEventListener('touchstart', (e) => {
    if (!ui.stream) return;
    if (e.touches.length === 2) { tDist = touchDist(e.touches); tZoom = ui.zoom; }
    if (e.touches.length > 1) stop(e);
  }, { passive: false });
  vf.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && tDist > 10) setZoom(tZoom * (touchDist(e.touches) / tDist));
    stop(e);
  }, { passive: false });
  // Safari's own gesture events, and the double-tap that zooms a page.
  ['gesturestart', 'gesturechange', 'gestureend', 'dblclick'].forEach((name) => {
    vf.addEventListener(name, stop, { passive: false });
  });
  // A wheel does the same on a desktop, which is how it gets tested here.
  vf.addEventListener('wheel', (e) => {
    if (!ui.stream) return;
    setZoom(ui.zoom * (e.deltaY < 0 ? 1.08 : 0.93));
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
}

function withTimeout(p, ms) {
  return Promise.race([
    p,
    new Promise((resolve) => setTimeout(() => resolve(null), ms))
  ]);
}

/* The still the camera can give, at full size when the browser can take one.
   takePhoto fires the real still capture: the sensor's resolution, its own focus
   and its own exposure, instead of a frame lifted off the preview. */
async function captureStill() {
  const track = ui.stream && ui.stream.getVideoTracks()[0];
  if (track && typeof window.ImageCapture === 'function' && ImageCapture.prototype.takePhoto) {
    try {
      const ic = new ImageCapture(track);
      if (ic.getPhotoCapabilities) {
        const caps = await withTimeout(ic.getPhotoCapabilities().catch(() => null), 1500);
        const w = caps && caps.imageWidth && caps.imageWidth.max;
        const h = caps && caps.imageHeight && caps.imageHeight.max;
        if (w && h) await withTimeout(ic.setOptions({ imageWidth: w, imageHeight: h }).catch(() => {}), 1500);
      }
      const blob = await withTimeout(ic.takePhoto(), 4000);
      if (blob && blob.size) {
        const bmp = await bitmapFrom(blob, 0);
        if (bmp) return bmp;
      }
    } catch (e) {}
  }
  // Fall back to a frame off the preview, at the preview's own resolution.
  const video = $('camVideo');
  if (!video || !video.videoWidth) return null;
  const c = document.createElement('canvas');
  c.width = video.videoWidth;
  c.height = video.videoHeight;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(video, 0, 0);
  return c;
}

/* The centre square the viewfinder shows, at the zoom he set, encoded once at
   the size this tab wants. */
function encodeStill(img, opts) {
  // Zooming into a photo cannot invent pixels, so the crop is held at 800 px
  // across: on a phone still that never binds, and on a device that can only
  // hand back a preview frame it stops the zoom from making the print smaller.
  const shortest = Math.min(img.width, img.height);
  const cap = Math.max(1, shortest / 800);
  const zoom = Math.min(ui.zoom > 1.001 ? ui.zoom : 1, cap);
  const side = shortest / zoom;
  const sx = (img.width - side) / 2;
  const sy = (img.height - side) / 2;
  const edge = Math.max(1, Math.round(Math.min(opts.maxEdge, side)));
  const canvas = document.createElement('canvas');
  canvas.width = edge;
  canvas.height = edge;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  try { ctx.drawImage(img, sx, sy, side, side, 0, 0, edge, edge); } catch (e) { return null; }
  let q = opts.quality;
  let out = canvas.toDataURL('image/jpeg', q);
  // Hold the upload under the budget: step the quality down, never the pixels.
  while (opts.budget && out.length * 0.75 > opts.budget && q > 0.6) {
    q -= 0.07;
    out = canvas.toDataURL('image/jpeg', q);
  }
  const tc = document.createElement('canvas');
  tc.width = 240;
  tc.height = 240;
  const tctx = tc.getContext('2d');
  let thumb = null;
  if (tctx) { tctx.drawImage(canvas, 0, 0, 240, 240); thumb = tc.toDataURL('image/jpeg', 0.7); }
  canvas.width = 0;
  canvas.height = 0;
  tc.width = 0;
  tc.height = 0;
  if (!out || out.indexOf('data:image/jpeg;base64,') !== 0 || out.length < PHOTO.minChars) return null;
  return { photo: out, thumb: thumb, bytes: Math.round(out.length * 0.75), edge: edge };
}

async function shoot() {
  if (ui.busy) return;
  if (!ui.stream) { $('fileCamera').click(); return; }
  ui.busy = true;
  let img = null;
  try { img = await captureStill(); } catch (e) { img = null; }
  const opts = ui.camTab === 'label' ? LABEL_PHOTO : PLATE_PHOTO;
  let enc = null;
  if (img) { try { enc = encodeStill(img, opts); } catch (e) { enc = null; } }
  if (img && typeof img.close === 'function') { try { img.close(); } catch (e) {} }
  ui.busy = false;
  if (!enc || !enc.photo) { toast(t('photoUnreadable'), 7000); return; }
  if (ui.camTab === 'label') useLabelShot(enc); else handlePhoto(enc.photo);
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

/* The floor is measured, not guessed. A 512 px food photo re-encoded at q0.8
   weighs about 15.6 KB here, and even a perfectly flat 512x384 picture still
   weighs 3.7 KB, which is roughly 4,900 characters as a data URL. A blank
   canvas comes back as "data:," at six characters. So 1,000 characters sits far
   below any real photo and far above a failed one, and cannot turn one away. */
const PHOTO = { maxEdge: 512, quality: 0.8, minChars: 1000 };

/* ---- HEIC ---------------------------------------------------------------
   Samsung and iPhone cameras save HEIC, and no browser on Android can read
   one: Chrome has no HEIF decoder, on any version, and never has. So the file
   is converted inside the page by a decoder fetched from a CDN the first time
   a HEIC actually appears, then cached for the session. Two mirrors, because
   one CDN having a bad day must not turn into a dead end. Nothing is pasted
   and nothing is built: one script tag.
   ---------------------------------------------------------------------- */
const HEIC_CDNS = [
  'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js',
  'https://unpkg.com/heic2any@0.0.4/dist/heic2any.min.js'
];
/* A 50 megapixel frame is about 200 MB of pixels and would kill the tab
   before any resizing could happen, so the guard runs on the size written in
   the file itself, before a single pixel is decoded. Above it the original
   file goes to the model untouched instead. */
const HEIC_MAX_PIXELS = 12000000;

let heicLib = null;
let heicLoading = null;

function loadHeic() {
  if (window.heic2any) { heicLib = window.heic2any; return Promise.resolve(heicLib); }
  if (heicLib) return Promise.resolve(heicLib);
  if (heicLoading) return heicLoading;
  heicLoading = new Promise(function (resolve) {
    let i = 0;
    const next = function () {
      if (i >= HEIC_CDNS.length) return resolve(null);
      const s = document.createElement('script');
      s.src = HEIC_CDNS[i++];
      s.async = true;
      s.onload = function () {
        if (window.heic2any) { heicLib = window.heic2any; resolve(heicLib); }
        else { try { s.remove(); } catch (e) {} next(); }
      };
      s.onerror = function () { try { s.remove(); } catch (e) {} next(); };
      document.head.appendChild(s);
    };
    next();
  });
  return heicLoading;
}

/* The extension is not enough: some pickers hand over a file with no type at
   all, and some rename. So the first bytes are read too, and the brand inside
   the HEIF container decides. */
function heicBrand(bytes) {
  if (!bytes || bytes.length < 12) return false;
  const tag = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
  if (tag !== 'ftyp') return false;
  const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
  return ['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1', 'heif'].indexOf(brand) >= 0;
}

async function isHeicFile(file) {
  const type = String(file.type || '').toLowerCase();
  if (type === 'image/heic' || type === 'image/heif' || type === 'image/heic-sequence' || type === 'image/heif-sequence') return true;
  if (/\.(heic|heif|hif)$/i.test(String(file.name || ''))) return true;
  try {
    const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    return heicBrand(head);
  } catch (e) {
    return false;
  }
}

/* The width and height are written in the container's ispe boxes, in the
   clear, before the picture is decoded. The largest one is the real picture;
   the small ones are thumbnails. */
async function heicSize(file) {
  try {
    const buf = await file.slice(0, 512 * 1024).arrayBuffer();
    const bytes = new Uint8Array(buf);
    const view = new DataView(buf);
    let best = null;
    for (let i = 0; i + 16 < bytes.length; i++) {
      if (bytes[i] === 0x69 && bytes[i + 1] === 0x73 && bytes[i + 2] === 0x70 && bytes[i + 3] === 0x65) {
        const w = view.getUint32(i + 8);
        const h = view.getUint32(i + 12);
        if (w > 0 && h > 0 && w < 100000 && h < 100000 && (!best || w * h > best.w * best.h)) best = { w: w, h: h };
        i += 12;
      }
    }
    return best;
  } catch (e) {
    return null;
  }
}

async function heicToJpeg(file) {
  const lib = await loadHeic();
  if (!lib) return null;
  try {
    const out = await lib({ blob: file, toType: 'image/jpeg', quality: 0.9, multiple: false });
    const blob = Array.isArray(out) ? out[0] : out;
    return blob && blob.size ? blob : null;
  } catch (e) {
    return null;
  }
}

/* The one row that says work is happening, in the place the analyzing label
   already lives. Silence on a 50 megapixel file reads as broken. */
function photoWorking(on, key) {
  const row = $('camAnalyzing');
  if (!row) return;
  if (on) {
    row.hidden = false;
    setAnalyzingLabel(key || 'analyzing');
    animateProgress();
  } else {
    finishProgress();
    row.hidden = true;
  }
}

/* The original file, typed correctly, so the model can read a HEIC itself when
   the page cannot decode one. */
async function rawDataUrl(file) {
  const mime = String(file.type || '').toLowerCase();
  const type = mime.indexOf('image/') === 0 ? mime : (await isHeicFile(file) ? 'image/heic' : 'image/jpeg');
  const url = await readFile(file);
  const comma = url.indexOf(',');
  return 'data:' + type + ';base64,' + url.slice(comma + 1);
}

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
  if (!out || out.indexOf('data:image/jpeg;base64,') !== 0 || out.length < PHOTO.minChars) return null;
  return out;
}

/* A file straight off the phone is decoded from the file itself, at a capped
   width, so several megabytes never turn into a base64 string in memory first.
   The EXIF orientation is applied on the way in, so a photo taken sideways is
   neither turned away nor sent lying on its side. An <img> cannot read every
   file a phone hands over, so the browser's own decoder gets a turn too. */
function bitmapFrom(blob, resizeWidth) {
  return new Promise(function (resolve) {
    if (typeof createImageBitmap !== 'function') return resolve(null);
    const opts = { imageOrientation: 'from-image' };
    if (resizeWidth > 0) opts.resizeWidth = Math.round(resizeWidth);
    createImageBitmap(blob, opts)
      .then(function (bmp) { resolve(bmp && bmp.width && bmp.height ? bmp : null); })
      .catch(function () { resolve(null); });
  });
}

/* Whatever the phone hands over goes in, a File or a data URL, and a reason
   comes back out, so the screen can say what actually happened. */
async function preparePhoto(input, opts) {
  let img = null;
  let url = '';
  const isFile = input && typeof input !== 'string' && typeof input.size === 'number';
  if (isFile && await isHeicFile(input)) {
    photoWorking(true, 'heicConverting');
    const dims = await heicSize(input);
    const tooBig = !!(dims && dims.w * dims.h > HEIC_MAX_PIXELS);
    const jpeg = tooBig ? null : await heicToJpeg(input);
    photoWorking(false);
    if (!jpeg) return { error: tooBig ? 'toobig' : 'decode' };
    input = jpeg;
  }
  if (input && typeof input !== 'string' && typeof input.size === 'number') {
    img = await bitmapFrom(input, (opts && opts.maxEdge) || PHOTO.maxEdge);
    if (!img) {
      url = URL.createObjectURL(input);
      img = await loadImage(url);
      if (!img) img = await bitmapFrom(input, 0);
    }
  } else {
    img = await loadImage(input);
    if (!img && typeof input === 'string') {
      img = await bitmapFrom(await (await fetch(input)).blob(), 0);
    }
  }
  if (!img) {
    if (url) { try { URL.revokeObjectURL(url); } catch (e) {} }
    return { error: 'decode' };
  }
  const maxEdge = (opts && opts.maxEdge) || PHOTO.maxEdge;
  const quality = (opts && opts.quality) || PHOTO.quality;
  const photo = toJpeg(img, maxEdge, quality);
  const thumb = toJpeg(img, 240, 0.7);
  if (url) { try { URL.revokeObjectURL(url); } catch (e) {} }
  if (typeof img.close === 'function') { try { img.close(); } catch (e) {} }
  if (!photo) return { error: 'empty' };
  return { photo: photo, thumb: thumb || null, bytes: Math.round(photo.length * 0.75) };
}

/* The gallery has to show every photo on the phone. Android greys out a file
   whose type it cannot map, which reads as "the app only takes JPEGs", so the
   extensions are spelled out beside the wildcard. index.html is not ours to
   edit, so the input is corrected here. */
function photoPickerFix() {
  const accept = 'image/*,.jpg,.jpeg,.png,.webp,.heic,.heif,.avif,.gif,.bmp,.tif,.tiff,.dng';
  const gallery = $('fileGallery');
  if (gallery) {
    gallery.setAttribute('accept', accept);
    gallery.removeAttribute('capture');
  }
  const cam = $('fileCamera');
  if (cam) cam.setAttribute('accept', accept);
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

  const prepared = await preparePhoto(dataUrl, PLATE_PHOTO);
  if (!prepared || prepared.error) {
    /* A file this page cannot decode is not a dead end: the model reads the
       original bytes itself. The picture will not show afterwards, and the
       screen says so in one line. */
    if (dataUrl && typeof dataUrl !== 'string' && typeof dataUrl.size === 'number' && recognitionReady()) {
      await handleRawPhoto(dataUrl);
      return;
    }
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

    /* One failed call is not a verdict on his connection. A dropped request, a
       busy model or a slow answer gets one more try before he is told anything,
       and it usually lands. Only a second failure reaches the screen. */
    if (!res && err && retryableRecognition(err)) {
      await new Promise((r) => setTimeout(r, 600));
      try {
        res = await recognizePlate(hero);
        err = null;
      } catch (e) {
        err = e;
      }
    }

    clearTimeout(slow);
    finishProgress();
    await new Promise((r) => setTimeout(r, 220));
    $('camAnalyzing').hidden = true;
    ui.busy = false;

    // 1. the model named a dish: that is the answer, straight away
    if (res && res.dish) {
      openResult(aiResult(res, hero, thumb));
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
    // He reads one sentence in his own Arabic. Nothing about models, tokens or
    // status codes reaches the screen.
    toast(t(errorKey(err)), 5000);
    openResult({ foodId: null, oil: 'little', ai: true, pickReason: 'failed', image: hero, thumb: thumb });
    return;
  }

  /* ---- no key: exactly the v6 flow, he picks the dish ------------------- */
  ui.busy = false;
  const food = forced ? getFood(forced) : null;
  if (!food) {
    toast(t('errKey'), 5000);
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

/* The last way through: the original file goes to the model untouched. Gemini
   reads HEIC itself, so a 50 megapixel Samsung shot still gets an answer; the
   one thing it cannot do is show the picture again afterwards. */
async function handleRawPhoto(file) {
  $('camEmpty').hidden = true;
  photoWorking(true, 'photoRawRead');
  const slow = setTimeout(() => setAnalyzingLabel('readingSlow'), 9000);

  let res = null;
  let err = null;
  try {
    res = await recognizePlate(await rawDataUrl(file));
  } catch (e) {
    err = e;
  }

  clearTimeout(slow);
  photoWorking(false);
  ui.busy = false;

  if (res && res.dish) {
    toast(t('photoNoPreview'), 6000);
    openResult(aiResult(res, '', null));
    return;
  }
  if (res && res.unsure) {
    toast(t('photoNoPreview'), 6000);
    openResult({ foodId: null, oil: 'little', ai: true, pickReason: 'unsure', image: '', thumb: null, alternatives: altIds(res.alternatives) });
    return;
  }
  toast(t(errorKey(err)), 5000);
  openResult({ foodId: null, oil: 'little', ai: true, pickReason: 'failed', image: '', thumb: null });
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
  // The alias map holds one space-separated string per dish, so "بطاطا مشوية"
  // has to be found as a whole phrase inside that string. Comparing it to the
  // whole string was why a roast sweet potato came back as a dish the list does
  // not have, and lost its piece chips.
  const aliasOf = (f) => normText(dishAlias(f));
  const inAlias = (f, s) => {
    const a = aliasOf(f);
    return a ? (' ' + a + ' ').indexOf(' ' + s + ' ') >= 0 : false;
  };
  const exact = foods.find((f) => normText(f.ar) === q || normText(f.en) === q || inAlias(f, q));
  if (exact) return exact;

  // Every word he said is in the dish's own name or its aliases. Two words at
  // least, so "رز" alone cannot pull up "رز بلبن" by accident.
  const words = q.split(' ').filter(Boolean);
  if (words.length >= 2) {
    const byWords = foods.find((f) => {
      const pool = ' ' + [normText(f.ar), normText(f.en), aliasOf(f)].join(' ') + ' ';
      return words.every((w) => pool.indexOf(' ' + w + ' ') >= 0);
    });
    if (byWords) return byWords;
  }

  let best = null;
  foods.forEach((f) => {
    const n = normText(f.ar);
    if (n.length >= 5 && q.indexOf(n) >= 0 && (!best || n.length > normText(best.ar).length)) best = f;
  });
  if (best) return best;
  // He said less than the list says: "بطاطا" for "بطاطا حلوة مشوية".
  if (q.length >= 5) {
    const shorter = foods.find((f) => normText(f.ar).indexOf(q) >= 0);
    if (shorter) return shorter;
  }
  return null;
}

/* Per account, at most 300 saved dishes. Over that, the oldest model-made dish
   that no logged meal points to goes first. His own typed dishes and any dish a
   meal still uses are never dropped. */
const DISH_CEILING = 300;
function pruneDishes(keepId) {
  const ai = state.ai || [];
  const total = () => (state.custom || []).length + ai.length;
  if (total() <= DISH_CEILING) return;
  const used = {};
  Object.keys(state.days || {}).forEach((d) => (state.days[d] || []).forEach((e) => { if (e && e.foodId) used[e.foodId] = 1; }));
  for (let i = ai.length - 1; i >= 0 && total() > DISH_CEILING; i--) {
    if (ai[i].id !== keepId && !used[ai[i].id]) ai.splice(i, 1);
  }
}

/* A dish the list does not have: the model's name, the model's numbers, kept
   on the phone so an entry logged from it still opens later. */
function makeAiFood(res) {
  const grams = Math.round(clamp(res.portionGrams || 250, 20, 1500));
  state.ai = Array.isArray(state.ai) ? state.ai : [];
  // The same dish named again is the dish he already has, not a second row.
  // A mixed plate is never reused: its numbers are that one plate's.
  if (!res.mixed) {
    const q = normText(res.dish);
    const had = q && (state.custom || []).concat(state.ai).find((f) => f && !f.mixed && (normText(f.ar) === q || normText(f.en) === q));
    if (had) return had;
  }
  const food = {
    id: 'ai-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    en: res.dish, ar: res.dish, cuisine: 'custom', ai: true, mixed: !!res.mixed,
    per100: { kcal: res.per100.kcal, p: res.per100.p, c: res.per100.c, f: res.per100.f },
    // A mixed plate has no natural piece and no plate fraction: grams only.
    portions: res.mixed ? {} : { plate: grams, half: Math.max(20, Math.round(grams / 2)) }
  };
  state.ai.unshift(food);
  pruneDishes(food.id);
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

/* Which sentence he reads when the call fails. */
/* Which failures are worth one more try. A refused key, a refused request or a
   quota answer will say exactly the same thing again, so they are not. */
function retryableRecognition(e) {
  const c = e && e.code;
  return !(c === 'key' || c === 'bad' || c === 'quota');
}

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

/* The model's answer, turned into the result screen. The list wins on the
   name; the weight is the range the model gave and the plate it measured, and
   the assumption line says which of the two moved it. */
function aiResult(res, hero, thumb) {
  // A plate of several foods has no dish in the list to match: its numbers are
  // the sum of its parts, and its portion is grams only.
  const inList = res.mixed ? null : matchFood(res.dish);   // the list's numbers win
  const food = inList || makeAiFood(res);      // otherwise the model's own
  // Is there a list dish behind these numbers at all? A dish the list does not
  // know, or a plate whose every part fell back to the model, is the app
  // guessing. It says so, and it does not wear the model's own percentage: the
  // model saying it is sure is not evidence that it is right.
  const parts = res.components || [];
  const unlisted = res.mixed ? !parts.some((c) => c.fromList) : !inList;
  const conf = typeof res.confidence === 'number' ? res.confidence : null;
  // A meal that came from words has no plate behind it: no range, no percentage
  // and no oil question, because the amounts are his and the fat is already in
  // the numbers. What it has instead is the parts he named, one photo each.
  const fromChat = !!res.fromChat;
  return {
    foodId: food.id,
    grams: res.portionGrams || defPortion(food),
    oil: 'little',                             // the model's per-100 g already counts the fat
    name: foodName(food),
    confidence: fromChat ? null : (unlisted && conf !== null ? Math.min(conf, 0.4) : conf),
    ai: true,
    unlisted: unlisted,                        // nothing in the list stands behind these numbers
    mixed: !!res.mixed,
    modelPer100: res.per100 || null,           // what the model said, in case he renames it
    estimate: fromChat ? true : !inList,       // the numbers are the model's
    estGrams: fromChat ? false : !!res.portionGrams,   // the weight is its read of the plate
    unitMode: res.portionGrams ? 'g' : undefined,   // the estimate is a weight, not a count of pieces
    gramsLow: fromChat ? null : (res.portionLow || null),
    gramsHigh: fromChat ? null : (res.portionHigh || null),
    weightConf: fromChat ? null : (typeof res.weightConf === 'number' ? res.weightConf : null),
    assumption: res.assumption || '',
    warnReason: res.warnReason || '',
    vessel: res.vessel || '',
    image: hero,
    thumb: thumb,
    model: res.model || '',
    alternatives: altIds(res.alternatives),
    fromChat: fromChat,
    parts: res.parts || null
  };
}

/* ---------------------------------------------------------------- result -- */

function openResult(opts) {
  ui.result = Object.assign({ entryId: null, customName: null, manual: false }, opts);
  const food = getFood(ui.result.foodId);
  if (food && !ui.result.grams) ui.result.grams = defPortion(food);
  // The number the estimate opened on. Move it and the range on screen is no
  // longer about the plate he photographed, so it goes away.
  if (!ui.result.gramsCenter && ui.result.grams) ui.result.gramsCenter = ui.result.grams;
  renderResult();
  navigate('result');
}

/* The range and the assumption under the estimate. Built from this file,
   because index.html is not touched: three small lines that read like the rest
   of the card, and nothing else on the screen moves. */
function aiEstimateLines() {
  let range = $('aiRange');
  if (range) return { range: range, conf: $('aiConf'), assume: $('aiAssume'), warn: $('aiWarn'), note: $('aiNote') };
  const card = $('portionCard');
  const est = $('gramsEst');
  if (!card || !est) return null;

  const style = document.createElement('style');
  style.textContent =
    '#aiRange{margin-top:7px;text-align:center;font-size:13px;font-weight:600;line-height:1.45;color:var(--muted);}' +
    '#aiRange b{font-weight:800;color:var(--text);}' +
    '#aiConf{margin-top:8px;text-align:center;}' +
    '#aiConf span{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;background:var(--tint);border:1px solid var(--line);}' +
    '#aiConf i{font-style:normal;font-size:11px;font-weight:600;color:var(--muted);}' +
    '#aiConf b{font-size:14px;font-weight:800;color:var(--text);}' +
    '#aiConf.is-low b{color:var(--sun-ink);}' +
    '#aiWarn{margin-top:6px;text-align:center;font-size:11px;line-height:1.5;color:var(--sun-ink);}' +
    '#aiAssume{margin-top:5px;text-align:center;font-size:11px;line-height:1.5;color:var(--muted-2);}' +
    '#aiNote{margin-top:9px;text-align:center;}' +
    '#aiNote span{display:inline-block;padding:6px 12px;border-radius:999px;border:1px dashed var(--line);' +
      'font-size:11.5px;font-weight:700;line-height:1.5;color:var(--sun-ink);}';
  document.head.appendChild(style);

  const mk = (id) => { const p = document.createElement('p'); p.id = id; p.hidden = true; return p; };
  range = mk('aiRange');
  const conf = mk('aiConf');
  const warn = mk('aiWarn');
  const assume = mk('aiAssume');
  const note = mk('aiNote');
  // under the number, in the order he reads it: the range, how sure it is, the
  // warning when there is one, then what it assumed
  est.parentNode.insertBefore(assume, est.nextSibling);
  est.parentNode.insertBefore(warn, est.nextSibling);
  est.parentNode.insertBefore(note, est.nextSibling);
  est.parentNode.insertBefore(conf, est.nextSibling);
  est.parentNode.insertBefore(range, est.nextSibling);
  return { range: range, conf: conf, assume: assume, warn: warn, note: note };
}

/* How sure the app is of the number on screen, said the only way it can keep
   the promise: from how wide the range is next to the number itself, not from
   the model's opinion of the weight. A tight range reads high, a wide one reads
   low, and the label says confidence in the estimate, never accuracy of it. */
function estimateConfidence(low, high, grams) {
  if (!low || !high || !grams || high <= low) return null;
  const half = (high - low) / 2;
  return Math.round(clamp(100 - (100 * half) / grams, 25, 92));
}

/* Shown while the number on screen is still the one the estimate opened on. */
function renderAiEstimate(r, food) {
  const nodes = aiEstimateLines();
  if (!nodes) return;
  const moved = r.gramsCenter ? Math.abs(r.grams - r.gramsCenter) > 1 : false;
  const show = !r.manual && !moved && r.gramsLow && r.gramsHigh && r.gramsHigh > r.gramsLow;
  const conf = show ? estimateConfidence(r.gramsLow, r.gramsHigh, r.grams) : null;
  nodes.range.hidden = !show;
  nodes.conf.hidden = conf === null;
  nodes.assume.hidden = !show || !r.assumption;
  // True whether or not the number has been touched: where the numbers came
  // from does not stop being true when he moves the slider.
  nodes.note.hidden = !r.unlisted;
  if (r.unlisted) nodes.note.innerHTML = '<span>' + esc(t('aiNotListed')) + '</span>';
  // Wide range first, then a reason the model actually gave. A clear photo with
  // a tight range never gets told its photo is unclear.
  let warn = show && conf !== null && conf < 60 ? String(r.warnReason || '') : '';
  // A wide range with no cause to name still deserves a word, and that word
  // never mentions the photo.
  if (!warn && show && conf !== null && conf < 45) warn = t('aiWarnSoft');
  nodes.warn.hidden = !warn;
  if (!show) return;
  const u = t(food && food.unit === 'ml' ? 'mlShort' : 'gramsShort');
  nodes.range.innerHTML = t('aiRange', {
    lo: '<b>' + fmt(r.gramsLow) + '</b>',
    hi: '<b>' + fmt(r.gramsHigh) + '</b>',
    u: esc(u)
  });
  if (conf !== null) {
    nodes.conf.classList.toggle('is-low', conf < 45);
    nodes.conf.innerHTML = '<span><i>' + esc(t('aiConf')) + '</i><b>' + conf + '%</b></span>';
  }
  nodes.assume.textContent = t('aiAssume', { x: r.assumption });
  if (warn) nodes.warn.textContent = warn;
}

/* A long dish name gets its own column and wraps there, and the edit label sits
   under it. On one row the two ran into each other as soon as the name needed a
   second line. Injected here because index.html and styles.css are not ours to
   change. */
function headLayout() {
  if ($('aiHeadStyle')) return;
  const style = document.createElement('style');
  style.id = 'aiHeadStyle';
  style.textContent =
    '.result-head{flex-direction:column;align-items:stretch;gap:1px;}' +
    '.result-head .dish-name{flex:0 0 auto;min-width:0;max-width:100%;line-height:1.18;overflow-wrap:break-word;word-break:break-word;}' +
    '.result-head .link-btn{align-self:flex-end;padding:0;margin-top:3px;}';
  document.head.appendChild(style);
}

function renderResult() {
  const r = ui.result;
  if (!r) return;
  headLayout();
  const food = getFood(r.foodId);

  const img = $('resultImg');
  const valid = typeof r.image === 'string' && r.image.indexOf('data:image/') === 0;
  const photo = valid ? null : dishImage(r.foodId);
  const file = valid ? '' : dishPhoto(r.foodId);
  img.removeAttribute('data-fb');
  img.style.display = '';
  if (valid) { img.src = r.image; img.style.visibility = 'visible'; }
  else if (file) {
    img.src = file;
    if (photo) img.setAttribute('data-fb', photo.hero);
    img.style.visibility = 'visible';
  }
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

  // A name long enough to wrap loses the dotted underline: the decoration of
  // the first line is painted across the letters of the second and eats them.
  // Measured once the view is on screen: a hidden element reports no line boxes.
  const dn = $('dishName');
  if (dn) {
    dn.classList.remove('is-wrapped');
    requestAnimationFrame(() => {
      if (!dn.textContent) return;
      const rg = document.createRange();
      rg.selectNodeContents(dn);
      dn.classList.toggle('is-wrapped', rg.getClientRects().length > 1);
    });
  }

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

  // A meal that came from words: the hero would be a photo of a dish he may not
  // have eaten, so it goes, and the header says where the meal came from. The
  // parts carry their own photos instead, one each.
  const rview = $('view-result');
  const oldTop = $('chatResTop');
  if (oldTop) oldTop.remove();
  const oldItems = $('chatResItems');
  if (oldItems) oldItems.remove();
  rview.classList.toggle('is-text', !!r.fromChat);
  if (r.fromChat) {
    rview.insertBefore(chatResTopNode(), rview.firstElementChild);
    const head = document.querySelector('#view-result .result-head');
    if (head) head.parentNode.insertBefore(chatResItemsNode(r), head.nextSibling);
    $('portionChips').hidden = true;      // the amount came from his words, not from a plate
  } else {
    $('portionChips').hidden = false;
  }

  // Which numbers are ours and which are the model's. Two separate things: the
  // dish's per-100 g values, and the weight of the portion in the frame.
  const est = !!r.estimate;
  paintEstimateMark(r);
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

/* The estimate label follows the number, not the screen. A photo result stays
   an estimate whatever he does to the amount: 325 g is half of a photographed
   plate, not a measured weight. It goes away only for a weight he typed
   himself, because that is the one number the app did not guess. */
function paintEstimateMark(r) {
  const on = !!(r && r.estimate && !r.fromChat && !r.typedGrams);
  const pill = $('estPill');
  const word = $('gramsEst');
  if (pill) pill.hidden = !on;
  if (word) word.hidden = !on;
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

  $('mKcal').textContent = '\u2014';
  $('mProtein').textContent = '\u2014';
  $('mCarbs').textContent = '\u2014';
  $('mFat').textContent = '\u2014';
  $('gramsVal').value = '\u2014';
  renderPickChips();
  icons();
}

/* The model's own word for the container the food is in, when it is one the
   app can say. The assumption line and the portion chips have to agree: if the
   photo shows a bowl, the chip cannot offer a plate. */
const VESSELS = [
  [/\u0633\u0644\u0637\u0627\u0646\u064a|\u0628\u0648\u0644\u0629|\u0637\u0627\u0633\u0629|bowl/i, 'vesselBowl'],
  [/\u0637\u0627\u062c\u0646|tagine/i, 'vesselTagine'],
  [/\u0635\u064a\u0646\u064a|foil|tray/i, 'vesselTray'],
  [/\u0639\u0644\u0628|container|box|tupper/i, 'vesselBox'],
  [/\u0643\u0648\u0628\u0627\u064a|\u0643\u0648\u0628|glass|cup/i, 'vesselGlass'],
  [/\u0637\u0628\u0642|plate/i, 'vesselPlate'],
  [/\u0625\u064a\u062f|\u0627\u064a\u062f|\u064a\u062f|hand/i, 'vesselHand']
];

/* Which vessel words are feminine, so the "whole" chip agrees with the word
   the model actually named: سلطانية كاملة, طبق كامل. English does not care. */
const VESSEL_FEMININE = /\u0633\u0644\u0637\u0627\u0646\u064a|\u0628\u0648\u0644\u0629|\u0635\u064a\u0646\u064a|\u0639\u0644\u0628|\u0637\u0627\u0633\u0629|\u0643\u0648\u0628\u0627\u064a|\u0625\u064a\u062f|\u0627\u064a\u062f|\u064a\u062f/;
function vesselWord(r) {
  const v = String((r && r.vessel) || '');
  if (!v) return '';
  for (let i = 0; i < VESSELS.length; i++) if (VESSELS[i][0].test(v)) return t(VESSELS[i][1]);
  return '';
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
  const vessel = vesselWord(r);
  CHIP_ORDER.forEach((k) => {
    if (!ports[k]) return;
    if (food.piece && k === 'piece') return;
    const named = vessel && !(k === 'half' && food.halfName) && (k === 'plate' || k === 'bowl' || k === 'half');
    chip(named ? (k === 'half' ? t('halfOf', { x: vessel }) : vessel) : portionLabel(food, k), ports[k]);
  });
  /* A photo dish carries no portions of its own: the model measured one total,
     and the only honest chips are that total and the halves of it. The word on
     the chip is the vessel the model actually named, never a plate it did not
     see; with no vessel the chips say the amount and claim nothing. */
  const estTotal = r.estimate && !r.fromChat ? Math.round(r.gramsCenter || 0) : 0;
  if (!Object.keys(ports).length && estTotal > 0) {
    const fem = !!vessel && VESSEL_FEMININE.test(vessel);
    const lab = vessel
      ? {
        full: t(fem ? 'aiChipFullF' : 'aiChipFull', { x: vessel }),
        half: t('aiChipHalf', { x: vessel }),
        quarter: t('aiChipQuarter', { x: vessel })
      }
      : { full: t('aiChipAll'), half: t('aiChipHalfAll'), quarter: t('aiChipQuarterAll') };
    const seen = {};
    [[lab.full, estTotal], [lab.half, Math.round(estTotal / 2)], [lab.quarter, Math.round(estTotal / 4)]].forEach((pair) => {
      const grams = pair[1];
      if (!(grams > 0) || seen[grams]) return;   // a small total can land two chips on one number
      seen[grams] = true;
      chip(pair[0], grams);
    });
  }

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
  else if (food.piece) eq = '= ' + pieceEq(food, r.grams / food.piece);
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

  renderAiEstimate(r, food);
  paintEstimateMark(r);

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

/* ------------------------------------------------------- backup / restore -- */

/* Everything he logs lives in this browser only, so these two rows in Settings
   are the only way to keep it when the browser clears its storage or the phone
   changes: a file he can save anywhere, plus the same copy as a plain code he
   can paste into a note. Restoring writes the whole state back and reloads, so
   the app comes up exactly as it was the moment he saved it. */

const BACKUP_TAG = 'kalvyn-backup';
const BACKUP_PREFIX = 'KALVYN1.';
const PREV_KEY = STORE_KEY + '.prev';
const BK_TEXTAREA = 'width:100%;font:12px/1.45 ui-monospace,Menlo,monospace;padding:10px;border-radius:12px;border:1px solid rgba(0,0,0,.14);background:rgba(0,0,0,.03);color:inherit;direction:ltr;text-align:left;word-break:break-all;box-sizing:border-box';

function b64enc(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64dec(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function backupPayload() {
  return { app: BACKUP_TAG, version: 1, savedAt: new Date().toISOString(), data: state };
}

function backupCode() {
  return BACKUP_PREFIX + b64enc(JSON.stringify(backupPayload()));
}

function mealsIn(days) {
  let n = 0;
  Object.keys(days || {}).forEach((k) => { if (Array.isArray(days[k])) n += days[k].length; });
  return n;
}

function daysIn(days) {
  return Object.keys(days || {}).filter((k) => Array.isArray(days[k]) && days[k].length).length;
}

function lastDayIn(days) {
  const keys = Object.keys(days || {}).filter((k) => Array.isArray(days[k]) && days[k].length).sort();
  return keys.length ? keys[keys.length - 1] : null;
}

function prettyDay(key) {
  if (!key) return '';
  const d = new Date(key + 'T12:00:00');
  return isFinite(d.getTime()) ? fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' }) : key;
}

/* Reads a copy from a file's text or from a pasted code. Never throws: it
   answers ok:false with the reason so the screen can say what is wrong. */
function readBackup(raw, fromCode) {
  let text = String(raw || '').trim();
  if (!text) return { ok: false, reason: fromCode ? 'code' : 'file' };
  if (text.indexOf(BACKUP_PREFIX) === 0) {
    try { text = b64dec(text.slice(BACKUP_PREFIX.length).replace(/\s+/g, '')); }
    catch (e) { return { ok: false, reason: 'code' }; }
  }
  let obj = null;
  try { obj = JSON.parse(text); } catch (e) { return { ok: false, reason: fromCode ? 'code' : 'file' }; }
  if (!obj || typeof obj !== 'object' || obj.app !== BACKUP_TAG || !obj.data || typeof obj.data !== 'object') {
    return { ok: false, reason: fromCode ? 'code' : 'file' };
  }
  const days = obj.data.days;
  if (!days || typeof days !== 'object' || Array.isArray(days)) return { ok: false, reason: 'empty' };
  if (!mealsIn(days)) return { ok: false, reason: 'empty' };
  return { ok: true, payload: obj };
}

function downloadBackup() {
  const text = JSON.stringify(backupPayload(), null, 1);
  const name = 'kalvyn-' + dayKey() + '.json';
  try {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast(t('backupSaved'));
  } catch (e) {
    toast(t('backupDownloadFail'));
  }
}

function openBackupSave() {
  const d = daysIn(state.days);
  const m = mealsIn(state.days);
  openSheet(
    '<h2>' + t('backupSaveTitle') + '</h2>' +
    '<p class="sub">' + t('backupSaveSub') + '</p>' +
    '<p class="sub"><b>' + t('backupSummary', { d: fmt(d), m: fmt(m) }) + '</b></p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" data-close>' + t('backupClose') + '</button>' +
      '<button class="btn-primary" id="bkDownload">' + t('backupDownload') + '</button>' +
    '</div>' +
    '<p class="sub" style="margin-top:18px">' + t('backupCodeHint') + '</p>' +
    '<textarea id="bkCodeOut" readonly rows="3" style="' + BK_TEXTAREA + '">' + esc(backupCode()) + '</textarea>' +
    '<button class="btn-ghost" id="bkCopy" style="margin-top:10px;width:100%">' + t('backupCopy') + '</button>'
  );
  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
  $('bkDownload').addEventListener('click', downloadBackup);
  $('bkCopy').addEventListener('click', () => {
    const ta = $('bkCodeOut');
    const done = () => toast(t('backupCopied'));
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done, () => { ta.select(); document.execCommand('copy'); done(); });
      } else {
        ta.select();
        document.execCommand('copy');
        done();
      }
    } catch (e) { ta.select(); }
  });
}

function reviewBackup() {
  const ta = $('bkCodeIn');
  const pasted = ta && ta.value.trim();
  const res = readBackup(pasted || ui.bkFileText, !!pasted);
  if (!res.ok) {
    toast(t(res.reason === 'code' ? 'backupBadCode' : res.reason === 'empty' ? 'backupEmpty' : 'backupBadFile'));
    return;
  }
  showRestoreConfirm(res.payload);
}

function showRestoreConfirm(payload) {
  const bDays = daysIn(payload.data.days);
  const bMeals = mealsIn(payload.data.days);
  const cDays = daysIn(state.days);
  const cMeals = mealsIn(state.days);
  const bLast = lastDayIn(payload.data.days);
  const cLast = lastDayIn(state.days);
  const older = !!(bLast && cLast && bLast < cLast);
  openSheet(
    '<h2>' + t('backupRestoreTitle') + '</h2>' +
    '<p class="sub"><b>' + t('backupSummary', { d: fmt(bDays), m: fmt(bMeals) }) + '</b></p>' +
    '<p class="sub">' + t('backupLastDay', { d: prettyDay(bLast) }) + '</p>' +
    (older ? '<p class="sub" style="color:var(--ember)">' + t('backupOlder', { d: fmt(cDays), m: fmt(cMeals), last: prettyDay(cLast) }) + '</p>' : '') +
    '<p class="sub">' + t('backupConfirmQ', { last: prettyDay(bLast) }) + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" data-close>' + t('cancel') + '</button>' +
      '<button class="btn-primary" id="bkDo" style="background:var(--ember)">' + t('backupRestoreBtn') + '</button>' +
    '</div>'
  );
  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
  $('bkDo').addEventListener('click', () => applyRestore(payload));
}

function applyRestore(payload) {
  try { localStorage.setItem(PREV_KEY, JSON.stringify(state)); } catch (e) { /* no room, carry on */ }
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(payload.data));
  } catch (e) {
    toast(t('storageFull'));
    return;
  }
  openSheet(
    '<h2>' + t('backupDoneTitle') + '</h2>' +
    '<p class="sub">' + t('backupDoneSub') + '</p>' +
    '<div class="sheet-actions"><button class="btn-primary" id="bkReload">' + t('backupDoneBtn') + '</button></div>'
  );
  $('bkReload').addEventListener('click', () => { location.reload(); });
}

function openBackupRestore() {
  ui.bkFileText = '';
  openSheet(
    '<h2>' + t('backupRestoreTitle') + '</h2>' +
    '<p class="sub">' + t('backupRestoreSub') + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="btn-ghost" data-close>' + t('cancel') + '</button>' +
      '<button class="btn-primary" id="bkPick">' + t('backupPickFile') + '</button>' +
    '</div>' +
    '<input type="file" id="bkFile" accept=".json,.txt,application/json,text/plain" style="display:none">' +
    '<p class="sub" style="margin-top:16px">' + t('backupPasteLabel') + '</p>' +
    '<textarea id="bkCodeIn" rows="3" placeholder="KALVYN1..." style="' + BK_TEXTAREA + '"></textarea>' +
    '<button class="btn-ghost" id="bkCheck" style="margin-top:10px;width:100%">' + t('backupCheck') + '</button>'
  );
  $('sheet').querySelector('[data-close]').addEventListener('click', closeSheet);
  $('bkPick').addEventListener('click', () => $('bkFile').click());
  $('bkFile').addEventListener('change', (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { ui.bkFileText = String(r.result || ''); reviewBackup(); };
    r.onerror = () => toast(t('backupBadFile'));
    r.readAsText(f);
  });
  $('bkCheck').addEventListener('click', reviewBackup);
}

/* The two rows live in Settings. index.html is not touched: the group is built
   here and put in front of the footnote, then its labels follow the language. */
function ensureBackupSection() {
  const view = $('view-settings');
  if (!view) return;
  if (!$('kvBackupList')) {
    const box = document.createElement('div');
    box.className = 'list';
    box.id = 'kvBackupList';
    box.innerHTML =
      '<button class="row" id="rowBackupSave"><i data-lucide="download"></i><span id="kvBackupSaveLabel"></span></button>' +
      '<button class="row" id="rowBackupRestore"><i data-lucide="upload"></i><span id="kvBackupRestoreLabel"></span></button>';
    const foot = view.querySelector('.footnote');
    view.insertBefore(box, foot || null);
    $('rowBackupSave').addEventListener('click', openBackupSave);
    $('rowBackupRestore').addEventListener('click', openBackupRestore);
    icons();
  }
  $('kvBackupSaveLabel').textContent = t('backupSave');
  $('kvBackupRestoreLabel').textContent = t('backupRestore');
}

function renderSettings() {
  ensureBackupSection();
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

/* ---- past days ----------------------------------------------------------
   The diary opens on today and can walk back through the days that still have
   meals. Everything is read from this phone: state.days holds one list per
   date and nothing here fetches or writes. The day being read lives in
   ui.diaryDay, and only the diary looks at it, so today's screen, the meal
   cards and the camera are exactly as they were.
   ---------------------------------------------------------------------- */
function viewedDay() { return ui.diaryDay || dayKey(); }

function dayFromKey(key) {
  const p = String(key).split('-').map(Number);
  return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
}

function shiftKey(key, n) {
  const d = dayFromKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

function dayLabel(key) {
  const today = dayKey();
  const long = fmtDate(dayFromKey(key), { weekday: 'long', month: 'short', day: 'numeric' });
  if (key === today) return t('dayTodayLabel') + ' · ' + long;
  if (key === shiftKey(today, -1)) return t('dayYesterday') + ' · ' + long;
  return long;
}

function dayBarStyle() {
  if ($('dayBarStyle')) return;
  const st = document.createElement('style');
  st.id = 'dayBarStyle';
  st.textContent =
    '.day-bar{display:flex;align-items:center;gap:7px;margin-top:3px;}' +
    '.day-arrow{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);' +
      'background:var(--surface);color:var(--text);display:flex;align-items:center;justify-content:center;padding:0;}' +
    '.day-arrow[disabled]{opacity:.3;}' +
    '.day-arrow svg{width:16px;height:16px;}' +
    // styles.css mirrors every chevron-left in RTL, which would turn the
    // forward arrow around; inside this bar it keeps its own direction.
    '#dayBar .lucide-chevron-left{transform:none;}' +
    '.day-date{margin:0;cursor:pointer;}' +
    '.day-today{flex:0 0 auto;margin-inline-start:6px;padding:5px 11px;border-radius:999px;' +
      'border:1px solid rgba(255,91,58,.32);background:rgba(255,91,58,.12);color:var(--ember);' +
      'font-size:11.5px;font-weight:800;font-family:inherit;}' +
    '.day-today[hidden]{display:none;}' +
    '.day-list{display:flex;flex-direction:column;max-height:50vh;overflow:auto;}' +
    '.day-row{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;' +
      'padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);' +
      'font-family:inherit;font-size:14px;font-weight:700;color:var(--text);text-align:start;}' +
    '.day-row + .day-row{margin-top:8px;}' +
    '.day-row.is-on{border-color:rgba(255,91,58,.5);background:rgba(255,91,58,.08);}' +
    '.day-row small{font-size:12px;font-weight:600;color:var(--muted);white-space:nowrap;}';
  document.head.appendChild(st);
}

/* The arrows and the date line are built here, once, around the date the page
   already prints. Nothing in index.html moves. */
function ensureDayBar() {
  if ($('dayBar')) return;
  const dateEl = $('diaryDate');
  if (!dateEl || !dateEl.parentNode) return;
  dayBarStyle();
  const bar = document.createElement('div');
  bar.id = 'dayBar';
  bar.className = 'day-bar';
  const arrow = (id, icon, label) => {
    const b = document.createElement('button');
    b.id = id;
    b.type = 'button';
    b.className = 'day-arrow';
    b.setAttribute('aria-label', label);
    b.innerHTML = '<i data-lucide="' + icon + '"></i>';
    return b;
  };
  const prev = arrow('dayPrev', 'chevron-right', t('dayPrevAria'));
  const next = arrow('dayNext', 'chevron-left', t('dayNextAria'));
  const today = document.createElement('button');
  today.id = 'dayToday';
  today.type = 'button';
  today.className = 'day-today';
  today.textContent = t('dayBackToday');

  dateEl.parentNode.insertBefore(bar, dateEl);
  bar.appendChild(prev);
  bar.appendChild(dateEl);
  bar.appendChild(next);
  bar.appendChild(today);
  dateEl.classList.add('day-date');
  dateEl.setAttribute('role', 'button');
  dateEl.setAttribute('tabindex', '0');
  dateEl.addEventListener('click', openDaySheet);
  dateEl.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openDaySheet(); }
  });
  prev.addEventListener('click', () => setDiaryDay(shiftKey(viewedDay(), -1)));
  next.addEventListener('click', () => setDiaryDay(shiftKey(viewedDay(), 1)));
  today.addEventListener('click', () => setDiaryDay(dayKey()));
  icons();
}

function setDiaryDay(key) {
  if (!key || key > dayKey()) return;    // no days that have not happened
  ui.diaryDay = key;
  renderDiary();
}

/* Every day this phone has meals for, newest first, with that day's calories
   beside it so he can see which day he wants before opening it. */
function openDaySheet() {
  dayBarStyle();
  const today = dayKey();
  const keys = Object.keys(state.days)
    .filter((k) => k <= today && (state.days[k] || []).length)
    .sort()
    .reverse();
  if (keys.indexOf(today) < 0) keys.unshift(today);
  const on = viewedDay();
  openSheet(
    '<h2>' + t('daySheetTitle') + '</h2>' +
    '<div class="day-list">' + keys.map((k) => {
      const tot = totalsFor(k);
      return '<button class="day-row' + (k === on ? ' is-on' : '') + '" data-day="' + k + '">' +
        '<span>' + esc(dayLabel(k)) + '</span>' +
        '<small>' + fmt(tot.kcal) + ' ' + t('dayKcalUnit') + '</small>' +
      '</button>';
    }).join('') + '</div>'
  );
  els('#sheet [data-day]').forEach((b) => {
    b.addEventListener('click', () => { closeSheet(); setDiaryDay(b.dataset.day); });
  });
}

function renderDiary() {
  ensureDayBar();
  const key = viewedDay();
  const today = dayKey();
  const tot = totalsFor(key);
  $('diaryDate').textContent = dayLabel(key);
  const label = document.querySelector('#view-diary .diary-total-label');
  if (label) label.textContent = t(key === today ? 'totalToday' : 'totalThatDay');
  $('diaryTotal').textContent = fmt(tot.kcal);
  $('diaryMacros').innerHTML = MACROS.map((m) =>
    '<div class="diary-macro"><b class="' + m.cls + '">' + fmt(Math.round(tot[m.key])) + '</b><small>' + t(m.label) + '</small></div>'
  ).join('');

  if ($('dayNext')) $('dayNext').disabled = key >= today;
  if ($('dayToday')) $('dayToday').hidden = key === today;

  const entries = dayEntries(key);
  const list = $('diaryList');
  if (!entries.length) {
    // "tap + and shoot your first plate" belongs to today, not to a day he is
    // only looking back at.
    list.innerHTML = key === today
      ? '<div class="empty-card"><p>' + t('diaryEmpty') + '</p><small>' + t('noMealsSub') + '</small></div>'
      : '<div class="empty-card"><p>' + t('diaryEmptyPast') + '</p></div>';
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

/* Before the camera: the five things that make the estimate better. The camera
   opens first and the card rides on top of it, so nothing about the path gets
   slower. It appears on the way in from the photo button, can be stopped for
   good, and the camera's own hint line brings it back without changing that. */
const CAM_TIPS = ['camTip1', 'camTip2', 'camTip3', 'camTip4', 'camTip5'];

function camTipsStyle() {
  if ($('camTipsStyle')) return;
  const st = document.createElement('style');
  st.id = 'camTipsStyle';
  st.textContent =
    '.cam-tips{margin:14px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:11px;}' +
    '.cam-tips li{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.45;color:var(--text);}' +
    '.cam-tips b{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:rgba(255,91,58,0.13);border:1px solid rgba(255,91,58,0.32);color:var(--ember);font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:center;line-height:1;margin-top:1px;}' +
    '.cam-tips-note{margin:16px 0 0;padding:10px 12px;border-radius:14px;background:var(--tint);color:var(--muted);font-size:12.5px;line-height:1.5;text-align:center;}' +
    '.cam-tips-actions{display:flex;flex-direction:column;gap:10px;margin-top:14px;}' +
    '.cam-tips-actions .btn-primary{flex:0 0 auto;width:100%;height:50px;}' +
    '#camHint.is-link{cursor:pointer;}';
  document.head.appendChild(st);
}

function showCamTips(force) {
  if (!force && state.settings.camTipsSeen) return;
  camTipsStyle();
  openSheet(
    '<h2>' + t('camTipsTitle') + '</h2>' +
    '<ul class="cam-tips">' + CAM_TIPS.map((k, i) =>
      '<li><b>' + (i + 1) + '</b><span>' + esc(t(k)) + '</span></li>').join('') + '</ul>' +
    '<p class="cam-tips-note">' + esc(t('camTipsNote')) + '</p>' +
    '<div class="cam-tips-actions">' +
      '<button class="btn-primary" id="camTipsGo">' + t('camTipsGo') + '</button>' +
    '</div>'
  );
  // A one-time card: it counts as shown the moment it appears, and the hint
  // line under the viewfinder is the way back to it afterwards.
  if (!force) { state.settings.camTipsSeen = true; save(); }
  $('camTipsGo').addEventListener('click', closeSheet);
}

/* Tapping + asks which way he wants to add a meal instead of opening the camera
   by itself: photograph it, or find it in the list. Two cards, the camera dark
   on top, because the two paths are two different places and not two settings. */
function openAddSheet() {
  const count = fmt((window.FOODS || []).length + (state.custom || []).length + (state.ai || []).filter((f) => !f.mixed && Object.keys(f.portions || {}).length).length);
  const sheet = openSheet(
    '<h2>' + t('addMealTitle') + '</h2>' +
    '<p class="sub">' + t('addMealSub') + '</p>' +
    '<button class="entry-card is-primary" data-entry="photo">' +
      '<span class="entry-ico"><i data-lucide="camera"></i></span>' +
      '<span class="entry-text"><strong>' + t('entryPhoto') + '</strong>' +
      '<small>' + t('entryPhotoSub') + '</small></span>' +
      '<span class="entry-go"><i data-lucide="chevron-left"></i></span>' +
    '</button>' +
    '<button class="entry-card" data-entry="chat">' +
      '<span class="entry-ico"><i data-lucide="message-circle"></i></span>' +
      '<span class="entry-text"><span class="chat-entry-title"><strong>' + t('entryChat') + '</strong>' +
      aiChipHtml() + '</span>' +
      '<small>' + t('entryChatSub') + '</small></span>' +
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
      // one frame later, so the camera is already the screen behind it. The card
      // opens itself once; after that this returns straight away.
      requestAnimationFrame(() => showCamTips());
    } else if (card.dataset.entry === 'chat') {
      openChat();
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
      if (f.ai && (f.mixed || !Object.keys(f.portions || {}).length)) return false;   // a one-off plate of several foods stays out; a single dish the model named is a dish of his now
      if (!query) return true;
      const hay = normText(f.ar + ' ' + f.en + ' ' + f.id + ' ' + dishAlias(f));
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
    r.unlisted = false;       // the list stands behind these numbers now
    r.mixed = false;
    r.modelPer100 = null;     // the model's numbers were for the dish it named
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

/* A name he typed is a correction, and a correction has to move the numbers.
   A dish the list knows brings its own per-100 g values, its own portion chips
   and its own name; a name the list does not know stops wearing the old dish's
   numbers and says on screen that they are the photo's estimate. */
function renameResult(value) {
  const r = ui.result;
  if (!r || !value) return;
  const cur = getFood(r.foodId);
  const food = matchFood(value);
  r.customName = value;
  r.name = value;
  if (food && (!cur || food.id !== cur.id)) {
    r.foodId = food.id;
    r.estimate = false;
    r.estGrams = false;
    r.unlisted = false;
    r.mixed = false;
    r.confidence = null;        // his correction, not the model's percentage
    r.alternatives = [];
    r.assumption = '';
    r.gramsLow = null;
    r.gramsHigh = null;
    r.warnReason = '';
    if (!r.grams || r.grams <= 0) r.grams = defPortion(food);
  } else if (!food && !r.mixed && r.modelPer100) {
    // Nothing in the list by that name: the model's numbers for the food it
    // saw, under his name, and the screen says they are the model's.
    const f = makeAiFood({ dish: value, per100: r.modelPer100, portionGrams: r.grams || 250 });
    r.foodId = f.id;
    r.estimate = true;
    r.unlisted = true;
    r.assumption = '';
    if (typeof r.confidence === 'number') r.confidence = Math.min(r.confidence, 0.4);
  }
  renderResult();
}

function deleteFood(id) {
  let at = (state.custom || []).findIndex((f) => f.id === id);
  if (at >= 0) state.custom.splice(at, 1);
  else {
    at = (state.ai || []).findIndex((f) => f.id === id);
    if (at < 0) return;
    state.ai.splice(at, 1);
  }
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
      (r.unlisted ? t('aiNotListed') : r.estimate ? t('aiEstimateNote') : (hasOil(food) ? t('oilNote', { kcal: Math.round(OIL_KCAL_PER_G * food.oil), u: unitWord(food) }) + ' ' : '') + t('sourceNote')) +
    '</p>' +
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
  /* A card can belong to a day that is not today, so the entry is looked for
     on the day being read first and then in every other day. */
  let key = ui.view === 'diary' ? viewedDay() : dayKey();
  let list = state.days[key] || [];
  let at = list.findIndex((e) => e.id === id);
  if (at < 0) {
    for (const k in state.days) {
      const i = (state.days[k] || []).findIndex((e) => e.id === id);
      if (i >= 0) { key = k; list = state.days[k]; at = i; break; }
    }
  }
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
  let e = (state.days[viewedDay()] || []).find((x) => x.id === id);
  if (!e) e = (state.days[dayKey()] || []).find((x) => x.id === id);
  if (!e) {
    for (const k in state.days) {
      e = (state.days[k] || []).find((x) => x.id === id);
      if (e) break;
    }
  }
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

function bindEvents() {
  // Photo recognition is served by the app's own endpoint now, so there is no
  // key for him to paste. The row is still marked up in index.html; it is taken
  // out of the screen here so no dead button is left behind.
  const aiRow = $('rowAi');
  if (aiRow && aiRow.parentNode) aiRow.parentNode.removeChild(aiRow);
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
  // The hint under the viewfinder is the way back to the tips once they are off.
  if ($('camHint')) { $('camHint').classList.add('is-link'); $('camHint').addEventListener('click', () => showCamTips(true)); }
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
    r.typedGrams = true;                 // his number now, not the app's guess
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
    ui.result.typedGrams = false;        // a fraction of the estimate, not a typed weight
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
    input.hidden = true;
    $('dishName').hidden = false;
    $('btnEditName').hidden = false;
    // A new name is a correction, so everything behind it moves with it.
    if (value) renameResult(value);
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
      state = { settings: Object.assign({}, DEFAULT_SETTINGS), days: {}, custom: [], ai: [] };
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
    if (window.KVACCT && KVACCT.gateHash()) return;
    const v = (location.hash || '').replace('#', '');
    showView(VIEWS.includes(v) ? v : 'home');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPreview();
    else if (ui.view === 'camera' && ui.camTab === 'food') startPreview();
  });
}

function onFilePicked(ev) {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  if (ui.camTab === 'label') handleLabelPhoto(file); else handlePhoto(file);
}

/* The flash is the least reliable thing in the app, and the old check was the
   reason it looked broken: a camera that cannot do torch reports its capability
   as [false], which is a truthy value, so the button asked for the light,
   applyConstraints accepted it, nothing happened, and no message was shown.
   On top of that, a camera can leave torch out of its capabilities entirely and
   still switch the light on. So the capability is a hint and the answer is what
   the track reports after the call. */
function torchStyle() {
  if ($('torchStyle')) return;
  const st = document.createElement('style');
  st.id = 'torchStyle';
  st.textContent = '#camFlash.is-on{background:var(--ember);border-color:var(--ember);color:#fff;}' +
    '#camFlash.is-on svg{color:#fff;stroke:#fff;}';
  document.head.appendChild(st);
}

/* What the track says about its own light, read fresh every time. */
function torchState(track) {
  let caps = {};
  let set = {};
  try { caps = track && track.getCapabilities ? track.getCapabilities() : {}; } catch (e) { caps = {}; }
  try { set = track && track.getSettings ? track.getSettings() : {}; } catch (e) { set = {}; }
  const advertised = !!caps && (caps.torch === true || (Array.isArray(caps.torch) && caps.torch.indexOf(true) >= 0));
  return { advertised: advertised, on: !!(set && set.torch === true), known: !!(set && typeof set.torch === 'boolean') };
}

/* Ask for the light, then believe only what the track reports back. When the
   settings say nothing at all, the call counts as done only if the camera said
   it had a torch to begin with. */
async function setTorch(track, want) {
  let threw = false;
  try {
    await track.applyConstraints({ advanced: [{ torch: want }] });
  } catch (e) {
    threw = true;
  }
  const st = torchState(track);
  return st.known ? st.on === want : (!threw && st.advertised);
}

/* The button only looks on when the light is actually on. */
function paintTorch() {
  torchStyle();
  const b = $('camFlash');
  if (!b) return;
  b.classList.toggle('is-on', !!ui.torch);
  b.setAttribute('aria-pressed', ui.torch ? 'true' : 'false');
}

/* Not a dead end: he is told to shoot with the phone's own camera and upload. */
function flashHelp() {
  toast(t('noFlash'), 7000);
}

async function toggleTorch() {
  const track = ui.stream && ui.stream.getVideoTracks()[0];
  if (!track || track.readyState !== 'live') { flashHelp(); return; }
  const want = !torchState(track).on;
  const ok = await setTorch(track, want);
  if (want) {
    ui.torch = ok;
    if (!ok) flashHelp();
  } else {
    ui.torch = !ok;        // a light that would not go off stays on, and says so
  }
  paintTorch();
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
    if (window.KVACCT && KVACCT.afterPlan()) return;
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

/* ------------------------------------------------------------------ chat -- */

/* «احكيلي»: the numbers the camera gets, from a sentence instead of a photo.
   The screen is built here because app.js is the only file he pastes. Nothing
   in this block runs until he opens the chat, except ensureChatView(), which
   only appends an empty section and one style tag. */

const CHAT_CSS = [
  'body[data-view="chat"] .tabbar{display:none;}',
  '#view-chat{padding:0;}',
  '.chat-top{display:flex;align-items:center;gap:11px;padding:calc(16px + var(--safe-top)) var(--pad) 0;}',
  '.chat-back{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--surface);display:grid;place-items:center;color:var(--text);flex:0 0 auto;padding:0;cursor:pointer;}',
  '.chat-back svg{width:18px;height:18px;}',
  '.chat-head{min-width:0;}',
  '.chat-title{display:flex;align-items:center;gap:7px;}',
  '.chat-title h1{margin:0;font-size:25px;font-weight:700;letter-spacing:-0.02em;line-height:1.15;}',
  '.chat-head p{margin:4px 0 0;font-size:12.5px;font-weight:600;color:var(--muted);}',
  '.ai-chip{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 7px;border-radius:999px;background:rgba(255,91,58,0.12);border:1px solid rgba(255,91,58,0.34);color:var(--ember);font-size:10px;font-weight:800;letter-spacing:0.04em;flex:0 0 auto;}',
  '.ai-chip svg{width:11px;height:11px;}',
  '.chat-entry-title{display:flex;align-items:center;gap:7px;}',
  '.chat-thread{flex:1;overflow-y:auto;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;padding:16px var(--pad) 132px;}',
  '.chat-me{align-self:flex-start;max-width:84%;background:var(--ember);color:#fff;padding:12px 15px;border-radius:20px 20px 20px 6px;font-size:14.5px;line-height:1.55;font-weight:600;overflow-wrap:break-word;}',
  '.chat-ai{align-self:stretch;background:var(--surface);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);padding:12px 12px 10px;}',
  '.chat-ai-head{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted);margin:2px 4px 6px;}',
  '.chat-ai-head svg{width:14px;height:14px;color:var(--ember);}',
  '.chat-item{display:flex;align-items:center;gap:11px;padding:10px 2px;border-top:1px solid var(--line);}',
  '.chat-ai .chat-item:first-of-type{border-top:0;}',
  '.chat-res-items .chat-item:first-of-type{border-top:0;}',
  '.chat-item img{width:46px;height:46px;border-radius:13px;object-fit:cover;background:var(--tint);flex:0 0 auto;}',
  '.chat-item-main{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0;}',
  '.chat-item-main b{font-size:14.5px;font-weight:700;}',
  '.chat-item-sub{display:flex;align-items:center;gap:6px;}',
  '.chat-item-sub span{font-size:12px;font-weight:600;color:var(--muted);}',
  '.chat-item-sub b{font-size:14.5px;font-weight:700;}',
  '.chat-tag{font-size:10px;font-weight:800;color:var(--sun-ink);background:var(--sun-bg);padding:2px 7px;border-radius:999px;flex:0 0 auto;}',
  '.chat-item-kcal{font-size:15px;font-weight:800;white-space:nowrap;min-width:64px;text-align:end;}',
  '.chat-item-kcal small{font-size:10.5px;font-weight:700;color:var(--muted);margin-inline-start:2px;}',
  '.chat-edit{width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:var(--surface-2);display:grid;place-items:center;color:var(--muted);padding:0;flex:0 0 auto;cursor:pointer;}',
  '.chat-edit svg{width:14px;height:14px;}',
  '.chat-edit.is-on{border-color:rgba(255,91,58,0.45);color:var(--ember);background:rgba(255,91,58,0.10);}',
  '.chat-chips{display:flex;flex-wrap:wrap;gap:7px;padding:2px 4px 10px;}',
  '.chat-chips[hidden]{display:none;}',
  '.chat-chip{font:inherit;font-size:12.5px;font-weight:700;padding:8px 13px;border-radius:999px;border:1px solid var(--line-2);background:var(--surface-2);color:var(--text);cursor:pointer;}',
  '.chat-chip.is-on{background:rgba(255,91,58,0.12);border-color:rgba(255,91,58,0.45);color:var(--ember);}',
  '.chat-total{display:flex;align-items:baseline;gap:6px;justify-content:flex-end;margin-top:8px;padding-top:11px;border-top:1px solid var(--line-2);}',
  '.chat-total span{font-size:12.5px;font-weight:700;color:var(--muted);}',
  '.chat-total b{font-size:23px;font-weight:800;letter-spacing:-0.02em;}',
  '.chat-total small{font-size:11px;font-weight:700;color:var(--muted);}',
  '.chat-go{width:100%;margin-top:11px;height:46px;border-radius:14px;border:0;background:var(--ember);color:#fff;font:inherit;font-size:14.5px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;}',
  '.chat-go svg{width:18px;height:18px;}',
  '.chat-typing{align-self:flex-end;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:20px 20px 6px 20px;padding:15px 16px;display:flex;align-items:center;gap:5px;}',
  '.chat-typing i{width:7px;height:7px;border-radius:50%;background:var(--muted);display:block;animation:chatDot 1.2s infinite ease-in-out;}',
  '.chat-typing i:nth-child(2){animation-delay:-0.18s;}',
  '.chat-typing i:nth-child(3){animation-delay:-0.36s;}',
  '@keyframes chatDot{0%,80%,100%{transform:translateY(0);opacity:0.32;}40%{transform:translateY(-4px);opacity:1;}}',
  '@media (prefers-reduced-motion: reduce){.chat-typing i{animation:none;opacity:0.6;}}',
  '.chat-err{align-self:flex-end;max-width:88%;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:20px 20px 6px 20px;padding:12px 14px;display:flex;flex-direction:column;gap:9px;align-items:flex-start;}',
  '.chat-err span{font-size:13px;line-height:1.55;font-weight:600;color:var(--text);}',
  '.chat-err button{font:inherit;font-size:12.5px;font-weight:800;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,91,58,0.45);background:rgba(255,91,58,0.10);color:var(--ember);cursor:pointer;}',
  '.chat-err-code{font-size:11px;font-weight:700;color:var(--muted-2);letter-spacing:0.02em;}',
  '.chat-say{align-self:flex-end;max-width:88%;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:20px 20px 6px 20px;padding:12px 15px;}',
  '.chat-say-text{font-size:14px;line-height:1.62;font-weight:600;color:var(--text);} ',
  '.chat-composer{position:fixed;left:0;right:0;bottom:0;padding:10px var(--pad) calc(14px + var(--safe-bottom));background:linear-gradient(to top, var(--ground) 64%, rgba(0,0,0,0));}',
  '.chat-field{display:flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:6px 6px 6px 18px;box-shadow:var(--shadow-lg);}',
  '.chat-field input{border:0;background:transparent;flex:1;font:inherit;font-size:14px;color:var(--text);outline:none;min-width:0;}',
  '.chat-field input::placeholder{color:var(--muted-2);}',
  '.chat-send{width:46px;height:46px;border-radius:50%;background:var(--ember);color:#fff;border:0;display:grid;place-items:center;flex:0 0 auto;cursor:pointer;transition:opacity 0.15s;}',
  '.chat-send svg{width:20px;height:20px;}',
  '.chat-send[disabled]{opacity:0.45;}',
  '#view-result.is-text .result-hero{display:none;}',
  '#view-result.is-text .result-body{padding-top:0;}',
  '.chat-res-top{display:flex;align-items:center;gap:9px;padding:calc(14px + var(--safe-top)) var(--pad) 6px;}',
  '.chat-res-back{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--surface);display:grid;place-items:center;color:var(--text);flex:0 0 auto;padding:0;cursor:pointer;}',
  '.chat-res-back svg{width:18px;height:18px;}',
  '.chat-res-pill{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;background:rgba(255,91,58,0.12);border:1px solid rgba(255,91,58,0.35);color:var(--ember);font-size:11.5px;font-weight:800;}',
  '.chat-res-pill svg{width:14px;height:14px;}',
  '.chat-res-change{margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px;border-radius:999px;background:var(--surface);border:1px solid var(--line);color:var(--text);font:inherit;font-size:12px;font-weight:700;cursor:pointer;}',
  '.chat-res-change svg{width:14px;height:14px;}',
  '.chat-res-items{margin:12px 0 0;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:6px 12px;}',
  '.chat-res-items-head{font-size:11.5px;font-weight:800;color:var(--muted);padding:9px 2px 3px;}',
  /* The dotted underline is the "tap me to fix the name" mark. On a name that
     wraps it is drawn across the second line and cuts the letters instead of
     sitting under them, so a wrapped name loses it and keeps the تعديل الاسم
     button beside it as the way in. */
  '.dish-name.is-wrapped{text-decoration:none;}'
];

let chatBooted = false;
let chatThread = [];        // his words, the dots, the answer or the error
let chatBusy = false;
let chatOpen = -1;          // which item's chips are open on the last answer

/* The AI marker that says this is a conversation, not a form. */
function aiChipHtml() {
  return '<span class="ai-chip"><i data-lucide="sparkles"></i><span>AI</span></span>';
}

function ensureChatView() {
  if (chatBooted) return;
  chatBooted = true;

  const style = document.createElement('style');
  style.id = 'chatStyle';
  style.textContent = CHAT_CSS.join('\n');
  document.head.appendChild(style);

  const sec = document.createElement('section');
  sec.className = 'view view--chat';
  sec.id = 'view-chat';
  sec.innerHTML =
    '<header class="chat-top">' +
      '<button class="chat-back" id="chatBack" aria-label="' + esc(t('chatBack')) + '"><i data-lucide="chevron-left"></i></button>' +
      '<div class="chat-head">' +
        '<div class="chat-title"><h1>' + esc(t('chatTitle')) + '</h1>' + aiChipHtml() + '</div>' +
        '<p>' + esc(t('chatSub')) + '</p>' +
      '</div>' +
    '</header>' +
    '<div class="chat-thread" id="chatThread"></div>' +
    '<div class="chat-composer"><div class="chat-field">' +
      '<input id="chatInput" type="text" autocomplete="off" enterkeyhint="send" placeholder="' + esc(t('chatPh')) + '">' +
      '<button class="chat-send" id="chatSend" aria-label="' + esc(t('chatSendAria')) + '"><i data-lucide="send"></i></button>' +
    '</div></div>';
  const host = $('view-camera') ? $('view-camera').parentNode : document.body;
  host.appendChild(sec);

  $('chatBack').addEventListener('click', () => navigate('home'));
  $('chatSend').addEventListener('click', () => sendChat());
  $('chatInput').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); sendChat(); }
  });
  $('chatThread').addEventListener('click', onChatClick);

  // The result screen's own header, for a meal that came from words.
  document.addEventListener('click', (ev) => {
    const node = ev.target && ev.target.closest ? ev.target.closest('#chatResBack, #chatResChange') : null;
    if (!node) return;
    if (node.id === 'chatResBack') navigate('chat');
    else openDishPicker({ forChange: true });
  });

  renderChat();
  icons();
}

function openChat() {
  ensureChatView();
  navigate('chat');
  setTimeout(() => {
    const input = $('chatInput');
    if (input && !chatBusy) { try { input.focus(); } catch (e) { /* no keyboard */ } }
  }, 240);
}

/* The HTTP status, small and muted beside the sentence: it is the difference
   between "the model refused the request" and "the key is wrong". */
function chatStatusHtml(m) {
  if (!m || !m.status) return '';
  return ' <small class="chat-err-code">(' + esc(String(m.status)) + ')</small>';
}

/* The meal card he can still open: the newest one, wherever his later words
   left it. A correction adds no second card, so this is the one to read. */
function lastMealIndex() {
  for (let i = chatThread.length - 1; i >= 0; i--) if (chatThread[i].role === 'ai') return i;
  return -1;
}

/* His words, the dots, the answer. Everything he and the app said, in order. */
function renderChat() {
  const th = $('chatThread');
  if (!th) return;
  const cardAt = lastMealIndex();
  th.innerHTML = chatThread.map((m, i) => {
    if (m.role === 'me') return '<div class="chat-me">' + esc(m.text) + '</div>';
    if (m.role === 'say') return '<div class="chat-say"><div class="chat-say-text">' + esc(m.text) + '</div></div>';
    if (m.role === 'typing') return '<div class="chat-typing" id="chatTyping"><i></i><i></i><i></i></div>';
    if (m.role === 'err') {
      // Nothing to retry when the words themselves were the problem: the same
      // sentence would come back with the same answer. He types a new one.
      // Only when the words themselves were the problem: nothing to retry, so no
      // chip. A refused request carries a status and keeps its retry chip.
      if (m.code === 'bad' && !m.status) return '<div class="chat-err"><span>' + esc(m.text) + chatStatusHtml(m) + '</span></div>';
      return '<div class="chat-err"><span>' + esc(m.text) + chatStatusHtml(m) + '</span>' +
        '<button data-chat="retry" data-i="' + i + '" data-text="' + esc(m.retry || '') + '">' +
        esc(t('chatRetry')) + '</button></div>';
    }
    return chatReplyHtml(m.res, i === cardAt);
  }).join('');
  setChatBusy(chatBusy);
  icons();
  th.scrollTop = th.scrollHeight;
}

function setChatBusy(on) {
  const b = $('chatSend');
  if (b) b.disabled = !!on;
}

/* The answer as rows, never as a wall of text: one row per part, its own photo,
   the amount he said, and its own calories. */
function chatReplyHtml(res, isLast) {
  const parts = res.parts || [];
  const tot = chatTotals(res);
  const rows = parts.map((p, i) => {
    const sub = amountText(p);
    const img = chatPartImg(p);
    const open = isLast && chatOpen === i;
    const tag = p.foodId ? '' : '<span class="chat-tag">' + esc(t('chatEst')) + '</span>';
    return '<div class="chat-item">' + img +
        '<div class="chat-item-main"><div class="chat-item-sub"><b>' + esc(p.dish) + '</b>' + tag + '</div>' +
        '<div class="chat-item-sub"><span>' + esc(sub) + '</span></div></div>' +
        '<b class="chat-item-kcal">' + fmt(p.kcal) + '<small>' + t('kcalUnit') + '</small></b>' +
        '<button class="chat-edit' + (open ? ' is-on' : '') + '" data-chat="edit" data-i="' + i + '" aria-label="' + esc(t('chatEdit')) + '"><i data-lucide="pencil"></i></button>' +
      '</div>' +
      '<div class="chat-chips" data-chips="' + i + '"' + (open ? '' : ' hidden') + '>' + chatChipHtml(p, i) + '</div>';
  }).join('');
  return '<div class="chat-ai">' +
      '<div class="chat-ai-head"><i data-lucide="sparkles"></i><span>' + esc(t('chatUnderstood')) + '</span></div>' +
      rows +
      '<div class="chat-total"><span>' + esc(t('chatTotal')) + '</span><b>' + fmt(Math.round(tot.kcal)) + '</b><small>' + t('kcalUnit') + '</small></div>' +
      (isLast ? '<button class="chat-go" data-chat="open"><span>' + esc(t('chatSee')) + '</span><i data-lucide="chevron-left"></i></button>' : '') +
    '</div>';
}

/* His words for the amount, then the amount itself in the unit that fits it:
   millilitres for a drink, grams for food. The same line in the chat card and
   on the result screen, so the two can never disagree. */
function amountText(p) {
  const unit = t(p && p.unit === 'ml' ? 'mlShort' : 'gramsShort');
  return [p.said, fmt(p.grams) + ' ' + unit].filter(Boolean).join(' \u00b7 ');
}

/* How he can fix an amount without retyping the sentence: the dish's own counts
   when the list knows it, halves and doubles when it does not. */
function chatChipHtml(p, i) {
  const out = [];
  const push = (label, g) => {
    const on = Math.abs(p.grams - g) < 0.5;
    out.push('<button class="chat-chip' + (on ? ' is-on' : '') + '" data-chat="pick" data-i="' + i +
      '" data-grams="' + Math.round(g) + '">' + esc(label) + '</button>');
  };
  const food = p.foodId ? getFood(p.foodId) : null;
  if (food && food.piece) {
    const counts = (food.counts && food.counts.length) ? food.counts : [1, 2, 3];
    counts.forEach((n) => push(countText(food, 'piece', n), n * food.piece));
  } else {
    push(t('chatHalf'), p.grams / 2);
    push(t('chatSame'), p.grams);
    push(t('chatDouble'), p.grams * 2);
  }
  return out.join('');
}

function chatTotals(res) {
  const tot = { grams: 0, kcal: 0, p: 0, c: 0, f: 0 };
  (res.parts || []).forEach((p) => {
    const k = p.grams / 100;
    tot.grams += p.grams;
    tot.kcal += p.per100.kcal * k;
    tot.p += p.per100.p * k;
    tot.c += p.per100.c * k;
    tot.f += p.per100.f * k;
  });
  return tot;
}

function onChatClick(ev) {
  const btn = ev.target && ev.target.closest ? ev.target.closest('[data-chat]') : null;
  if (!btn) return;
  const act = btn.dataset.chat;
  const last = chatThread[lastMealIndex()] || null;

  if (act === 'edit') {
    const i = Number(btn.dataset.i);
    chatOpen = chatOpen === i ? -1 : i;
    renderChat();
    return;
  }
  if (act === 'pick') {
    const i = Number(btn.dataset.i);
    const g = Number(btn.dataset.grams);
    const p = last && last.res && last.res.parts[i];
    if (!p || !(g > 0)) return;
    p.grams = g;
    p.kcal = Math.round((p.per100.kcal * g) / 100);
    // His words described the old amount. Once he picks another one, the row
    // shows the words of the chip he picked: never "two eggs" beside 55 g.
    p.said = (btn.textContent || '').trim();
    chatOpen = i;
    renderChat();
    return;
  }
  if (act === 'open') { openChatResult(); return; }
  if (act === 'retry') {
    const text = btn.dataset.text || '';
    if (!text || chatBusy) return;
    // remove the error this button belongs to, wherever it sits in the thread
    const at = Number(btn.dataset.i);
    if (chatThread[at] && chatThread[at].role === 'err') chatThread.splice(at, 1);
    renderChat();
    sendChat(text, true);
  }
}

/* One sentence in, the same answer the camera would have given. The dots go up
   with his message and come down the moment there is an answer or a failure:
   they never outlive the wait they stand for. */
async function sendChat(forced, again) {
  if (chatBusy) return;
  const input = $('chatInput');
  const text = String(typeof forced === 'string' ? forced : (input ? input.value : '')).replace(/\s+/g, ' ').trim();
  if (!text) return;
  if (input && typeof forced !== 'string') input.value = '';
  if (!again) chatThread.push({ role: 'me', text: text });
  chatBusy = true;
  chatOpen = -1;
  chatThread.push({ role: 'typing' });
  renderChat();

  let out = null;
  let err = null;
  try {
    if (typeof PLATE_AI === 'undefined' || !PLATE_AI.ready()) throw { code: 'key' };
    // The card he is looking at goes with the question, so a correction comes
    // back as the whole meal and not as a second one.
    const cardAt = lastMealIndex();
    const prev = cardAt >= 0 ? (chatThread[cardAt].res.parts || []).map((p) => ({
      dish: p.dish, grams: Math.round(p.grams), unit: p.unit || 'g',
      kcal: Math.round(p.kcal), said: p.said || ''
    })) : null;
    out = await PLATE_AI.recognizeText(text, prev);
    if (!out) throw { code: 'bad' };
  } catch (e) { err = e || { code: 'bad' }; }

  chatThread.pop();
  if (out && out.kind === 'talk') {
    chatThread.push({ role: 'say', text: out.text });
  } else if (out && out.kind === 'fix') {
    // He is changing the meal he already has: the same card, the same total,
    // updated where it stands. No second card in the thread.
    const at = lastMealIndex();
    if (at >= 0) chatThread[at].res = out; else chatThread.push({ role: 'ai', res: out });
  } else if (out) {
    chatThread.push({ role: 'ai', res: out });
  } else {
    const code = (err && err.code) || 'bad';
    chatThread.push({ role: 'err', code: code, text: chatErrorText(code), retry: text, status: (err && err.status) || 0 });
  }
  chatBusy = false;
  renderChat();
}

function chatErrorText(code) {
  if (code === 'key') return t('chatErrKey');
  if (code === 'network' || code === 'timeout') return t('chatErrNet');
  if (code === 'busy') return t('chatErrBusy');
  if (code === 'quota') return t('chatErrQuota');
  if (code === 'server' || code === 'model' || code === 'empty') return t('chatErrServer');
  return t('chatErrBad');
}

/* The reply becomes the same meal the camera makes: one entry, the parts summed,
   the macros checked against the calories, and the result screen to review it. */
function openChatResult() {
  const idx = lastMealIndex();
  const last = idx >= 0 ? chatThread[idx] : null;
  if (!last || !last.res) return;
  const res = last.res;
  const tot = chatTotals(res);
  if (!(tot.grams > 0)) return;
  const per = (v) => Math.round((v / tot.grams) * 100 * 10) / 10;
  const at = PLATE_AI.atwater(tot.kcal, tot.p, tot.c, tot.f);
  const parts = (res.parts || []).map((p) => ({
    dish: p.dish, grams: Math.round(p.grams), kcal: Math.round(p.kcal),
    said: p.said || '', unit: p.unit || 'g', thumb: p.thumb || ''
  }));
  const out = Object.assign({}, res, {
    mixed: parts.length >= 2,
    per100: { kcal: Math.round((at.kcal / tot.grams) * 100 * 10) / 10, p: per(at.p), c: per(at.c), f: per(at.f) },
    portionGrams: Math.round(tot.grams),
    parts: parts,
    fromChat: true
  });
  const opts = aiResult(out, '', null);
  opts.fromChat = true;
  opts.parts = parts;
  opts.thumb = (parts[0] && parts[0].thumb) || null;
  ui.result = null;               // a fresh add, never a correction of the last one
  openResult(opts);
}

function chatResTopNode() {
  const top = document.createElement('div');
  top.className = 'chat-res-top';
  top.id = 'chatResTop';
  top.innerHTML = '<button class="chat-res-back" id="chatResBack" aria-label="' + esc(t('chatBack')) + '"><i data-lucide="chevron-left"></i></button>' +
    '<span class="chat-res-pill"><i data-lucide="message-circle"></i><span>' + esc(t('chatFromWords')) + '</span></span>' +
    '<button class="chat-res-change" id="chatResChange"><i data-lucide="search"></i><span>' + esc(t('chatChange')) + '</span></button>';
  return top;
}

/* What he said, part by part, on the result screen. Never a hero photo: one
   picture per part is the only picture that cannot claim the wrong dish. */
function chatResItemsNode(r) {
  const parts = r.parts || [];
  const rows = parts.map((p) => {
    const sub = amountText(p);
    const img = chatPartImg(p);
    return '<div class="chat-item">' + img +
      '<div class="chat-item-main"><b>' + esc(p.dish) + '</b>' +
      '<div class="chat-item-sub"><span>' + esc(sub) + '</span></div></div>' +
      '<b class="chat-item-kcal">' + fmt(p.kcal) + '<small>' + t('kcalUnit') + '</small></b></div>';
  }).join('');
  const box = document.createElement('div');
  box.className = 'chat-res-items';
  box.id = 'chatResItems';
  box.innerHTML = '<div class="chat-res-items-head">' +
    esc(t(parts.length === 1 ? 'chatItemsOne' : 'chatItems', { n: parts.length })) + '</div>' + rows;
  return box;
}

/* ==========================================================================
   Kalvyn accounts — email and password, and the meals in the database
   --------------------------------------------------------------------------
   One account per person, held in the Supabase project the app already talks
   to. Nothing here needs a second file: the styles are injected, the two extra
   screens are built and appended to .app at boot, and index.html stays as it
   is.

   What it does
   - Sign up, sign in, sign out, change the password. No forgot-password link:
     the free mailer cannot reach anyone outside the project, so a link there
     would be a dead end.
   - The body answers and the plan live on the account (profiles), not only on
     the phone.
   - Meals are written to entries. The phone copy is the working copy: the app
     reads and writes localStorage exactly as before, and this layer pushes the
     differences up and pulls what the account already has. A meal logged with
     no network is kept and sent later.
   - Merging is by entry id, never by day, so the same meal cannot arrive twice.

   What it deliberately does not do
   - It never asks for the secret key. The publishable key is public on the page
     and only gets the request past Supabase's own gate; the row level security
     policies in the project are what keep one person's meals away from another.
   - It never invents a number. Everything synced is what the app already holds.
   ========================================================================== */

var KVACCT = (function () {

  var SB = window.KV_SB_BASE || 'https://aeiexvzdtvzmqxswxixn.supabase.co';
  var PK = 'sb_publishable_TisB3wA9CZoIqh8H_ktWWg_Ri2ziN6Q';

  var SESS = 'kalorie.auth';          // { email, uid, refresh }
  var PUSH = 'kalorie.auth.pushed';   // entry id -> { s: signature, d: day, m: meal }
  var FOOD = 'kalorie.auth.foods';    // food id -> json signature
  var FLAG = 'kalorie.auth.uploaded';
  var HOLD = 'kalorie.auth.hold';     // '1' while the old-meals question is still unanswered
  var OWNER = 'kalorie.auth.owner';   // uid whose data is in this phone's own bucket
  var BUCKET = 'kalorie.auth.bucket.'; // + uid: a signed-out person's data, put away // '1' once the phone's old meals are dealt with

  var sess = { email: '', uid: '', refresh: '' };
  var access = '';                    // in memory only, never written down
  var refreshing = null;
  var syncTimer = null;
  var retryTimer = null;
  var syncing = false;
  var again = false;
  var booted = false;
  var onlineWired = false;

  var pushed = readJson(PUSH, {});
  var foodSig = readJson(FOOD, {});

  var form = { mode: 'in', email: '', err: '', busy: false, show: false };

  /* ------------------------------------------------------------- storage -- */

  function readJson(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || 'null');
      return v && typeof v === 'object' ? v : fallback;
    } catch (e) { return fallback; }
  }
  function writeJson(key, v) {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* full */ }
  }
  function readSess() {
    var s = readJson(SESS, null);
    sess = { email: (s && s.email) || '', uid: (s && s.uid) || '', refresh: (s && s.refresh) || '' };
    return !!sess.refresh;
  }
  function saveSess() { writeJson(SESS, { email: sess.email, uid: sess.uid, refresh: sess.refresh }); }
  function clearSess() {
    sess = { email: '', uid: '', refresh: '' };
    access = '';
    try { localStorage.removeItem(SESS); } catch (e) { /* nothing */ }
  }
  function uploaded() { try { return localStorage.getItem(FLAG) === '1'; } catch (e) { return false; } }
  function setUploaded() { try { localStorage.setItem(FLAG, '1'); } catch (e) { /* nothing */ } }
  function holding() { try { return localStorage.getItem(HOLD) === '1'; } catch (e) { return false; } }
  function setHold(on) { try { on ? localStorage.setItem(HOLD, '1') : localStorage.removeItem(HOLD); } catch (e) { /* nothing */ } }

  /* ---------------------------------------------------------------- text -- */

  function ar() { return state.settings.lang === 'ar'; }
  function T(en, arText) { return ar() ? arText : en; }

  function errText(code) {
    switch (code) {
      case 'creds': return T('Wrong email or password.', 'الإيميل أو الباسورد غلط.');
      case 'taken': return T('This email already has an account. Sign in instead.', 'الإيميل ده معمول له حساب قبل كده. ادخل بيه.');
      case 'weak': return T('The password is too short or too simple.', 'الباسورد قصير أو سهل. جرّب واحد أقوى.');
      case 'email': return T('That does not look like an email address.', 'ده مش شكل إيميل صح.');
      case 'offline': return T('No connection right now. Try again in a moment.', 'مفيش نت دلوقتي. جرّب تاني بعد شوية.');
      case 'rate': return T('Too many tries. Wait a minute and try again.', 'محاولات كتير. استنى دقيقة وجرّب تاني.');
      default: return T('Something went wrong. Try again.', 'حصلت مشكلة. جرّب تاني.');
    }
  }

  /* ------------------------------------------------------------ requests -- */

  function codeOf(data, status) {
    var msg = String((data && (data.error_description || data.msg || data.message || data.error)) || '').toLowerCase();
    if (msg.indexOf('invalid login') >= 0 || msg.indexOf('invalid credentials') >= 0) return 'creds';
    if (msg.indexOf('already registered') >= 0 || msg.indexOf('already been registered') >= 0 || msg.indexOf('user already') >= 0) return 'taken';
    if (msg.indexOf('password') >= 0 && (msg.indexOf('short') >= 0 || msg.indexOf('least') >= 0 || msg.indexOf('weak') >= 0)) return 'weak';
    if (msg.indexOf('invalid email') >= 0 || msg.indexOf('email address') >= 0) return 'email';
    if (status === 429) return 'rate';
    if (status === 401 || status === 403) return 'creds';
    return 'other';
  }

  function http(path, opts) {
    opts = opts || {};
    var headers = { apikey: PK, 'Content-Type': 'application/json' };
    if (opts.auth !== false && access) headers.Authorization = 'Bearer ' + access;
    if (opts.headers) Object.keys(opts.headers).forEach(function (k) { headers[k] = opts.headers[k]; });
    var init = { method: opts.method || 'GET', headers: headers };
    if (opts.body !== undefined) init.body = JSON.stringify(opts.body);
    return fetch(SB + path, init).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (r.ok) return data;
        var err = new Error('http ' + r.status);
        err.status = r.status;
        err.code = codeOf(data, r.status);
        throw err;
      });
    }, function () {
      var err = new Error('offline');
      err.code = 'offline';
      err.status = 0;
      throw err;
    });
  }

  /* A 401 means the access token aged out: refresh once, then repeat the call. */
  function call(path, opts) {
    return http(path, opts).catch(function (err) {
      if (err.status !== 401 || !sess.refresh) throw err;
      return refresh().then(function () { return http(path, opts); });
    });
  }

  function takeSession(d) {
    if (!d || !d.access_token) return false;
    access = d.access_token;
    if (d.refresh_token) sess.refresh = d.refresh_token;
    if (d.user && d.user.id) sess.uid = d.user.id;
    if (d.user && d.user.email) sess.email = d.user.email;
    saveSess();
    return true;
  }

  function refresh() {
    if (refreshing) return refreshing;
    if (!sess.refresh) return Promise.reject(Object.assign(new Error('no session'), { code: 'creds', status: 401 }));
    refreshing = http('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', auth: false, body: { refresh_token: sess.refresh }
    }).then(function (d) {
      refreshing = null;
      if (!takeSession(d)) throw Object.assign(new Error('no token'), { code: 'creds', status: 401 });
      return true;
    }).catch(function (err) {
      refreshing = null;
      if (err.code !== 'offline') clearSess();
      throw err;
    });
    return refreshing;
  }

  /* ------------------------------------------------------------- account -- */

  function signIn(email, pass) {
    return http('/auth/v1/token?grant_type=password', {
      method: 'POST', auth: false, body: { email: email, password: pass }
    }).then(function (d) {
      if (!takeSession(d)) throw Object.assign(new Error('no token'), { code: 'other', status: 0 });
      return true;
    });
  }

  function signUp(email, pass, name) {
    return http('/auth/v1/signup', {
      method: 'POST', auth: false, body: { email: email, password: pass, data: { name: name || '' } }
    }).then(function (d) {
      // Confirmation is off in the project, so a session comes back at once.
      if (takeSession(d)) return true;
      if (d && d.user) return signIn(email, pass);
      throw Object.assign(new Error('no session'), { code: 'other', status: 0 });
    });
  }

  function signOut() {
    var p = access ? http('/auth/v1/logout', { method: 'POST' }).catch(function () { return null; }) : Promise.resolve(null);
    return p.then(function () {
      clearSess();
      setHold(false);
      syncTimer && clearTimeout(syncTimer);
      syncTimer = null;
      retryTimer && clearTimeout(retryTimer);
      retryTimer = null;
    });
  }

  function changePass(current, next) {
    // Prove the current password first: the API would let us set a new one with
    // the token alone, and a phone left open should not be enough.
    return signIn(sess.email, current).then(function () {
      return call('/auth/v1/user', { method: 'PUT', body: { password: next } });
    });
  }

  /* ------------------------------------------------------------- profile -- */

  function planFields() {
    var s = state.settings;
    return {
      name: s.name || null,
      // the table's own words: build / lose / maintain. 'gain' is rejected by profiles_goal_check.
      goal: s.goal === 'lose' ? 'lose' : (s.goal === 'build' || s.goal === 'gain' ? 'build' : 'maintain'),
      body: s.body || null,
      kcal: Math.round(Number(s.kcal) || 0),
      protein: Math.round(Number(s.protein) || 0),
      carbs: Math.round(Number(s.carbs) || 0),
      fat: Math.round(Number(s.fat) || 0)
    };
  }

  /* A write that RLS refuses does not come back as an error: PostgREST answers
     200 with no rows. So every write here asks for its rows back, checks what
     actually landed, and anything that did not land stays queued on the phone. */
  var rlsWarned = false;
  function rlsWarn() {
    if (rlsWarned) return;
    rlsWarned = true;
    toast(T('Part of this did not reach the account. It stays on the phone and is tried again.',
      'جزء من ده مش وصل للحساب. هيفضل على الموبايل وهنحاول تاني.'), 3400);
  }

  function pushProfile() {
    if (!access) return Promise.resolve(false);
    var f = planFields();
    if (!f.body) return Promise.resolve(false);
    f.id = sess.uid;
    f.email = sess.email;
    return call('/rest/v1/profiles?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: [f]
    }).then(function (back) {
      if (!Array.isArray(back) || !back.length) { rlsWarn(); return false; }
      return true;
    }, function () { return false; });
  }

  function pullProfile() {
    if (!access) return Promise.resolve(false);
    return call('/rest/v1/profiles?select=*&limit=1').then(function (rows) {
      var row = rows && rows[0];
      if (!row) return false;
      if (row.email && !sess.email) { sess.email = row.email; saveSess(); }
      if (!row.body) return false;
      // The account is the source of truth once it has answers: a phone with
      // nothing on it takes them, and a phone that already has them keeps its own.
      if (!state.settings.body) {
        state.settings.body = row.body;
        if (row.name) state.settings.name = row.name;
        if (row.kcal) state.settings.kcal = row.kcal;
        if (row.protein) state.settings.protein = row.protein;
        if (row.carbs) state.settings.carbs = row.carbs;
        if (row.fat) state.settings.fat = row.fat;
        if (row.goal) state.settings.goal = row.goal === 'gain' ? 'build' : row.goal;
        ob.data = Object.assign({}, ob.data, row.body);
        save();
        return true;
      }
      return false;
    }, function () { return false; });
  }

  /* ------------------------------------------------------------- entries -- */

  function n1(v) { var n = Number(v); return isFinite(n) ? Math.round(n * 10) / 10 : 0; }

  function sigOf(e) {
    return [e.ts || 0, e.grams, e.oil, e.kcal, e.protein, e.carbs, e.fat,
      e.name || '', e.customName || '', e.foodId || '', e.meal || ''].join('|');
  }

  function mealOf(e) {
    var m = e.meal;
    return (m === 'breakfast' || m === 'lunch' || m === 'dinner' || m === 'snack') ? m : 'snack';
  }

  function rowOf(day, e) {
    return {
      id: e.id,
      day: day,
      ts: new Date(Number(e.ts) || Date.now()).toISOString(),
      meal: mealOf(e),
      food_id: e.foodId || null,
      name: e.name || null,
      custom_name: e.customName || null,
      grams: e.grams == null ? null : n1(e.grams),
      oil: (e.oil === 0 || e.oil == null || e.oil === '') ? '0' : String(e.oil),
      kcal: n1(e.kcal),
      protein: n1(e.protein),
      carbs: n1(e.carbs),
      fat: n1(e.fat),
      thumb: e.thumb || null
    };
  }

  function localIds() {
    var seen = {};
    Object.keys(state.days || {}).forEach(function (day) {
      (state.days[day] || []).forEach(function (e) { if (e && e.id) seen[e.id] = 1; });
    });
    return seen;
  }

  function pushEntries() {
    if (!access) return Promise.resolve(false);
    if (holding()) return Promise.resolve(true);
    var ups = [];
    var seen = localIds();
    Object.keys(state.days || {}).forEach(function (day) {
      (state.days[day] || []).forEach(function (e) {
        if (!e || !e.id) return;
        var sig = sigOf(e);
        var was = pushed[e.id];
        if (was && was.s === sig) return;
        ups.push({ id: e.id, day: day, sig: sig, row: rowOf(day, e) });
      });
    });
    var gone = Object.keys(pushed).filter(function (id) { return !seen[id]; });
    var dead = gone.map(function (id) {
      var was = pushed[id] || {};
      return {
        id: id, day: was.d || dayKey(), meal: was.m || 'snack',
        ts: new Date().toISOString(), kcal: 0, protein: 0, carbs: 0, fat: 0,
        oil: '0', deleted_at: new Date().toISOString()
      };
    });
    if (!ups.length && !dead.length) return Promise.resolve(true);
    var rows = ups.map(function (u) { return u.row; }).concat(dead);
    return call('/rest/v1/entries?on_conflict=user_id,id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: rows
    }).then(function (back) {
      var got = {};
      (Array.isArray(back) ? back : []).forEach(function (r) { if (r && r.id) got[r.id] = 1; });
      ups.forEach(function (u) { if (got[u.id]) pushed[u.id] = { s: u.sig, d: u.day, m: u.row.meal }; });
      gone.forEach(function (id) { if (got[id]) delete pushed[id]; });
      writeJson(PUSH, pushed);
      if (Object.keys(got).length < rows.length) { rlsWarn(); return false; }
      return true;
    });
  }

  function mergeRow(row) {
    var day = String(row.day || '');
    if (!day) return false;
    var list = state.days[day];
    var at = -1;
    if (list) {
      for (var i = 0; i < list.length; i++) { if (list[i] && list[i].id === row.id) { at = i; break; } }
    }
    if (row.deleted_at) {
      if (at >= 0) { list.splice(at, 1); if (!list.length) delete state.days[day]; return true; }
      return false;
    }
    var entry = {
      id: row.id,
      foodId: row.food_id || null,
      name: row.name || '',
      customName: row.custom_name || null,
      grams: row.grams == null ? 0 : Number(row.grams),
      oil: row.oil === '0' || row.oil == null ? 0 : row.oil,
      kcal: Number(row.kcal) || 0,
      protein: Number(row.protein) || 0,
      carbs: Number(row.carbs) || 0,
      fat: Number(row.fat) || 0,
      ts: Date.parse(row.ts) || Date.now(),
      meal: mealOf(row)
    };
    if (row.thumb) entry.thumb = row.thumb;
    if (at >= 0) {
      // the same meal, already here: the phone's copy wins, it is the one he edited
      return false;
    }
    if (!state.days[day]) state.days[day] = [];
    state.days[day].push(entry);
    pushed[entry.id] = { s: sigOf(entry), d: day, m: entry.meal };
    return true;
  }

  function pullEntries() {
    if (!access) return Promise.resolve(false);
    return call('/rest/v1/entries?select=*&order=ts.asc').then(function (rows) {
      var changed = false;
      (rows || []).forEach(function (row) { if (mergeRow(row)) changed = true; });
      writeJson(PUSH, pushed);
      if (changed) save();
      return changed;
    }, function () { return false; });
  }

  /* --------------------------------------------------------- his own dishes */

  function pushFoods() {
    if (!access) return Promise.resolve(false);
    var rows = [];
    var list = (state.custom || []).map(function (f) { return { f: f, kind: 'custom' }; })
      .concat((state.ai || []).map(function (f) { return { f: f, kind: 'ai' }; }));
    list.forEach(function (it) {
      if (!it.f || !it.f.id) return;
      var sig = JSON.stringify(it.f);
      if (foodSig[it.f.id] === sig) return;
      rows.push({ user_id: sess.uid, id: it.f.id, kind: it.kind, data: it.f, sig: sig });
    });
    return dropFoods().then(function () { return upFoods(rows); });
  }

  /* A dish that is on the account but no longer on the phone (deleted, or put
     away by the 300 ceiling) is removed from the account too. Until that lands
     it is remembered in foodSig, so pullFoods does not bring it back. */
  function dropFoods() {
    var here = {};
    (state.custom || []).concat(state.ai || []).forEach(function (f) { if (f && f.id) here[f.id] = 1; });
    var gone = Object.keys(foodSig).filter(function (id) { return !here[id]; });
    if (!gone.length) return Promise.resolve(true);
    var list = gone.map(function (id) { return '"' + String(id).replace(/["\\]/g, '') + '"'; }).join(',');
    return call('/rest/v1/custom_foods?id=in.(' + encodeURIComponent(list) + ')', {
      method: 'DELETE', headers: { Prefer: 'return=representation' }
    }).then(function () {
      gone.forEach(function (id) { delete foodSig[id]; });
      writeJson(FOOD, foodSig);
      return true;
    }, function () { return false; });
  }

  function upFoods(rows) {
    if (!rows.length) return Promise.resolve(true);
    return call('/rest/v1/custom_foods?on_conflict=user_id,id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: rows.map(function (r) { return { user_id: r.user_id, id: r.id, kind: r.kind, data: r.data }; })
    }).then(function (back) {
      var got = {};
      (Array.isArray(back) ? back : []).forEach(function (r) { if (r && r.id) got[r.id] = 1; });
      rows.forEach(function (r) { if (got[r.id]) foodSig[r.id] = r.sig; });
      writeJson(FOOD, foodSig);
      if (Object.keys(got).length < rows.length) { rlsWarn(); return false; }
      return true;
    }, function () { return false; });
  }

  function pullFoods() {
    if (!access) return Promise.resolve(false);
    return call('/rest/v1/custom_foods?select=id,kind,data').then(function (rows) {
      var changed = false;
      (rows || []).forEach(function (r) {
        if (!r || !r.data || !r.data.id) return;
        // waiting to be deleted on the account: not a dish he has any more
        if (foodSig[r.data.id] && !(state.custom || []).concat(state.ai || []).some(function (f) { return f && f.id === r.data.id; })) return;
        var list = r.kind === 'ai' ? (state.ai || (state.ai = [])) : (state.custom || (state.custom = []));
        if (list.some(function (f) { return f && f.id === r.data.id; })) return;
        list.push(r.data);
        foodSig[r.data.id] = JSON.stringify(r.data);
        changed = true;
      });
      writeJson(FOOD, foodSig);
      pruneDishes('');
      if (changed) save();
      return changed;
    }, function () { return false; });
  }

  /* ---------------------------------------------------------------- sync -- */

  function syncNow() {
    if (!access) return Promise.resolve(false);
    if (syncing) { again = true; return Promise.resolve(false); }
    syncing = true;
    return pushProfile()
      .then(pullProfile)
      .then(pushEntries)
      .then(pullEntries)
      .then(pushFoods)
      .then(pullFoods)
      .then(function () {
        syncing = false;
        if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
        if (again) { again = false; return syncNow(); }
        if (ui.view === 'home') renderHome();
        if (ui.view === 'diary') renderDiary();
        return true;
      }, function (err) {
        syncing = false;
        again = false;
        if (err && err.code === 'offline') {
          toast(T('Saved on the phone. It will sync when the connection is back.',
            'اتحفظ على الموبايل. هيتزامن أول ما النت يرجع.'), 3000);
          retryLater();
        }
        return false;
      });
  }

  /* The connection came back but the 'online' event never fired: try again shortly. */
  function retryLater() {
    if (retryTimer || !hasSession()) return;
    retryTimer = setTimeout(function () {
      retryTimer = null;
      if (!hasSession()) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) { retryLater(); return; }
      ensureAccess().then(syncNow, function () {});
    }, 20000);
  }

  /* Signed in later in the same page load, so this cannot live inside boot()'s signed-in branch. */
  function wireOnline() {
    if (onlineWired) return;
    onlineWired = true;
    window.addEventListener('online', function () {
      if (!hasSession()) return;
      ensureAccess().then(syncNow, function () {});
    });
    // a hash typed into the address bar must not stay there on a signed-out phone
    window.addEventListener('hashchange', function () { gateHash(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'visible' || !hasSession()) return;
      ensureAccess().then(syncNow, function () {});
    });
  }

  function schedule() {
    if (!sess.refresh) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { syncTimer = null; ensureAccess().then(syncNow, function () {}); }, 900);
  }

  function ensureAccess() {
    if (access) return Promise.resolve(true);
    if (!sess.refresh) return Promise.reject(Object.assign(new Error('no session'), { code: 'creds', status: 401 }));
    return refresh();
  }

  /* ------------------------------------------------------------------ css -- */

  function style() {
    if ($('kvAcctCss')) return;
    var st = document.createElement('style');
    st.id = 'kvAcctCss';
    st.textContent = [
      'body[data-view="auth"] .tabbar,body[data-view="old"] .tabbar{display:none;}',
      '.view--auth,.view--old{padding:0 22px calc(24px + var(--safe-bottom));}',
      '.kv-screen{min-height:100dvh;display:flex;flex-direction:column;justify-content:center;padding:26px 0 40px;}',
      '.kv-brand{display:flex;justify-content:center;}',
      '.kv-h1{margin:26px 0 0;font-size:27px;font-weight:800;line-height:1.3;letter-spacing:0;color:var(--text);}',
      'html[lang="ar"] .kv-h1{letter-spacing:0;}',
      '.kv-sub{margin:8px 0 0;font-size:14px;line-height:1.6;font-weight:600;color:var(--muted);}',
      '.kv-form{margin-top:22px;display:flex;flex-direction:column;gap:14px;}',
      '.kv-ff{display:flex;flex-direction:column;gap:6px;}',
      '.kv-ff>span{font-size:12.5px;font-weight:700;color:var(--muted);}',
      '.kv-ff>span i{font-style:normal;font-size:11px;font-weight:700;color:var(--muted-2);margin-inline-start:6px;}',
      '.kv-ff input{width:100%;box-sizing:border-box;height:48px;padding:0 14px;border-radius:14px;border:1px solid var(--line);' +
        'background:var(--surface);color:var(--text);font:inherit;font-size:16px;font-weight:600;-webkit-appearance:none;appearance:none;}',
      '.kv-ff input:focus{outline:none;border-color:var(--ember);}',
      '.kv-pin{position:relative;}',
      '.kv-pin input{padding-right:46px;}',
      '.kv-eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:34px;height:34px;display:grid;' +
        'place-items:center;border:0;background:none;color:var(--muted-2);padding:0;cursor:pointer;}',
      '.kv-eye svg{width:18px;height:18px;}',
      '.kv-form .btn-primary{flex:none;width:100%;margin-top:4px;}',
      '.kv-form .btn-primary[disabled]{opacity:.55;}',
      '.kv-err{margin:0;font-size:12.5px;font-weight:700;line-height:1.55;color:var(--ember);}',
      '.kv-rules{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;}',
      '.kv-rules li{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--muted-2);}',
      '.kv-rules li.on{color:var(--mint-ink);}',
      '.kv-rules svg{width:15px;height:15px;flex:none;}',
      '.kv-note{margin:12px 0 0;font-size:12px;line-height:1.65;font-weight:600;color:var(--muted-2);}',
      '.kv-foot{margin-top:24px;text-align:center;font-size:13.5px;font-weight:700;color:var(--muted);}',
      '.kv-foot b{color:var(--ember);font-weight:800;cursor:pointer;}',
      '.kv-link{align-self:flex-start;margin:0;padding:4px 0;border:0;background:none;color:var(--ember);' +
        'font:inherit;font-size:13px;font-weight:800;cursor:pointer;}',
      '.kv-done{display:flex;flex-direction:column;align-items:center;text-align:center;}',
      '.kv-done .kv-ico{margin:0 auto 4px;}',
      '.kv-done .kv-h1{font-size:22px;margin-top:12px;}',
      '.view--reset{padding:0 22px calc(24px + var(--safe-bottom));}',
      'body[data-view="reset"] .tabbar{display:none;}',
      '.kv-ico{width:60px;height:60px;border-radius:20px;display:grid;place-items:center;margin-top:4px;' +
        'background:rgba(255,91,58,.12);border:1px solid rgba(255,91,58,.30);color:var(--ember);}',
      '.kv-ico svg{width:26px;height:26px;}',
      '.kv-card{display:flex;align-items:center;gap:18px;margin-top:18px;padding:16px;background:var(--surface);' +
        'border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);}',
      '.kv-nums{display:flex;gap:20px;}',
      '.kv-nums b{display:block;font-size:22px;font-weight:800;letter-spacing:-.01em;}',
      '.kv-nums span{display:block;margin-top:2px;font-size:11.5px;font-weight:700;color:var(--muted);}',
      '.kv-when{margin-inline-start:auto;font-size:11.5px;font-weight:700;line-height:1.6;color:var(--muted-2);text-align:end;}',
      '.kv-list{margin-top:14px;}',
      '.kv-list .row{cursor:default;align-items:flex-start;padding:13px 16px;}',
      '.kv-list .row>svg{margin-top:1px;}',
      '.kv-mi{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.kv-mi b{font-size:14px;font-weight:700;}',
      '.kv-mi small{font-size:12px;line-height:1.55;font-weight:600;color:var(--muted);}',
      '.kv-actions{margin-top:auto;display:flex;flex-direction:column;gap:10px;padding-top:18px;}',
      '.kv-actions .btn-primary,.kv-actions .btn-ghost{flex:none;width:100%;}',
      '.kv-acct{display:flex;align-items:center;gap:13px;width:100%;text-align:start;margin-top:14px;padding:14px;' +
        'background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);' +
        'font:inherit;color:var(--text);cursor:pointer;}',
      '.kv-av{flex:none;width:52px;height:52px;border-radius:999px;display:grid;place-items:center;background:var(--ember);' +
        'color:#fff;box-shadow:0 6px 16px rgba(255,91,58,.30);}',
      '.kv-av svg{width:24px;height:24px;}',
      '.kv-acct-main{min-width:0;flex:1;}',
      '.kv-acct-main b{display:block;font-size:16px;font-weight:800;}',
      '.kv-acct-main span{display:block;margin-top:2px;font-family:"Outfit",sans-serif;font-size:12.5px;font-weight:600;' +
        'letter-spacing:.01em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.kv-acct>svg{width:18px;height:18px;flex:none;color:var(--muted-2);}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var MARK = '<svg class="brand-mark" viewBox="14 18 68 64" aria-hidden="true"><defs><clipPath id="kvcut-a">' +
    '<rect x="53.52" y="0" width="46.48" height="100"/></clipPath></defs><path d="M46.48,18 A32,32 0 0 0 46.48,82 Z" fill="#FF5B3A"/>' +
    '<g clip-path="url(#kvcut-a)"><path d="M50,50 L53.35,18.18 A32,32 0 0 1 68.81,24.11 Z" class="m1"/>' +
    '<path d="M50,50 L75.89,31.19 A32,32 0 0 1 75.89,68.81 Z" class="m2"/>' +
    '<path d="M50,50 L68.81,75.89 A32,32 0 0 1 53.35,81.82 Z" class="m3"/></g></svg>';

  function brand() {
    return '<div class="kv-brand"><div class="brand-lockup" style="font-size:28px">' + MARK +
      '<span class="brand-word wordmark" role="img" aria-label="Kalvyn">kal<svg class="wm-v" viewBox="0 0 34 30.8" aria-hidden="true">' +
      '<path d="M2.5,0 L31.5,0 A2.5,2.5 0 0 1 32.79,2.19 L18.21,28.61 A2.5,2.5 0 0 1 15.79,28.61 L1.21,2.19 A2.5,2.5 0 0 1 2.5,0 Z" fill="#FF5B3A"/>' +
      '</svg>yn</span></div></div>';
  }

  /* ------------------------------------------------------------ auth view -- */

  function ensureAuthView() {
    if ($('view-auth')) return;
    var sec = document.createElement('section');
    sec.className = 'view view--auth';
    sec.id = 'view-auth';
    var app = document.querySelector('.app');
    (app || document.body).appendChild(sec);
    if (VIEWS.indexOf('auth') < 0) VIEWS.push('auth');
  }

  function rulesHtml() {
    return '<ul class="kv-rules" id="kvRules">' +
      '<li data-rule="len"><i data-lucide="circle"></i>' + T('At least 8 characters', '8 حروف على الأقل') + '</li>' +
      '<li data-rule="num"><i data-lucide="circle"></i>' + T('A number in it', 'فيه رقم') + '</li>' +
      '<li data-rule="up"><i data-lucide="circle"></i>' + T('A capital letter (A-Z)', 'فيه حرف كبير (A-Z)') + '</li>' +
      '</ul>';
  }

  function renderAuth() {
    ensureAuthView();
    var box = $('view-auth');
    if (!box) return;
    var up = form.mode === 'up';
    box.innerHTML = '<div class="kv-screen">' + brand() +
      '<h1 class="kv-h1">' + (up ? T('Make your account', 'اعمل حسابك') : T('Sign in to your account', 'ادخل على حسابك')) + '</h1>' +
      '<p class="kv-sub">' + (up
        ? T('One minute, and every meal you log is kept in your account.', 'دقيقة واحدة، وكل وجبة تسجلها تبقى محفوظة في حسابك.')
        : T('Email and password, and your meals open on any phone.', 'الإيميل والباسورد، ووجباتك تفتح من أي موبايل.')) + '</p>' +
      '<div class="kv-form">' +
        (up ? '<label class="kv-ff"><span>' + T('Name', 'الاسم') + '<i>' + T('optional', 'اختياري') + '</i></span>' +
          '<input id="kvName" type="text" dir="auto" autocomplete="given-name" maxlength="60" value="' +
          esc(state.settings.name || '') + '"></label>' : '') +
        '<label class="kv-ff"><span>' + T('Email', 'الإيميل') + '</span>' +
          '<input id="kvEmail" type="email" dir="ltr" autocomplete="email" inputmode="email" autocapitalize="none" ' +
          'spellcheck="false" value="' + esc(form.email) + '"></label>' +
        '<label class="kv-ff"><span>' + T('Password', 'الباسورد') + '</span><div class="kv-pin">' +
          '<input id="kvPass" type="' + (form.show ? 'text' : 'password') + '" dir="ltr" autocomplete="' +
          (up ? 'new-password' : 'current-password') + '">' +
          '<button class="kv-eye" type="button" id="kvEye" aria-label="' + T('Show password', 'إظهار الباسورد') + '">' +
          '<i data-lucide="' + (form.show ? 'eye-off' : 'eye') + '"></i></button></div></label>' +
        (up ? rulesHtml() : '') +
        (up ? '' : '<button class="kv-link" type="button" id="kvForgot">' +
          T('Forgot your password?', 'نسيت الباسورد؟') + '</button>') +
        '<p class="kv-err" id="kvErr"' + (form.err ? '' : ' hidden') + '>' + esc(form.err) + '</p>' +
        '<button class="btn-primary" id="kvGo">' + (form.busy
          ? T('One moment…', 'لحظة…')
          : (up ? T('Make the account', 'اعمل الحساب') : T('Sign in', 'ادخل'))) + '</button>' +
      '</div>' +
      (up ? '<p class="kv-note">' + T('No confirmation email: the account works the moment you make it.',
        'مفيش إيميل تأكيد، الحساب بيفتح على طول.') + '</p>'
        : '<p class="kv-note">' + T('The first time you sign in on a new phone, all your meals are there.',
          'أول مرة تدخل من موبايل جديد، هتلاقي كل وجباتك زي ما هي.') + '</p>') +
      '<div class="kv-foot">' + (up
        ? T('Already have an account? <b id="kvSwap">Sign in</b>', 'عندك حساب؟ <b id="kvSwap">ادخل</b>')
        : T('No account yet? <b id="kvSwap">Make one</b>', 'مالكش حساب؟ <b id="kvSwap">اعمل حساب</b>')) + '</div>' +
      '</div>';
    icons();
    bindAuth();
    if (form.busy) $('kvGo').disabled = true;
  }

  function setErr(msg) {
    form.err = msg || '';
    var n = $('kvErr');
    if (!n) return;
    n.textContent = form.err;
    n.hidden = !form.err;
  }

  function setBusy(on) {
    form.busy = !!on;
    var b = $('kvGo');
    if (!b) return;
    b.disabled = !!on;
    b.textContent = on ? T('One moment…', 'لحظة…') : (form.mode === 'up' ? T('Make the account', 'اعمل الحساب') : T('Sign in', 'ادخل'));
  }

  function bindAuth() {
    var swap = $('kvSwap');
    if (swap) swap.addEventListener('click', function () {
      form.mode = form.mode === 'up' ? 'in' : 'up';
      form.err = '';
      renderAuth();
    });
    var forgot = $('kvForgot');
    if (forgot) forgot.addEventListener('click', openForgotSheet);
    var eye = $('kvEye');
    if (eye) eye.addEventListener('click', function () {
      form.show = !form.show;
      $('kvPass').type = form.show ? 'text' : 'password';
      eye.innerHTML = '<i data-lucide="' + (form.show ? 'eye-off' : 'eye') + '"></i>';
      icons();
    });
    var pass = $('kvPass');
    if (pass && form.mode === 'up') {
      pass.addEventListener('input', function () { paintRules(pass.value); });
      paintRules(pass.value);
    }
    var go = $('kvGo');
    if (go) go.addEventListener('click', submit);
    ['kvEmail', 'kvPass', 'kvName'].forEach(function (id) {
      var n = $(id);
      if (!n) return;
      n.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') submit(); });
    });
  }

  function paintRules(v) {
    var st = { len: v.length >= 8, num: /\d/.test(v), up: /[A-Z]/.test(v) };
    els('#kvRules li').forEach(function (li) {
      var on = !!st[li.dataset.rule];
      li.classList.toggle('on', on);
      var ic = li.querySelector('i');
      if (ic) { ic.setAttribute('data-lucide', on ? 'check-circle' : 'circle'); }
    });
    icons();
  }

  function submit() {
    if (form.busy) return;
    var email = ($('kvEmail') && $('kvEmail').value || '').trim().toLowerCase();
    var pass = ($('kvPass') && $('kvPass').value) || '';
    var name = ($('kvName') && $('kvName').value || '').trim();
    form.email = email;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr(errText('email')); return; }
    if (!pass) { setErr(T('Type your password.', 'اكتب الباسورد.')); return; }
    if (form.mode === 'up') {
      if (pass.length < 8 || !/\d/.test(pass) || !/[A-Z]/.test(pass)) {
        setErr(T('The password needs 8 characters, a number and a capital letter.',
          'الباسورد لازم 8 حروف وفيه رقم وحرف كبير.'));
        return;
      }
    }
    setErr('');
    setBusy(true);
    var p = form.mode === 'up' ? signUp(email, pass, name) : signIn(email, pass);
    form.name = name;
    p.then(function () {
      setBusy(false);
      afterAuth(form.mode === 'up');
    }, function (err) {
      setBusy(false);
      var code = (err && err.code) || 'other';
      if (code === 'creds' && form.mode === 'up') code = 'taken';
      setErr(errText(code));
    });
  }


  /* ------------------------------------------------------ forgot password -- */

  /* The app's own address, no hash and no query: the reset link has to come back here. */
  function siteUrl() { return location.origin + location.pathname; }

  function demoMode() { return /[?&]seed=demo(&|$)/.test(location.search); }

  /* No account, no app. The app's own popstate handler shows whatever the hash
     names, so a hash change, a typed #settings, or the back button could walk
     straight into it on a signed-out phone. This runs first and answers with the
     sign-in screen; the hash is replaced, not pushed, so Back cannot get past it. */
  function gateHash() {
    if (demoMode() || hasSession()) return false;
    var v = String(location.hash || '').replace('#', '');
    if (v) {
      try { history.replaceState(null, '', location.origin + location.pathname + location.search); } catch (e) { /* file:// */ }
    }
    if (ui.view !== 'auth') showView('auth');
    return true;
  }

  function sendRecovery(email) {
    return http('/auth/v1/recover?redirect_to=' + encodeURIComponent(siteUrl()), {
      method: 'POST', auth: false, body: { email: email }
    });
  }

  function openForgotSheet() {
    openSheet(
      '<h2>' + T('Forgot your password?', 'نسيت الباسورد؟') + '</h2>' +
      '<p class="sub">' + T('Type your email and we will send you a link to set a new password.',
        'اكتب إيميلك وهنبعتلك لينك تعمل بيه باسورد جديد.') + '</p>' +
      '<div class="kv-form" style="margin-top:0">' +
        '<label class="kv-ff"><span>' + T('Email', 'الإيميل') + '</span>' +
          '<input id="kvRecMail" type="email" dir="ltr" autocomplete="email" inputmode="email" ' +
          'autocapitalize="none" spellcheck="false" value="' + esc(form.email) + '"></label>' +
      '</div>' +
      '<p class="kv-note">' + T('The link lasts an hour. And if the email has no account here, we will not say so, ' +
        'so nobody can find out who has one.',
        'اللينك بيخلص بعد ساعة. ولو الإيميل مش مسجل عندنا، مش هنقولك، عشان محدش يعرف مين عنده حساب.') + '</p>' +
      '<div class="sheet-actions"><button class="btn-ghost" data-sheet-close="1">' + T('Cancel', 'إلغاء') + '</button>' +
      '<button class="btn-primary" id="kvRecGo">' + T('Send the link', 'ابعت اللينك') + '</button></div>'
    );
    closeButtons();
    var go = $('kvRecGo');
    if (go) go.addEventListener('click', function () {
      var mail = (($('kvRecMail') && $('kvRecMail').value) || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { toast(errText('email'), 2600); return; }
      go.disabled = true;
      go.textContent = T('Sending…', 'بيبعت…');
      form.email = mail;
      sendRecovery(mail).then(function () {
        sentSheet();
      }, function (e) {
        go.disabled = false;
        go.textContent = T('Send the link', 'ابعت اللينك');
        var code = (e && e.code) || 'other';
        // anything else stays vague on purpose: a message that changes with the address
        // would tell a stranger whether that address has an account here.
        toast(code === 'offline' || code === 'rate' ? errText(code)
          : T('We could not send the link just now. Try again in a moment.',
              'مش قادرين نبعت اللينك دلوقتي. جرّب تاني بعد شوية.'), 3200);
      });
    });
  }

  /* Same screen whether or not the address has an account: there is nothing to read from it. */
  function sentSheet() {
    openSheet(
      '<div class="kv-done">' +
        '<div class="kv-ico"><i data-lucide="mail"></i></div>' +
        '<h2>' + T('Check your email', 'شوف إيميلك') + '</h2>' +
        '<p class="sub">' + T('If this email has an account here, the link is on its way. It lasts an hour.',
          'لو الإيميل ده مسجل عندنا، اللينك في السكة، وبيسري لمدة ساعة.') + '</p>' +
        '<p class="kv-note">' + T('Nothing yet? Look in spam, or send it again in a minute.',
          'لسه مفيش حاجة؟ بص في السبام، أو ابعته تاني بعد دقيقة.') + '</p>' +
      '</div>' +
      '<div class="sheet-actions"><button class="btn-ghost" data-sheet-close="1">' + T('Done', 'تمام') + '</button>' +
      '<button class="btn-ghost" id="kvRecAgain">' + T('Send again', 'ابعت تاني') + '</button></div>'
    );
    closeButtons();
    var again = $('kvRecAgain');
    if (again) again.addEventListener('click', openForgotSheet);
    icons();
  }

  function ensureResetView() {
    if ($('view-reset')) return;
    var sec = document.createElement('section');
    sec.className = 'view view--reset';
    sec.id = 'view-reset';
    var app = document.querySelector('.app');
    (app || document.body).appendChild(sec);
    if (VIEWS.indexOf('reset') < 0) VIEWS.push('reset');
  }

  /* Supabase sends the recovery token back in the hash: either the tokens, or an
     error when the link has expired or was already used. */
  function recoveryFromUrl() {
    var h = String(location.hash || '').replace(/^#/, '');
    if (!h) return null;
    var q = {};
    h.split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i < 0) return;
      q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
    });
    if (q.error || q.error_code || q.error_description) return { error: q.error_code || q.error || 'expired' };
    if (q.type === 'recovery' && q.access_token) return { access: q.access_token, refresh: q.refresh_token || '' };
    return null;
  }

  /* The token leaves the address bar at once, so a reload cannot replay it. */
  function cleanUrl() {
    try { history.replaceState(null, '', location.origin + location.pathname); } catch (e) { /* nothing */ }
  }

  function handleRecovery(rec) {
    ensureResetView();
    cleanUrl();
    if (rec.error) { paintReset('expired'); return; }
    access = rec.access;
    if (rec.refresh) sess.refresh = rec.refresh;
    saveSess();
    http('/auth/v1/user').then(function (u) {
      if (u && u.id) { sess.uid = u.id; if (u.email) sess.email = u.email; saveSess(); }
      paintReset('form');
    }, function (e) {
      // a spent or forged token is refused here, before the person types anything
      if (e && (e.status === 401 || e.status === 403)) { clearSess(); access = null; paintReset('expired'); }
      else paintReset('form');
    });
  }

  function paintReset(kind) {
    ensureResetView();
    var box = $('view-reset');
    if (!box) return;
    if (kind === 'expired') {
      box.innerHTML = '<div class="kv-screen">' + brand() +
        '<div class="kv-ico" style="margin-top:24px"><i data-lucide="link-2-off"></i></div>' +
        '<h1 class="kv-h1">' + T('This link does not work', 'اللينك ده مش شغال') + '</h1>' +
        '<p class="kv-sub">' + T('It has expired, or it was already used. We can send you a fresh one.',
          'اللينك ده خلص أو اتستخدم قبل كده. نقدر نبعتلك واحد جديد.') + '</p>' +
        '<div class="kv-form"><button class="btn-primary" id="kvResetAgain">' +
          T('Send me a new link', 'ابعتلي لينك تاني') + '</button></div>' +
        '<div class="kv-foot"><b id="kvResetBack">' + T('Back to signing in', 'ارجع لتسجيل الدخول') + '</b></div>' +
        '</div>';
      icons();
      if ($('kvResetAgain')) $('kvResetAgain').addEventListener('click', openForgotSheet);
      if ($('kvResetBack')) $('kvResetBack').addEventListener('click', function () { showView('auth'); });
    } else {
      box.innerHTML = '<div class="kv-screen">' + brand() +
        '<h1 class="kv-h1">' + T('A new password', 'باسورد جديد') + '</h1>' +
        '<p class="kv-sub">' + T('Pick one for your account, and you go straight in.',
          'اختار واحد لحسابك، وتدخل على طول.') + '</p>' +
        '<div class="kv-form">' +
          '<label class="kv-ff"><span>' + T('New password', 'الباسورد الجديد') + '</span><div class="kv-pin">' +
            '<input id="kvNewPass" type="password" dir="ltr" autocomplete="new-password">' +
            '<button class="kv-eye" type="button" id="kvNewEye" aria-label="' +
              T('Show password', 'إظهار الباسورد') + '"><i data-lucide="eye"></i></button></div></label>' +
          rulesHtml() +
          '<p class="kv-err" id="kvResetErr" hidden></p>' +
          '<button class="btn-primary" id="kvResetGo">' + T('Save the password', 'احفظ الباسورد') + '</button>' +
        '</div></div>';
      icons();
      var input = $('kvNewPass');
      if (input) input.addEventListener('input', function () { paintRules(input.value); });
      var eye = $('kvNewEye');
      if (eye) eye.addEventListener('click', function () {
        var t = input.type === 'text';
        input.type = t ? 'password' : 'text';
        eye.innerHTML = '<i data-lucide="' + (t ? 'eye' : 'eye-off') + '"></i>';
        icons();
      });
      if ($('kvResetGo')) $('kvResetGo').addEventListener('click', doReset);
    }
    showView('reset');
  }

  function doReset() {
    var v = ($('kvNewPass') && $('kvNewPass').value) || '';
    var err = $('kvResetErr');
    function bad(msg) { if (err) { err.textContent = msg; err.hidden = false; } }
    if (v.length < 8 || !/\d/.test(v) || !/[A-Z]/.test(v)) {
      return bad(T('The password needs 8 characters, a number and a capital letter.',
        'الباسورد لازم 8 حروف وفيه رقم وحرف كبير.'));
    }
    var b = $('kvResetGo');
    if (b) { b.disabled = true; b.textContent = T('Saving…', 'بحفظ…'); }
    call('/auth/v1/user', { method: 'PUT', body: { password: v } }).then(function () {
      toast(T('Password changed, and you are in.', 'الباسورد اتغير، ودخلت على حسابك.'), 3000);
      afterAuth(false);
    }, function (e) {
      if (b) { b.disabled = false; b.textContent = T('Save the password', 'احفظ الباسورد'); }
      if (e && (e.status === 401 || e.status === 403)) {
        clearSess();
        access = null;
        paintReset('expired');
        return;
      }
      bad(errText((e && e.code) || 'other'));
    });
  }

  /* --------------------------------------------------------------- after -- */

  /* One phone holds one person's data at a time. When a different account comes
     in, what is on the phone is put away with its owner and the new account
     starts from its own bucket, so nothing of the last person shows up here. */
  function ownerOf() { try { return localStorage.getItem(OWNER) || ''; } catch (e) { return ''; } }
  function bucketKey(uid) { return BUCKET + uid; }
  function readBucket(uid) {
    try { return JSON.parse(localStorage.getItem(bucketKey(uid)) || 'null'); } catch (e) { return null; }
  }
  function writeBucket(uid, v) {
    try { localStorage.setItem(bucketKey(uid), JSON.stringify(v)); } catch (e) { /* full */ }
  }

  function switchOwner(uid) {
    if (!uid) return false;
    var prev = ownerOf();
    if (!prev || prev === uid) {
      try { localStorage.setItem(OWNER, uid); } catch (e) { /* nothing */ }
      return false;
    }
    writeBucket(prev, { state: state, pushed: pushed, foods: foodSig });
    var mine = readBucket(uid);
    try {
      if (mine && mine.state) localStorage.setItem('kalorie.v1', JSON.stringify(mine.state));
      else localStorage.removeItem('kalorie.v1');
    } catch (e) { /* full */ }
    state = loadState();
    pushed = (mine && mine.pushed) || {};
    foodSig = (mine && mine.foods) || {};
    writeJson(PUSH, pushed);
    writeJson(FOOD, foodSig);
    setHold(false);
    setUploaded();
    try { localStorage.setItem(OWNER, uid); } catch (e) { /* nothing */ }
    return true;
  }

  /* Every way in lands here: sign up, sign in, or a phone that already has a
     session when the app opens. The account is asked first, because the phone
     that just signed in may be a new one with nothing on it, and asking a
     returning person the body questions again would be wrong. */
  function afterAuth(isNew) {
    form.err = '';
    // a different account than the one this phone's data belongs to
    switchOwner(sess.uid);
    // the name he typed on the sign-up form belongs to the account he just made
    if (form.name && !state.settings.name) { state.settings.name = form.name; save(); }
    // a phone with meals from before the account: nothing is pushed until he picks
    if (isNew && !uploaded() && localCount().entries > 0) setHold(true);
    if (isNew && state.settings.name && !ob.data.name) ob.data.name = state.settings.name;
    showWorking();
    var done = function () { routeAfterAuth(isNew); };
    ensureAccess()
      .then(function () { return pushProfile(); })
      .then(function () { return pullProfile(); })
      .then(function () { return pullEntries(); })
      .then(function () { return pullFoods(); })
      .then(done, done);
  }

  function routeAfterAuth(isNew) {
    wireOnline();
    if (!state.settings.body) {
      // a brand-new person answers the body questions before anything else
      showView('onboarding');
      return;
    }
    if (isNew && !uploaded() && localCount().entries > 0) {
      showOld();
      return;
    }
    showView('home');
    syncNow();
  }

  function showWorking() {
    var box = $('view-auth');
    if (!box) return;
    box.innerHTML = '<div class="kv-screen">' + brand() +
      '<p class="kv-sub" style="text-align:center;margin-top:20px">' +
      T('Getting your account ready…', 'بنجهز حسابك…') + '</p></div>';
  }

  function localCount() {
    var entries = 0;
    var days = 0;
    var first = '';
    Object.keys(state.days || {}).forEach(function (k) {
      var n = (state.days[k] || []).length;
      if (!n) return;
      days += 1;
      entries += n;
      if (!first || k < first) first = k;
    });
    return { entries: entries, days: days, first: first };
  }

  /* ------------------------------------------------------------ old meals -- */

  function ensureOldView() {
    if ($('view-old')) return;
    var sec = document.createElement('section');
    sec.className = 'view view--old';
    sec.id = 'view-old';
    var app = document.querySelector('.app');
    (app || document.body).appendChild(sec);
    if (VIEWS.indexOf('old') < 0) VIEWS.push('old');
  }

  function showOld() {
    ensureOldView();
    var c = localCount();
    var box = $('view-old');
    box.innerHTML = '<div class="kv-screen" style="justify-content:flex-start">' +
      '<div class="kv-ico"><i data-lucide="cloud-upload"></i></div>' +
      '<h1 class="kv-h1">' + T('Before we start', 'قبل ما نبدأ') + '</h1>' +
      '<p class="kv-sub">' + T('You have meals logged on this phone from before the account. What do you want to do with them?',
        'عندك وجبات مسجلة على الموبايل ده من قبل الحساب. نعمل فيهم إيه؟') + '</p>' +
      '<div class="kv-card"><div class="kv-nums">' +
        '<div><b>' + c.entries + '</b><span>' + T('meals', 'وجبة') + '</span></div>' +
        '<div><b>' + c.days + '</b><span>' + T('days', 'أيام') + '</span></div>' +
      '</div><div class="kv-when">' + T('from ' + c.first + '<br>to today', 'من ' + c.first + '<br>لحد النهاردة') + '</div></div>' +
      '<div class="list kv-list">' +
        '<div class="row"><i data-lucide="cloud-upload"></i><div class="kv-mi"><b>' +
          T('They go up to your account', 'هنرفعهم على حسابك') + '</b><small>' +
          T('You will find them on any phone you sign in on.', 'هتلاقيهم على أي موبايل تدخل بيه.') + '</small></div></div>' +
        '<div class="row"><i data-lucide="smartphone"></i><div class="kv-mi"><b>' +
          T('Nothing is deleted from the phone', 'مش هنمسح حاجة من الموبايل') + '</b><small>' +
          T('What is on the phone stays as it is.', 'اللي على الموبايل بيفضل زي ما هو.') + '</small></div></div>' +
        '<div class="row"><i data-lucide="refresh-cw"></i><div class="kv-mi"><b>' +
          T('Everything new goes to the account', 'بعد كده كل جديد في الحساب') + '</b><small>' +
          T('Not only on the phone.', 'مش على الموبايل بس.') + '</small></div></div>' +
        '<div class="row"><i data-lucide="clock"></i><div class="kv-mi"><b>' +
          T('Or not right now', 'ولو مش عايز دلوقتي') + '</b><small>' +
          T('You can upload them later from Settings.', 'تقدر ترفعهم بعدين من الإعدادات.') + '</small></div></div>' +
      '</div>' +
      '<div class="kv-actions">' +
        '<button class="btn-primary" id="kvUpload">' + T('Upload the meals to my account', 'ارفع الوجبات على حسابي') + '</button>' +
        '<button class="btn-ghost" id="kvSkip">' + T('Start without them', 'ابدأ من غيرهم') + '</button>' +
      '</div></div>';
    icons();
    showView('old');
    $('kvUpload').addEventListener('click', function () {
      var b = $('kvUpload');
      b.disabled = true;
      b.textContent = T('Uploading…', 'برفع…');
      setHold(false);
      ensureAccess().then(function () { return syncNow(); }).then(function () {
        setUploaded();
        showView('home');
        toast(T('Uploaded. They are in your account now.', 'اترفعوا. بقوا في حسابك.'), 3000);
      }, function () {
        b.disabled = false;
        b.textContent = T('Upload the meals to my account', 'ارفع الوجبات على حسابي');
        toast(errText('offline'), 3000);
      });
    });
    $('kvSkip').addEventListener('click', function () {
      // keep them out of the sync for good: they are marked as already dealt with
      Object.keys(state.days || {}).forEach(function (k) {
        (state.days[k] || []).forEach(function (e) {
          if (e && e.id) pushed[e.id] = { s: sigOf(e), d: k, m: mealOf(e) };
        });
      });
      writeJson(PUSH, pushed);
      setUploaded();
      setHold(false);
      showView('home');
      ensureAccess().then(syncNow, function () {});
    });
  }

  /* -------------------------------------------------------- settings rows -- */

  function rowHtml(id, icon, label, value, danger) {
    return '<button class="row' + (danger ? ' row--danger' : '') + '" id="' + id + '"><i data-lucide="' + icon + '"></i>' +
      '<span>' + label + '</span>' + (value ? '<span class="row-value' + (danger ? '' : '') + '">' + value + '</span>' : '') + '</button>';
  }

  function ensureAccountSection() {
    var view = $('view-settings');
    if (!view || !sess.refresh) return;
    var foot = view.querySelector('.footnote');
    if (!$('kvAcctCard')) {
      var card = document.createElement('button');
      card.className = 'kv-acct';
      card.id = 'kvAcctCard';
      card.innerHTML = '<div class="kv-av"><i data-lucide="user-round"></i></div>' +
        '<div class="kv-acct-main"><b id="kvAcctName"></b><span id="kvAcctMail" dir="ltr"></span></div>' +
        '<i data-lucide="chevron-left"></i>';
      var top = view.querySelector('.topbar');
      if (top && top.nextSibling) view.insertBefore(card, top.nextSibling); else view.insertBefore(card, view.firstChild);

      var list = document.createElement('div');
      list.className = 'list';
      list.id = 'kvAcctList';
      list.innerHTML =
        rowHtml('kvRowPass', 'lock', T('Change password', 'تغيير الباسورد'), '') +
        rowHtml('kvRowOld', 'cloud', T('Old meals from this phone', 'وجبات الموبايل القديمة'), '');
      view.insertBefore(list, card.nextSibling);

      var out = document.createElement('div');
      out.className = 'list';
      out.id = 'kvAcctOut';
      out.innerHTML = rowHtml('kvRowOut', 'log-out', T('Sign out', 'تسجيل الخروج'), '', true);
      view.insertBefore(out, foot || null);

      $('kvAcctCard').addEventListener('click', openAccountSheet);
      $('kvRowPass').addEventListener('click', openPassSheet);
      $('kvRowOut').addEventListener('click', openSignOutSheet);
      $('kvRowOld').addEventListener('click', showOld);
      icons();
    }
    $('kvAcctName').textContent = state.settings.name || (sess.email || '').split('@')[0] || T('You', 'انت');
    $('kvAcctMail').textContent = sess.email || '';
    $('kvRowOld').querySelector('.row-value') && $('kvRowOld').querySelector('.row-value').remove();
    var oldVal = document.createElement('span');
    oldVal.className = 'row-value' + (uploaded() ? ' is-lime' : '');
    oldVal.textContent = uploaded() ? T('Uploaded', 'مترفوعة') : T('Not uploaded', 'مش مترفوعة');
    $('kvRowOld').appendChild(oldVal);
    if (foot) foot.textContent = T('Your meals are kept in your account, and open on any phone with your email.',
      'وجباتك محفوظة في حسابك، وتفتحها من أي موبايل بإيميلك.');
  }

  function closeButtons() {
    els('[data-sheet-close]').forEach(function (b) { b.addEventListener('click', closeSheet); });
  }

  function openAccountSheet() {
    openSheet(
      '<h2>' + T('Your account', 'حسابك') + '</h2>' +
      '<p class="sub" dir="ltr" style="text-align:center;font-family:\'Outfit\',sans-serif">' + esc(sess.email) + '</p>' +
      '<div class="list" style="margin-top:6px">' +
        rowHtml('kvSheetPass', 'lock', T('Change password', 'تغيير الباسورد'), '') +
        rowHtml('kvSheetOut', 'log-out', T('Sign out', 'تسجيل الخروج'), '') +
      '</div>' +
      '<div class="sheet-actions"><button class="btn-ghost" data-sheet-close="1">' + T('Close', 'تمام') + '</button></div>'
    );
    closeButtons();
    $('kvSheetPass').addEventListener('click', openPassSheet);
    $('kvSheetOut').addEventListener('click', openSignOutSheet);
  }

  function openPassSheet() {
    openSheet(
      '<h2>' + T('Change your password', 'غيّر الباسورد') + '</h2>' +
      '<p class="sub">' + T('Your current password, then the new one.', 'الباسورد القديم، وبعده الجديد.') + '</p>' +
      '<div class="kv-form" style="margin-top:0">' +
        '<label class="kv-ff"><span>' + T('Current password', 'الباسورد القديم') + '</span>' +
          '<input id="kvCur" type="password" dir="ltr" autocomplete="current-password"></label>' +
        '<label class="kv-ff"><span>' + T('New password', 'الباسورد الجديد') + '</span>' +
          '<input id="kvNew" type="password" dir="ltr" autocomplete="new-password"></label>' +
        '<p class="kv-err" id="kvPassErr" hidden></p>' +
      '</div>' +
      '<div class="sheet-actions"><button class="btn-ghost" data-sheet-close="1">' + T('Cancel', 'إلغاء') + '</button>' +
      '<button class="btn-primary" id="kvPassGo">' + T('Save', 'احفظ') + '</button></div>'
    );
    closeButtons();
    $('kvPassGo').addEventListener('click', function () {
      var cur = $('kvCur').value;
      var next = $('kvNew').value;
      var err = $('kvPassErr');
      function bad(msg) { err.textContent = msg; err.hidden = false; }
      if (!cur) return bad(T('Type your current password.', 'اكتب الباسورد القديم.'));
      if (next.length < 8 || !/\d/.test(next) || !/[A-Z]/.test(next)) {
        return bad(T('The new password needs 8 characters, a number and a capital letter.',
          'الباسورد الجديد لازم 8 حروف وفيه رقم وحرف كبير.'));
      }
      var b = $('kvPassGo');
      b.disabled = true;
      b.textContent = T('Saving…', 'بحفظ…');
      changePass(cur, next).then(function () {
        closeSheet();
        toast(T('Password changed.', 'الباسورد اتغير.'), 2600);
      }, function (e) {
        b.disabled = false;
        b.textContent = T('Save', 'احفظ');
        bad(errText((e && e.code) || 'other'));
      });
    });
  }

  function openSignOutSheet() {
    openSheet(
      '<h2>' + T('Sign out?', 'تسجيل الخروج؟') + '</h2>' +
      '<p class="sub">' + T('Your meals stay on this phone, and you can sign back in with your email.',
        'وجباتك هتفضل على الموبايل، وتقدر تدخل تاني بإيميلك.') + '</p>' +
      '<div class="sheet-actions"><button class="btn-ghost" data-sheet-close="1">' + T('Cancel', 'إلغاء') + '</button>' +
      '<button class="btn-primary" id="kvOutGo">' + T('Sign out', 'اخرج') + '</button></div>'
    );
    closeButtons();
    $('kvOutGo').addEventListener('click', function () {
      var b = $('kvOutGo');
      b.disabled = true;
      b.textContent = T('Signing out…', 'بخرج…');
      signOut().then(function () {
        closeSheet();
        form.mode = 'in';
        form.err = '';
        showView('auth');
        toast(T('Signed out. Your meals are still on this phone.', 'خرجت. وجباتك لسه على الموبايل.'), 3000);
      });
    });
  }

  /* ----------------------------------------------------------------- boot -- */

  function hasSession() { return !!readSess() && !!sess.refresh; }

  function boot(signedIn) {
    if (booted) return;
    booted = true;
    style();
    ensureAuthView();
    ensureOldView();
    wireOnline();
    var rec = recoveryFromUrl();
    if (rec) { handleRecovery(rec); return; }
    if (!signedIn) {
      // a signed-out phone that arrived on #settings or any other view starts over at sign-in
      if (!demoMode() && location.hash) cleanUrl();
      return;
    }
    var switched = switchOwner(sess.uid);
    if (switched) { try { showView('home'); } catch (e) { /* nothing */ } }
    ensureAccess().then(function () {
      return syncNow();
    }).then(function () {
      // nothing on the account yet: the body questions come before anything else
      if (!state.settings.body) { try { showView('onboarding'); } catch (e) { /* nothing */ } }
    }, function (err) {
      if (err && err.code === 'offline') {
        toast(T('Working from this phone. Your account will sync when the connection is back.',
          'شغال من الموبايل. الحساب هيتزامن أول ما النت يرجع.'), 3200);
      } else {
        // the session is gone: sign in again
        showView('auth');
      }
    });
  }

  /* showView() calls this once the screen is on: two views need their own paint. */
  function onView(view) {
    if (view === 'auth') renderAuth();
    if (view === 'old') { /* showOld paints itself */ }
    if (view === 'settings') ensureAccountSection();
    if (view === 'profile') { /* the plan card is the app's own */ }
  }

  /* save() calls this on every write: the phone is the working copy. */
  function afterSave() { schedule(); }

  /* the last onboarding step calls this: the plan goes up with the account */
  function afterPlan() {
    if (!sess.refresh) return false;
    ensureAccess().then(function () { return pushProfile(); }).then(syncNow, function () {});
    if (!uploaded() && localCount().entries > 0) { showOld(); return true; }
    return false;
  }

  style();
  ensureAuthView();
  ensureOldView();

  return {
    boot: boot,
    hasSession: hasSession,
    onView: onView,
    afterSave: afterSave,
    afterPlan: afterPlan,
    renderAuth: renderAuth,
    showOld: showOld,
    syncNow: syncNow,
    signOut: signOut,
    gateHash: gateHash
  };
})();

function init() {
  const params = new URLSearchParams(location.search);
  if (params.get('seed') === 'demo') seedDemo();

  bindEvents();
  ensureChatView();
  photoPickerFix();

  applyTheme();
  document.documentElement.lang = state.settings.lang;
  document.documentElement.dir = state.settings.lang === 'ar' ? 'rtl' : 'ltr';
  els('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });

  const hash = (location.hash || '').replace('#', '');
  const demo = params.get('seed') === 'demo';
  const signedIn = KVACCT.hasSession();
  const needsOnboarding = !state.settings.body && !demo && !VIEWS.includes(hash);
  // no account, no app: sign up first, then the body questions, then home
  if (!signedIn && !demo) showView('auth');
  else showView(needsOnboarding ? 'onboarding' : (VIEWS.includes(hash) ? hash : 'home'));
  icons();
  KVACCT.boot(signedIn);

  if (params.get('seed') === 'demo') {
    toast(state.settings.lang === 'ar' ? 'اتحمّلت بيانات تجريبية — امسحها من الإعدادات' : 'Demo data loaded — clear it in Settings');
  }
}

/* --------------------------------------------------------------------------
   Credits. Every dish photo in images.js, with its licence. The CC BY and
   CC BY-SA ones have to stay visible: this page is what makes them legal.
   -------------------------------------------------------------------------- */
function creditsCountValue() {
  if (typeof DISH_IMAGES === 'undefined' || !DISH_IMAGES) return 0;
  return allFoods().filter((f) => DISH_IMAGES[f.id] || dishPhoto(f.id)).length;
}

function updateCreditsCount() {
  const n = $('creditsCount');
  if (n) n.textContent = creditsCountValue() + ' ' + t('dishUnit');
}

function renderCredits() {
  const box = $('creditsList');
  if (!box) return;
  const rows = allFoods()
    .filter((f) => DISH_IMAGES[f.id] || dishPhoto(f.id))
    .map((f) => {
      const im = DISH_IMAGES[f.id] || { own: true };
      const lic = im.credit ? im.credit.replace(/^صورة:\s*/, '') : (im.own ? (state.settings.lang === 'ar' ? 'صورة خاصة' : 'Own photo') : 'CC0 / public domain');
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

/* ==========================================================================
   Kalvyn - photo recognition, now part of app.js
   --------------------------------------------------------------------------
   This used to live in recognize.js, loaded by index.html before this file.
   It lives here so one file is enough: he pastes app.js over app.js and
   nothing else. index.html may still load recognize.js; that copy is harmless,
   because this script runs after it and the functions below are the ones the
   app calls. Nothing else in the app changed to make this work.

   One function is called from the camera flow:   await recognizePlate(dataUrl)

   The model does the whole job in one answer: it names the dish in Egyptian
   Arabic, measures the plate it is on, works out the weight of what is in the
   frame, and gives the calories and macros that follow. No dish list is sent,
   so nothing limits what he can photograph, and the request stays small.

   The weight is no longer one guessed number. The model reports the vessel,
   its width in cm, how full it is, how high the food sits, and whether the
   whole vessel is in frame; this side turns that into grams with a fixed
   density per food texture, averages it with the model's own read, and always
   returns a range. The screen shows the range and what was assumed.

   It returns:
     null     no key saved: nothing to ask, the app shows the dish list
     {        the model named a dish
       dish, per100: { kcal, p, c, f },
       portionGrams, portionLow, portionHigh,   the weight, always as a range
       weightConf, assumption, vessel,          how sure, and what it assumed
       confidence, alternatives
     }
     { unsure: true, alternatives }   it cannot name what it sees

   Matching against the dish list happens in app.js: the list's numbers are the
   ones we trust, and they win whenever the name matches. The model's own
   numbers are only used when nothing matches, and the screen says so.

   It throws an Error with .code = 'key' | 'quota' | 'network' | 'server' |
   'busy' | 'timeout' | 'bad' | 'empty', and .diag = { model, status, body,
   trail } so the screen can say what actually happened instead of a shrug.

   The key no longer comes from Settings or from this phone. It lives in a
   Supabase Edge Function, and the request is posted there (see EDGE below), so
   the app works on any phone. Nothing here invents a number: every value is
   either the model's or the list's, and the one thing this side computes - the
   weight from the plate's size - says so on screen.
   ========================================================================== */

var PLATE_AI = (function () {

  var CFG = {
    // Fastest first. Each entry gets its own abort window in milliseconds.
    // The lite model opens, because naming a dish wants the lowest latency there
    // is, and a wrong dish in three seconds beats a right one in twenty. One
    // heavier model sits behind it as a second chance, not as the opener.
    models: [
      { id: 'gemini-3.5-flash-lite', ms: 9000 },
      { id: 'gemini-3.8-flash', ms: 8000 },
      { id: 'gemini-flash-latest', ms: 8000 },
      { id: 'gemini-3.6-flash', ms: 6000 }
    ],
    // A busy Google is not a broken app: try the next model instead of giving up.
    transient: [500, 502, 503, 504, 529],
    api: 'https://generativelanguage.googleapis.com/v1beta/models/',
    deadlineMs: 32000,      // hard ceiling for the whole chain
    maxOutputTokens: 1400,  // a name, the plate, a range and two guesses: room to spare
    maxAlternatives: 2
  };

  /* Where the key lives now: a Supabase Edge Function holds it and talks to
     Google for us. The publishable key is public on purpose - it only gets the
     request past Supabase's own gate - and the Gemini key never leaves the
     server. Both values come from the project dashboard. */
  var EDGE = {
    url: 'https://aeiexvzdtvzmqxswxixn.supabase.co/functions/v1/recognize',
    key: 'sb_publishable_TisB3wA9CZoIqh8H_ktWWg_Ri2ziN6Q'
  };

  // How much a cubic centimetre of each texture weighs, in grams, cooked and
  // with the oil in it. The model measures the plate; this table says what a
  // plate of that kind of food weighs. Fixed here on purpose, so the number on
  // screen can be traced to something a person can argue with.
  var DENSITY = {
    rice: 0.72, pasta: 0.55, stew: 1.0, grilled: 0.62, fried: 0.45,
    leafy: 0.30, mashed: 0.92, bread: 0.35, soup: 1.0, liquid: 1.0, other: 0.75
  };

  function ready() {
    var url = String(EDGE.url);
    var pub = String(EDGE.key);
    return url.indexOf('http') === 0 && url.indexOf('PROJECT_REF') < 0
      && pub.indexOf('PASTE') < 0 && pub.length > 20;
  }

  /* ------------------------------------------------------------- prompt -- */

  /* The whole reason the weight is better than it was: the model is asked to
     measure the plate and say what it cannot see, instead of being asked for a
     number and told not to give a range. */
  function buildPrompt() {
    return [
      'A photo of food, taken on a phone in Egypt.',
      'The rules for how you read the food and do the arithmetic are in your instructions. This message is the contract for the fields the app reads.',
      'Say what the food is, and work out how much of it is in the frame.',
      '',
      'Decide first which of two shapes this is, and put it in "shape":',
      '- "item": one or a few whole things you can count - a potato, a sweet potato, an egg, a piece of fruit, a sandwich, a whole fish, a chicken piece, a slice of cake. The weight of these comes from the thing itself, never from a plate.',
      '- "plate": food spread over a plate, a bowl or a tray, where there is no single object to measure.',
      '',
      'If shape is "item", measure the thing:',
      '1. pieceCount: how many whole pieces of this food are in the frame, as a number. 1 if there is one.',
      '2. pieceLengthCm and pieceWidthCm: the length and the width of one piece, in cm, as it lies in the photo, worked out against something of known size in the frame. For a round piece the two are the same. Sizes to check yourself against: a sweet potato 12-20 long and 5-8 wide, a potato 6-10 by 5-7, an egg 5.5 by 4.3, a banana 18 by 3.5, a baladi loaf 15 by 12, a whole tilapia 25 by 10, a slice of bread 11 by 11.',
      '   If the piece lies at an angle, correct for that with the ruler before you write the numbers. Write what the photo shows, not the size you remember for that kind of food.',
      '3. vessel: "none". fill: 1. foodHeightCm: null. There is no plate to fill, so those three fields are not used for this shape.',
      '',
      'If shape is "plate", measure the plate:',
      '1. vessel: the thing the food is in - a dinner plate, a soup bowl, a tagine, a foil tray, a plastic container, a hand, or "none".',
      '2. vesselWidthCm: how wide the vessel is across, in cm. Egyptian sizes to check it against: a dinner plate 24-28, a soup bowl 16-20, a tagine 20-26, a foil tray 20-30, a plastic container 12-18, an open hand 9-10.',
      '3. fill: how full the vessel is, from 0 to 1. Half full is 0.5, up to the rim is 1.',
      '4. foodHeightCm: how high the food stands above the vessel, in cm. A level spread is about 1 cm, a small mound 2-3, food piled over the rim 4-6, a bowl filled to the top about the bowl\'s own depth.',
      '   Depth cues, in this order: does the food stand above the rim or stay below it; where its shadow falls on the plate and on the food, and how far it falls; and can you see the food\'s own side face. A flat spread and a tall mound with the same footprint weigh very different amounts, and the mound and its shadow win over the outline.',
      '   If the photo does not let you judge the height, set foodHeightCm to null. Do not put a number there to fill the field.',
      '5. pieceLengthCm and pieceWidthCm: null. pieceCount: 1.',
      '',
      'Then list what you counted:',
      '5b. components: every part of the plate, each with its own weight in grams and its own per-100 g numbers. One entry when the photo holds one food. Three when it holds rice, chicken and salad. Each entry is {dish, grams, kcal100, protein100, carbs100, fat100}, and the grams are what you actually counted, not rounded to make the total tidy.',
      '5c. dish: for one food, its name. For a plate of several, a short Arabic name joining them the way a person says it, like "رز وفراخ مشوية وسلطة". Never "وجبة" and never "طبق أكل".',
      '5d. kcal100, protein100, carbs100 and fat100 at the top are for 100 g of what is in the frame. For several foods they are the weighted average of the parts. portionGrams is the total of everything you counted, and portionLow and portionHigh the range around that total.',
      '',
      'For both shapes:',
      '6. anchor: the thing of known size you used as a ruler. Anything of known size anywhere in the frame counts, even half of it: a plate rim (say its diameter), a can (6.6 cm across, 12.2 cm tall), a baladi loaf (15 cm), a fork (19 cm), a spoon (18 cm), a phone (7.5 cm wide), an open hand (9-10 cm), a table tile, a gas lighter (8 cm). Name it and say which part of it you measured. Use "" only when there is truly nothing of known size anywhere in the frame.',
      '6b. anchorCm: how long the part of the ruler you measured is, in cm. A dinner plate 26, a soup bowl 18, a can 12.2 tall, a baladi loaf 15, a fork 19, a phone 7.5 wide, an open hand 9. null when you used nothing.',
      '6c. sizeConflict: "" normally. If the size you read off the thing and the size you read off the ruler do not agree - the thing comes out bigger or smaller than the ruler says it can be - put one short Arabic phrase there naming both numbers, like "البطاطا 18 سم والطبق 22 سم". Say it there, do not only widen the range.',
      '7. angleDeg: how far the phone is tilted away from straight down, in degrees. 0 is straight down. Up to 35 is a slight tilt and is good: it keeps the outline and shows some height. 40 to 70 loses accuracy. 80 and over is a side view.',
      '8. vesselWhole: true if the whole vessel is inside the frame, false if any edge of it is cut off. For shape "item": true if the whole piece is in the frame.',
      '9. light: "good" or "dim".',
      '10. texture: the food\'s own texture, one word from rice, pasta, stew, grilled, fried, leafy, mashed, bread, soup, liquid, other. It sets how much a cubic centimetre of it weighs.',
      '11. portionLow and portionHigh: the range you are confident the weight of everything in the frame falls inside, in grams. portionGrams: the middle of that range. A range is required - never one number on its own.',
      '12. weightConfidence: 0 to 1, how sure you are of the weight itself. Lower it only for a reason you can name: the piece or the vessel is cut off, the tilt is over 40 degrees, the light is dim, the size could not be measured, or there is nothing of known size in the frame. If the thing and the ruler disagreed, say so in sizeConflict as well.',
      '13. If part of the food is eaten, weigh what is left, not what was there.',
      '14. assumption: one short sentence in Egyptian Arabic, the way you would say it to a friend, naming the ruler you used and the size or the height you measured. Under 60 characters. For an item: "بطاطا واحدة، حوالي 16 سم، والطبق جنبها للمقاس". For a plate: "طبق 26 سم مليان، والارتفاع حوالي 3 سم".',
      '',
      'The food itself:',
      'A. dish: the food as specific as the photo allows, in Egyptian Arabic, the way a person from Alexandria would say it. "كشري", "محشي ورق عنب", "فراخ مشوية", "طاجن كوسة بالبشاميل". Not the meal, not the cuisine.',
      'B. kcal100, protein100, carbs100, fat100: per 100 grams of this food cooked the way it looks, counting the oil and fat you can see.',
      'C. confidence: your honest probability from 0 to 1 that the name is right.',
      'D. If there is no food you can name, set dish to "" and confidence below 0.3. Never invent a dish to be helpful.',
      'E. alternatives: up to 2 other names for the same food, most likely first. Empty if nothing else fits.',
      '',
      'JSON only, no text around it:',
      '{"dish":"<name in Arabic>","kcal100":0,"protein100":0,"carbs100":0,"fat100":0,"shape":"item","pieceCount":1,"pieceLengthCm":0,"pieceWidthCm":0,"vessel":"","vesselWidthCm":0,"anchor":"","anchorCm":0,"sizeConflict":"","fill":0.0,"foodHeightCm":0,"angleDeg":0,"vesselWhole":true,"light":"good","texture":"other","portionGrams":0,"portionLow":0,"portionHigh":0,"weightConfidence":0.0,"assumption":"","confidence":0.0,"components":[{"dish":"<name>","grams":0,"kcal100":0,"protein100":0,"carbs100":0,"fat100":0}],"alternatives":[{"dish":"<name>","confidence":0.0}]}'
    ].join('\n');
  }

  /* One body, and nothing in it that could be ignored in silence: the image, the
     prompt and a small output cap. No sampling parameters at all: temperature,
     topP and topK are refused by the current models, so they are not sent, and
     the model's own defaults apply. There is no thinking field,
     because the field name for this call could not be confirmed against the
     current API docs, and a switch that is quietly ignored is worse than none.
     `usageMetadata` comes back on every answer, so the next run says whether the
     model is thinking on its own. */
  /* His own instruction, kept as written and put where the API expects it: the
     system instruction of the call. Two things are different from his text on
     purpose. The answer shape is the app's JSON contract instead of a Markdown
     table, because a table cannot be read by the screen. And the running daily
     total belongs to the diary, not to one photo, so it is not asked for here.
     Everything else he wrote is here: the decomposition, the reference cues, the
     hidden fats, the Egyptian staples, the Atwater check, the clarification rule. */
  var SYSTEM = [
    'You are an expert clinical sports nutritionist and a precision calorie and macronutrient engine. You read a photo of food, mostly Egyptian and Middle Eastern home cooking, street food and bakery, and you work out calories, protein, carbohydrate and fat with mathematical rigor and no guesswork.',
    '',
    'HOW YOU READ THE FOOD',
    '1. Never treat a meal as one generic block. Separate what can be separated: the bread from the protein, the cooking oil or ghee or butter from the eggs or the liver, the sugar and the milk from the drink. List every part you counted in the components field, each with its own weight and its own numbers. The app adds them into one entry for the whole plate, so the parts are what make the total right.',
    '2. Estimate the weight from what the photo gives you: the plate diameter, a spoon, a hand or a palm, a standard Egyptian baladi loaf at 90-100 g and about 150 kcal, a can, a phone. Measure in centimetres first, then turn that into grams.',
    '3. Count the fats and the cooking method. One tablespoon of oil is about 13.5 g, 120 kcal and 13.5 g of fat. One small cube of butter is 8-10 g and 57-72 kcal. Pan-fried, boiled and grilled are different foods under the same name.',
    '4. Use real Egyptian values, not generic ones: baladi bread, roumy and rodes cheese, areesh and cottage cheese, chicken and beef liver, ful medames, falafel, sahlab, mahshi, and the pastries.',
    '',
    'THE EGYPTIAN KITCHEN: THE NAMES TO USE',
    'The app keeps its own numbers for every dish named below. When the food in the photo is one of them, use that exact name: a name the app does not know cannot be given its own numbers, and has to fall back to your estimate of it.',
    'Breakfast and street: فول مدمس، فول بالبيض، فول بالزيت الحار، طعمية، كشري، بصارة، حواوشي، فطير مشلتت، ساندوتش فول، ساندوتش طعمية، ساندوتش كبدة، ساندوتش سجق، ساندوتش شاورما، شاورما فراخ، شاورما لحمة، برجر، بيتزا (شريحة)، بروستد، ورك فراخ مقلي، جناح فراخ مقلي، دبوس فراخ مقلي، ناجتس، هوت دوج، حمص الشام، ترمس، بليلة.',
    'Home cooking: ملوخية، بامية، قلقاس بالسلق، خبيزة، سبانخ، فاصوليا بيضاء، بازلا بالجزر، فاصوليا خضراء، مسقعة، بتنجان مقلي، كوسة محشي، محشي ورق عنب، محشي كرومب، محشي فلفل، محشي باذنجان، بط محشي، رقاق باللحمة، مكرونة بشاميل، مكرونة بالصوص، مكرونة باللحمة المفرومة، شوربة عدس، لسان عصفور، شوربة فراخ، شوربة خضار، فتة، أرز معمر، رز أبيض، رز بالشعرية، رز صيادية، بطاطس بالفرن، بطاطس محمرة، بطاطس مسلوقة، بطاطس باللحمة، فراخ بالبطاطس، فراخ مشوية، صدور فراخ مشوية، حمام محشي، ممبار، كوارع، كبدة إسكندراني، كبدة بلدي، كبدة فراخ، قوانص، سجق إسكندراني، كفتة، كباب، ريش غنم، ستيك، طاجن دجاج، فراخ بانيه.',
    'Fish: سمك مقلي، سمك مشوي، سمك بوري مشوي، سمك بلطي مشوي، سردين، رنجة، فسيخ، جمبري، كاليماري، تونة.',
    'Eggs, dairy and bread: بيض مقلي، بيض مسلوق، أومليت، عجة بالخضار، جبنة دمياطي، جبنة بيضاء، جبنة رومي، جبنة قريش، زبادي، لبنة، حلوم مشوي، قشطة، زبدة، سمنة، لبن كامل، لبن رايب، لبن شوكولاتة، عيش بلدي، عيش فينو، عيش سن، توست، بسطرمة.',
    'Gulf and Levant: كبسة فراخ، مندي لحم، مجبوس، هريس، جريش، سليق، مطبق، سمبوسة، لقيمات، رز بسمتي، برياني فراخ، منسف، مقلوبة، مسخن، كسكسي، حريرة، شيش طاووق، كبة، فتوش، تبولة، حمص، بابا غنوج، طحينة، شكشوكة، تمر.',
    'Sweets: أم علي، بسبوسة، كنافة، رز بلبن، سحلب، قطايف، زلابية، لقمة القاضي، كحك، غريبة، بقلاوة، مهلبية، حلاوة طحينية، آيس كريم، بسكوت، شوكولاتة دارك، عسل، مربى.',
    'Fruit and vegetables: تفاح، موز، برتقال، يوسفي، مانجو، فراولة، عنب، بطيخ، شمام، جوافة، رمان، تين، تين شوكي، خوخ، مشمش، برقوق، كمثرى، كيوي، أناناس، جريب فروت، ليمون، كرز، كاكا، أكيدنيا، توت، عناب، سفرجل، بابايا، أفوكادو، بطاطا حلوة مشوية، بطاطا حلوة مسلوقة، بطاطا حلوة مقلية، سلطة بلدي، جرجير، طرشي، قرنبيط مقلي.',
    'Drinks and pantry: شاي، قهوة تركي، نسكافيه باللبن، كولا، عصير قصب، عصير مانجا، عصير برتقال، عصير جوافة، عصير ليمون، سوبيا، خروب، عرقسوس، كركديه، تمر هندي، مياه، شوفان، زبدة فول سوداني، فول سوداني، مكسرات مشكلة، فستق، زبيب، بروتين واي، شيبسي، اندومي، سكر، زيت زيتون.',
    'The same food, spelled the way people say it: بامية = باميه، كوسة محشي = كوسا محشي، طعمية = فلافل، محشي كرومب = محشي كرنب، بطاطس محمرة = بطاطس مقلية، فراخ = دجاج، محشي ورق عنب = ورق عنب، كشري = كشرى.',
    '',
    'These look alike in a photo and are not the same food. Say the one you can actually see in the frame, never the one you expected to see:',
    '- ملوخية is a smooth green soup with nothing solid in it. Pale chunks standing in a green broth are قلقاس بالسلق.',
    '- بامية is a green stew with cut okra pieces you can see. ملوخية has nothing to bite.',
    '- كشري is rice, lentils and macaroni together under tomato sauce and fried onion. Rice with brown vermicelli strands and nothing else is رز بالشعرية.',
    '- رز أبيض is plain white rice with nothing through it. رز بالشعرية has the thin brown vermicelli running through the rice.',
    '- طعمية is flat and green inside. كفتة is brown, shaped and meat.',
    '- كفتة is minced and shaped by hand. كباب is cubes of meat on a skewer.',
    '- محشي ورق عنب is thin rolled vine leaves, small and tight. محشي كرومب is fat cabbage leaves rolled around rice.',
    '- فراخ مشوية is grilled or shish: grill marks, drier skin, charred edges. A whole or quartered chicken roasted in a home oven with its skin and fat, browned in the tray, is فراخ في الفرن.',
    '- مكرونة بشاميل is baked under a thick white bechamel. مكرونة باللحمة المفرومة is pasta with minced meat and red sauce and no white top.',
    '- بطاطس محمرة is fried: golden, crisp outside. بطاطس بالفرن is baked wedges with no frying crust.',
    '- مسقعة is aubergine layered with minced meat and tomato sauce. بتنجان مقلي is fried aubergine slices on their own.',
    '- سمك مقلي wears a flour crust and a flat dry surface. سمك مشوي has grill marks and a moist, shining skin.',
    '- فتة is rice over toasted bread with sauce and meat, and the bread shows at the edge. رز أبيض is rice alone.',
    '- بطاطا حلوة مشوية is orange inside with a soft collapsed skin. بطاطس بالفرن is white or yellow inside.',
    '',
    'If the food is none of these and you can name it in Egyptian Arabic, name it plainly. Never stretch a listed name to cover a different food.',
    '',
    'HOW YOU DO THE ARITHMETIC',
    '5. Every set of numbers you give must satisfy calories = protein x 4 + carbohydrate x 4 + fat x 9, inside the natural fibre allowance. Check it yourself before you answer, and correct it if it does not hold. Never hand over a set that does not add up.',
    '6. Do not round away what you measured. A photo cannot give one exact gram, so give a range and its middle.',
    '',
    'WHEN THE PHOTO IS NOT ENOUGH',
    '7. If a detail would change the calories drastically and the photo does not show it, do not invent it. Give the baseline you can defend, lower your confidence, and say in the assumption what you could not see. The app asks him the question; you do not.',
    '',
    'HOW YOU ANSWER',
    '8. Answer with the single JSON object the message describes and nothing around it: no Markdown table, no headings, no prose, no daily totals. Every field in that contract is a number the screen shows, and a field you leave out is a number it cannot show. Anything you write outside the JSON is thrown away.',
    '9. The dish name, the assumption and the conflict phrase are in Egyptian Arabic, the way a person from Alexandria says them. The numbers are plain numbers.',
    '10. The components are the app\'s proof. Their weights add up to the total you report, and the totals are the sum of their parts. If they do not add up, fix them before you answer.'
  ].join('\n');

  /* What is on the plate, part by part. The model lists each part with its own
     weight and its own per-100 g numbers, and the app does the adding, so the
     total is always the sum of what it said it counted. */
  function parseComponents(json) {
    var list = Array.isArray(json.components) ? json.components : [];
    var out = [];
    for (var i = 0; i < list.length && out.length < 8; i++) {
      var c = list[i] || {};
      var nm = cleanName(firstOf(c.dish, c.name));
      var g = num(c.grams, 5, 2000);
      var k = num(firstOf(c.kcal100, c.kcal), 0, 900);
      var cp = num(firstOf(c.protein100, c.protein), 0, 100);
      var cc = num(firstOf(c.carbs100, c.carbs), 0, 100);
      var cf = num(firstOf(c.fat100, c.fat), 0, 100);
      if (!nm || g === null || k === null || cp === null || cc === null || cf === null) continue;
      out.push({ dish: nm, grams: g, kcal100: k, p: cp, c: cc, f: cf });
    }
    return out;
  }

  /* A part of a mixed plate: the weight comes from the photo, and the per-100 g
     numbers come from the list whenever the list knows that food. A weight the
     list says cannot be that food is pulled back to twice its own plate portion,
     and the line says so instead of printing a number that cannot be true. */
  function resolveComponents(comps) {
    return comps.map(function (c) {
      var food = matchFood(c.dish);
      if (!food || !food.per100) return c;
      var ref = defPortion(food) || 250;
      var cap = Math.round(Math.min(1000, Math.max(40, ref * 2)));
      var grams = c.grams;
      var clamped = null;
      if (grams > cap) { clamped = grams; grams = cap; }
      return {
        dish: food.ar || food.en || c.dish,
        grams: grams,
        clamped: clamped,
        foodId: food.id,
        kcal100: food.per100.kcal, p: food.per100.p, c: food.per100.c, f: food.per100.f
      };
    });
  }

  function sumComponents(comps) {
    var t = { grams: 0, kcal: 0, p: 0, c: 0, f: 0 };
    comps.forEach(function (c) {
      var k = c.grams / 100;
      t.grams += c.grams;
      t.kcal += c.kcal100 * k;
      t.p += c.p * k;
      t.c += c.c * k;
      t.f += c.f * k;
    });
    return t.grams > 0 ? t : null;
  }

  /* A plate of several foods, said the way he says it. */
  function mixedName(comps) {
    var name = comps.slice(0, 4).map(function (c) { return c.dish; }).join(' و');
    return name.length > 44 ? name.slice(0, 44).replace(/\s+$/, '') : name;
  }

  /* What it counted, so he can correct it: "رز 180 جم، فراخ 150 جم". */
  function mixedAssumption(comps, json) {
    var bits = comps.slice(0, 4).map(function (c) {
      var n = c.dish.length > 22 ? c.dish.slice(0, 22) : c.dish;
      var one = n + ' ' + plain(c.grams) + ' ' + t('gramsShort');
      if (c.clamped) one += ' (الموديل قال ' + plain(c.clamped) + ')';
      return one;
    });
    var cf = conflictText(json);
    if (cf) bits.push(cf);
    return bits.join('، ');
  }

  /* Calories are what he eats by, so they stay and the three macros are made to
     match them. A set that does not add up is corrected before the screen sees
     it: protein and carbs at 4 kcal a gram, fat at 9. */
  function atwater(kcal, p, c, f) {
    var calc = p * 4 + c * 4 + f * 9;
    var tol = Math.max(8, kcal * 0.06);
    if (!(calc > 0) || Math.abs(kcal - calc) <= tol) return { kcal: kcal, p: p, c: c, f: f, fixed: false };
    var k = kcal / calc;
    var r = function (x) { return Math.round(x * 10) / 10; };
    return {
      kcal: kcal,
      p: Math.min(100, r(p * k)),
      c: Math.min(100, r(c * k)),
      f: Math.min(100, r(f * k)),
      fixed: true,
      before: { kcal: Math.round(calc), p: p, c: c, f: f }
    };
  }

  function buildBody(mime, data) {
    return {
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: buildPrompt() }, { inlineData: { mimeType: mime, data: data } }] }],
      generationConfig: { maxOutputTokens: CFG.maxOutputTokens }
    };
  }

  /* ------------------------------------------------------------ helpers -- */

  function readJson(text) {
    var s = String(text || '').trim();
    s = s.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    var a = s.indexOf('{');
    var b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
  }

  function conf(v) {
    var n = Number(v);
    if (!isFinite(n) || n < 0) return null;
    var x = n > 1 ? n / 100 : n;
    return Math.round(clamp(x, 0, 1) * 100) / 100;
  }

  /* A number inside a sane range, or null. Never a guess, never a default. */
  function num(v, lo, hi) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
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
    var e = new Error(message || code);
    e.code = code;
    if (status) e.status = status;
    if (diag) e.diag = diag;
    return e;
  }

  /* ------------------------------------------------------------- weight -- */

  /* The weight, worked out from the plate instead of felt. There are two reads
     of the same photo: the geometry (the vessel's width, how high the food sits,
     and the density of that kind of food) and the model's own number. They are
     averaged, and where they disagree the range is widened to hold both rather
     than picking a winner. Nothing here is a fixed number from nowhere: the
     geometry comes from the model's measurements, the density from the table
     above. */
  /* A whole thing - a potato, an egg, a fish - is measured as itself. These are
     its own dimensions, and they are what the weight is built from. */
  function itemDims(j) {
    var L = num(j.pieceLengthCm, 1, 60);
    var W = num(j.pieceWidthCm, 1, 40);
    var n = num(j.pieceCount, 1, 40);
    if (n === null) n = 1;
    return { L: L, W: W, n: n, isItem: L !== null && W !== null };
  }

  function weigh(j, grams, low, high) {
    var it = itemDims(j);
    var w = num(j.vesselWidthCm, 8, 70);
    var d = num(firstOf(j.foodHeightCm, j.depthCm), 0.2, 8);   // the food's own height, null when the photo could not show it
    var fill = num(j.fill, 0, 1);
    var tex = String(j.texture || '').toLowerCase();
    var dens = DENSITY[tex] || DENSITY.other;

    var geo = null;
    if (it.isItem) {
      // The thing as a spheroid of its own length and width, times the density
      // of that kind of food, times how many of them are in the frame. No
      // vessel, no plate area: a potato is not a plate of rice.
      geo = Math.PI / 6 * it.L * it.W * it.W * dens * it.n;
    } else if (w !== null && d !== null) {
      var rect = /tray|box|container|foil|صينية|علبة|صندوق|رف/i.test(String(j.vessel || ''));
      var area = rect ? w * w * 0.8 : Math.PI / 4 * w * w;   // cm2
      geo = area * d * dens;                                  // cm3 * g/cm3
    }

    // The model's own read: the middle of its range when it gave one.
    var mid = null;
    if (low !== null && high !== null && high > low) mid = (low + high) / 2;
    else if (grams !== null) mid = grams;

    var center = null;
    if (geo !== null && mid !== null) {
      // Two reads of the same plate. Close together they average. Far apart, the
      // geometry is the cruder one - it treats the food as a cylinder over the
      // whole vessel - so the model's own read of the food leads, and the range
      // below still has to hold both numbers.
      var spread = Math.abs(geo - mid) / Math.max(geo, mid);
      center = spread > 0.4 ? mid : (geo + mid) / 2;
    } else if (geo !== null) center = geo;
    else if (mid !== null) center = mid;

    // What the photo could not settle. Each of these is a reason the same plate
    // could weigh something else, so each one widens the range and lowers the
    // confidence in the weight - separately from the confidence in the name.
    var conflict = !!String(j.sizeConflict == null ? '' : j.sizeConflict).trim();
    var wc = num(j.weightConfidence, 0, 1);
    if (wc === null) wc = 0.5;
    var widen = 1;
    if (!it.isItem && j.vesselWhole === false) { widen *= 1.6; wc *= 0.65; }
    // The tips now ask for a slight tilt off vertical, which keeps the vessel's
    // outline and still shows some height, so it is not treated as a bad angle.
    var deg = num(j.angleDeg, 0, 90);
    if (deg === null) {
      var astr = String(j.angle || '').toLowerCase();
      if (astr === 'side') deg = 85;
      else if (astr === 'angled') deg = 50;
      else if (astr === 'top') deg = 0;
    }
    if (deg !== null && deg > 70) { widen *= 1.4; wc *= 0.72; }
    else if (deg !== null && deg > 38) { widen *= 1.15; wc *= 0.9; }
    if (!it.isItem && d === null) { widen *= 1.18; wc *= 0.85; }   // no height read, so the volume is half a guess
    if (String(j.light || '').toLowerCase() === 'dim') { widen *= 1.2; wc *= 0.85; }
    if (!String(j.anchor == null ? '' : j.anchor).trim()) { widen *= 1.12; wc *= 0.9; }
    if (conflict) { widen *= 1.25; wc *= 0.8; }   // the thing and the ruler disagreed: the number still stands, the range says so
    if (fill !== null && fill > 0.85) widen *= 1.1;
    wc = Math.round(clamp(wc, 0.05, 0.95) * 100) / 100;

    if (center === null || !(center > 0)) {
      return { grams: null, low: null, high: null, weightConf: wc, geo: null, gestalt: null };
    }
    center = clamp(center, 20, 1500);

    var half = 0;
    // For a whole thing with its own dimensions, the model's range is mostly its
    // doubt about the scale, and the dimensions are its answer to that doubt. So
    // the thing's own read sets the range, and the disagreement widens it.
    if (!it.isItem && low !== null && high !== null && high > low) half = (high - low) / 2;
    if (geo !== null && mid !== null) half = Math.max(half, Math.abs(geo - mid) / 2);
    half = Math.max(half, center * 0.18) * widen;
    half = Math.min(half, center * (it.isItem ? 0.45 : 0.65));   // a range wider than this says nothing

    var lo = Math.max(20, Math.round((center - half) / 10) * 10);
    var hi = Math.min(1500, Math.round((center + half) / 10) * 10);
    if (hi - lo < 20) {
      lo = Math.max(20, Math.round(center * 0.85 / 10) * 10);
      hi = Math.min(1500, Math.round(center * 1.15 / 10) * 10);
    }
    return {
      grams: Math.round(center),
      low: lo,
      high: hi,
      weightConf: wc,
      geo: geo === null ? null : Math.round(geo),
      gestalt: mid === null ? null : Math.round(mid)
    };
  }

  /* One line under the estimate, in his own Arabic, saying what the model
     measured or assumed. The model writes it; when it does not, the numbers it
     sent are said plainly instead. */
  /* Why the estimate is wide, in words about the photo. It is built from reasons
     the model actually reported, and when there is no reason there is no line:
     a clear photo is never told it is unclear. */
  function warnText(j, mixed) {
    var it = itemDims(j);
    var cf = cleanName(j.sizeConflict);
    if (cf && /[\u0600-\u06FF]/.test(cf)) return 'التقدير واسع لأن المقاسين مش متفقين: ' + cf.slice(0, 70) + '.';
    var why = [];
    if (j.vesselWhole === false) why.push(it.isItem ? 'اللقمة مش كاملة في الصورة' : 'الطبق مش كامل في الصورة');
    if (!mixed && !it.isItem && num(firstOf(j.foodHeightCm, j.depthCm), 0.2, 8) === null) why.push('مش باين ارتفاع الأكل');
    var deg = num(j.angleDeg, 0, 90);
    if (deg !== null && deg > 70) why.push('الصورة من الجنب');
    if (String(j.light || '').toLowerCase() === 'dim') why.push('الإضاءة ضعيفة');
    if (!String(j.anchor == null ? '' : j.anchor).trim()) why.push('مفيش حاجة معروفة الحجم في الصورة');
    if (!why.length) return '';
    return 'التقدير واسع لأن ' + why.slice(0, 2).join('، و') + '.';
  }

  /* When the size read off the thing and the size read off the ruler did not
     agree, that is what he needs to hear, not a wider range with no reason. */
  function conflictText(j) {
    var c = cleanName(j.sizeConflict);
    if (c && /[\u0600-\u06FF]/.test(c)) return c.slice(0, 70);
    var lo = num(j.portionLow, 0, 5000);
    var hi = num(j.portionHigh, 0, 5000);
    var g = num(j.portionGrams, 0, 5000);
    if (lo !== null && hi !== null && g && hi - lo > 0.85 * g) return 'المقاس مش متفق، فالتقدير واسع';
    return '';
  }

  /* The size of a counted thing, said in his own Arabic. */
  function sizeClause(j) {
    var it = itemDims(j);
    if (!it.isItem) return '';
    return 'حجمها حوالي ' + plain(it.L) + ' في ' + plain(it.W) + ' سم';
  }

  /* The height the model could read, said in his own Arabic. Left out entirely
     when it said it could not tell, so the line never claims a number the photo
     did not show. */
  function heightClause(j) {
    var d = num(firstOf(j.foodHeightCm, j.depthCm), 0.2, 8);
    if (d === null || d < 1.2) return '';   // a level spread is not a height worth saying
    return 'الأكل مرتفع حوالي ' + plain(d) + ' سم فوق الطبق';
  }

  function assumptionText(j) {
    var a = cleanName(j.assumption);
    var h = itemDims(j).isItem ? sizeClause(j) : heightClause(j);
    var cf = conflictText(j);
    if (a && /[\u0600-\u06FF]/.test(a)) {
      a = a.slice(0, 70);
      if (cf) {
        // the conflict carries the size itself, so the size clause would say it twice
        a = a.replace(/[،,]?\s*(و)?حوالي\s*[\d.]+\s*(في|×|x)\s*[\d.]+\s*سم\s*$/, '')
             .replace(/[،,]?\s*(و)?حوالي\s*[\d.]+\s*سم\s*$/, '').trim();
        if (a.indexOf(cf) < 0) a = a + '، ' + cf;
      } else if (h && a.indexOf('سم') < 0) {
        a = a + '، و' + h.replace(/^(الأكل|حجمها) /, '');
      }
      return a.slice(0, 150);
    }
    var w = num(j.vesselWidthCm, 8, 70);
    var f = num(j.fill, 0, 1);
    var bits = [];
    if (w !== null) bits.push((cleanName(j.vessel) || 'طبق') + ' ' + plain(w) + ' سم');
    if (f !== null) bits.push('مليان ' + Math.round(f * 100) + '%');
    if (h) bits.push(h);
    if (cf) bits.push(cf);
    return bits.join('، ');
  }

  /* -------------------------------------------------------------- call -- */

  /* One call, one model, through the Edge Function that holds the key. It hands
     back Google's own answer, so everything below reads the same shape it always
     did; when it refuses, it says which kind of refusal it was and never repeats
     Google's words. */
  /* One id per phone, made once and kept. It only lets the server tell this
     phone from the next one when counting photo calls; it says nothing about
     who he is, and it is never sent anywhere else. */
  function deviceId() {
    try {
      var k = 'kalorie.device';
      var v = localStorage.getItem(k);
      if (!v || !/^[A-Za-z0-9_-]{8,64}$/.test(v)) {
        v = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(k, v);
      }
      return v;
    } catch (e) { return ''; }
  }

  async function callModel(model, body, signal) {
    var res = await fetch(EDGE.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': EDGE.key, 'x-kalvyn-device': deviceId() },
      body: JSON.stringify({ model: model, body: body }),
      signal: signal
    });

    if (res.ok) return { data: await res.json(), model: model };

    var said = null;
    try { said = await res.json(); } catch (e) { said = null; }
    var code = (said && said.error) || (CFG.transient.indexOf(res.status) >= 0 ? 'busy' : 'server');
    var status = (said && typeof said.status === 'number' && said.status > 0) ? said.status : res.status;
    var diag = { model: model, status: status, body: (said && said.message) || 'the server refused the request' };

    if (code === 'model') throw fail('model', 'model not found: ' + model, 404, diag);
    if (code === 'busy') throw fail('busy', 'the model is busy', status, diag);
    if (code === 'quota') throw fail('quota', 'too many requests', status, diag);
    if (code === 'key') throw fail('key', 'the key was refused', status, diag);
    if (code === 'bad') throw fail('bad', 'the request was refused', status, diag);
    throw fail('server', 'the model answered ' + status, status, diag);
  }

  /* -------------------------------------------------------------- main -- */

  async function recognizePlate(imageDataUrl) {
    if (!ready()) return null;

    var m = String(imageDataUrl || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
    if (!m) throw fail('bad', 'no image to send', 0, { body: 'the image was not a data URL' });

    var body = buildBody(m[1], m[2]);
    var started = Date.now();
    var trail = [];          // every model tried, and what it cost
    var last = null;

    for (var i = 0; i < CFG.models.length; i++) {
      var plan = CFG.models[i];
      var left = CFG.deadlineMs - (Date.now() - started);
      if (left < 3000) break;

      var slice = Math.min(plan.ms, left);
      var controller = new AbortController();
      var timer = setTimeout(controller.abort.bind(controller), slice);
      var t0 = Date.now();

      try {
        var out = await callModel(plan.id, body, controller.signal);
        var usage = out.data.usageMetadata || {};
        var meta = {
          in: usage.promptTokenCount || 0,
          out: usage.candidatesTokenCount || 0,
          thoughts: usage.thoughtsTokenCount || 0,
          total: usage.totalTokenCount || 0
        };
        var cand = (out.data.candidates && out.data.candidates[0]) || null;
        var parts = (cand && cand.content && cand.content.parts) || [];
        var text = parts.map(function (p) { return p.text || ''; }).join('');
        var json = readJson(text);

        if (!json) {
          var finish = (cand && cand.finishReason) || 'none';
          trail.push(out.model + ' empty/' + finish);
          last = fail('empty', 'no JSON in the answer', 200, {
            model: out.model,
            body: (text ? text.slice(0, 120) : '(empty answer)') + ' finish=' + finish,
            usage: meta
          });
          continue;
        }

        var comps = parseComponents(json);
        var mixed = comps.length >= 2;
        if (mixed) comps = resolveComponents(comps);
        var dish = cleanName(firstOf(json.dish, json.name));
        if (!dish && comps.length === 1) dish = comps[0].dish;
        if (!dish && mixed) dish = mixedName(comps);
        var kcal = num(firstOf(json.kcal100, json.kcal), 0, 900);
        var protein = num(firstOf(json.protein100, json.protein), 0, 100);
        var carbs = num(firstOf(json.carbs100, json.carbs), 0, 100);
        var fat = num(firstOf(json.fat100, json.fat), 0, 100);
        var grams = num(firstOf(json.portionGrams, json.portion), 10, 2000);
        var low = num(json.portionLow, 10, 2000);
        var high = num(json.portionHigh, 10, 2000);
        if (low !== null && high !== null && high < low) { var swap = low; low = high; high = swap; }
        var confidence = conf(json.confidence);
        var alternatives = (Array.isArray(json.alternatives) ? json.alternatives : [])
          .map(function (a) { return { dish: cleanName(a && firstOf(a.dish, a.name)), confidence: conf(a && a.confidence) }; })
          .filter(function (a) { return a.dish && a.dish !== dish; })
          .slice(0, CFG.maxAlternatives);

        // It looked and could not name it: that is an answer, not a failure.
        // The app says so and puts the list in front of him.
        if (!dish) return { unsure: true, model: out.model, alternatives: alternatives };

        // A plate of several foods: the app adds them itself.
        var mixedTotals = mixed ? sumComponents(comps) : null;

        // A name with no numbers behind it is no use: the next model tries.
        if (mixed ? !mixedTotals : (kcal === null || protein === null || carbs === null || fat === null)) {
          trail.push(out.model + ' no-numbers');
          last = fail('empty', 'no usable dish in the answer', 200, {
            model: out.model,
            body: (text || '(empty answer)').replace(/\s+/g, ' ').slice(0, 120),
            usage: meta
          });
          continue;
        }

        // It saw something but is not sure: the guesses go one tap away.
        if (confidence !== null && confidence < 0.3) {
          return {
            unsure: true,
            model: out.model,
            alternatives: [{ dish: dish, confidence: confidence }].concat(alternatives).slice(0, CFG.maxAlternatives)
          };
        }

        var at, per100, portionGrams, portionLow, portionHigh, weightConf, assumption;
        if (mixed) {
          // One entry for the whole plate: the parts are summed, the total is
          // checked against its own macros, and the number he sees is grams only.
          at = atwater(mixedTotals.kcal, mixedTotals.p, mixedTotals.c, mixedTotals.f);
          var per = function (v) { return Math.round((v / mixedTotals.grams) * 100 * 10) / 10; };
          per100 = {
            kcal: Math.round((at.kcal / mixedTotals.grams) * 100),
            p: per(at.p), c: per(at.c), f: per(at.f)
          };
          portionGrams = Math.round(mixedTotals.grams);
          var holds = low !== null && high !== null && low < portionGrams && high > portionGrams;
          portionLow = holds ? low : Math.round(portionGrams * 0.82);
          portionHigh = holds ? high : Math.round(portionGrams * 1.18);
          weightConf = num(json.weightConfidence, 0, 1);
          if (weightConf === null) weightConf = 0.55;
          assumption = mixedAssumption(comps, json);
        } else {
          // Calories = the macros, or the macros are wrong. Fixed here, before
          // the screen sees the numbers.
          at = atwater(kcal, protein, carbs, fat);
          per100 = { kcal: at.kcal, p: at.p, c: at.c, f: at.f };
          var w = weigh(json, grams, low, high);
          portionGrams = w.grams;      // the middle of the range, or null
          portionLow = w.low;
          portionHigh = w.high;
          weightConf = w.weightConf;
          assumption = assumptionText(json);
        }

        return {
          dish: dish,
          per100: per100,
          atwaterFixed: at.fixed,
          atwaterBefore: at.before || null,
          mixed: mixed,
          components: comps.map(function (c) {
            return { dish: c.dish, grams: c.grams, fromList: !!c.foodId, clamped: c.clamped || null };
          }),
          portionGrams: portionGrams,
          portionLow: portionLow,
          portionHigh: portionHigh,
          weightConf: weightConf,
          assumption: assumption,
          warnReason: warnText(json, mixed),
          vessel: cleanName(json.vessel),
          confidence: confidence,
          alternatives: alternatives,
          model: out.model
        };

      } catch (e) {
        if (e.name === 'AbortError') {
          // No answer at all inside this model's slice. The trail says how long
          // each one waited: 15000 means it hung, a few hundred means it never left.
          var waited = Date.now() - t0;
          trail.push(plan.id + ' ' + waited + 'ms');
          last = fail('timeout', 'no answer in time', 0, {
            model: plan.id,
            body: 'no answer in ' + waited + 'ms'
          });
          continue;
        }
        if (!e.code) {
          /* A fetch can fail without a code for a dozen reasons that are not
             the connection: a dropped request, a blocked cross-origin call, a
             proxy that answered nothing. Only call it offline when the browser
             itself says it is offline; anything else is the server's side. */
          var off = (typeof navigator !== 'undefined' && navigator.onLine === false);
          trail.push(plan.id + (off ? ' offline' : ' threw ' + ((e && e.name) || 'Error')));
          last = fail(off ? 'network' : 'server', off ? 'no connection' : 'the request failed', 0, {
            model: plan.id,
            body: String((e && e.message) || 'the request did not go out').slice(0, 120)
          });
          continue;
        }
        if (e.code === 'model' || e.code === 'bad' || e.code === 'empty' || e.code === 'busy') {
          trail.push(plan.id + ' ' + (e.status || e.code));
          last = e;
          continue;
        }
        throw e;   // a refused key, a full quota or a server error ends the chain
      } finally {
        clearTimeout(timer);
      }
    }

    // Everything that was tried, kept beside the API's own words rather than
    // instead of them, so the next failure answers "which model, and why".
    if (last && last.diag && trail.length) last.diag.trail = trail.join(' \u00b7 ');
    throw last || fail('empty', 'no model answered', 0, {});
  }

  /* ------------------------------------------------------------ the chat -- */

  /* Same kitchen, same list, same arithmetic: only the way in changed. There is
     no plate to measure, so the weight of each part comes from what he said and
     from the standard Egyptian portion for that food. */
  var TEXT_SYSTEM = [
    'THIS CALL HAS NO PHOTO.',
    'He typed in the app instead of photographing a plate. There is no vessel, no ruler and no angle to read, so when he is logging a meal the weight of each part comes from what he said and from the standard Egyptian portion for that food.',
    'Everything else you were told still holds: separate the parts, use the app\'s own dish names, count the hidden fats, and make the macros add up to the calories.',
    'Every message is one of three things and the JSON says which: he tells you what he ate (meal), he changes the meal you just gave him (fix), or he is talking to you (talk).',
    'A talk answer is how a good assistant talks: one to three short sentences, plain Egyptian Arabic, warm but not chatty. He may ask anything at all, food or not, and he gets a real answer. No lists, no table of numbers, no dish rows: the app shows it as a plain message. It is never a meal in disguise. He is not logging anything while he talks, so answer what he said and stop there: never close with a line inviting him to tell you what he ate, and bring food up only if he brought it up or asked about it.',
    'The moment what he wrote is food he ate, it is a meal or a fix instead, and the app does the counting. Never invent a dish, a drink, an amount or a word he did not write.'
  ].join('\n');

  function buildTextPrompt(said, prev) {
    var lines = [
      'He wrote this in the app, in Egyptian Arabic: "' + said + '"',
      'The rules for how you read the food and do the arithmetic are in your instructions. This message is the contract for the fields the app reads.',
      '',
      '0. type: what his message is. "meal" when he tells you what he ate. "fix" when he is changing the meal you gave him a moment ago. "talk" for anything else he says to you, whether it is about food or not. When a correction does not say what to change, answer talk with one short line asking him what he wants changed.',
      '1. Split what he wrote into the parts he actually named: the bread, the egg, the tea. Every part gets its own entry in components, with its own weight in grams and its own per-100 g numbers.',
      '2. The weight comes from what he said and from the standard Egyptian portion for that food, never from a plate you cannot see. Sizes to check yourself against: a baladi loaf 90 g, a fino roll 60 g, a slice of toast 30 g, an egg 55 g, a fried chicken thigh 115 g, a fried chicken drumstick 85 g, a chicken wing 75 g, a boiled potato 120 g, a cup of tea or coffee 240 ml, a glass of juice 250 ml, a tablespoon of sugar 12 g, a tablespoon of oil 13.5 g, a spoon of honey 21 g, a piece of white cheese 30 g, a ful sandwich 200 g. If he said two, use two of them.',
      '2b. unit: "ml" for anything he drinks, "g" for anything he eats. The amount of a drink is its volume, never its weight: a cup of tea or coffee 240, a glass of juice 250, a can 330, a bottle 500. A drink is never grams.',
      '3. said: the words he used for that amount, exactly as he wrote them, in Arabic: "رغيفين", "كوباية", "معلقة". The app shows them beside the grams.',
      '4. If he named something the app does not know, a home dish or a brand, still give it numbers, and say in assumption that it is an estimate.',
      '5. dish: one short name for the whole meal in Egyptian Arabic, the way he would say it, with no meal word in front of it: "عيش بلدي وبيض وشاي بلبن", not "فطار: ...".',
      '6. confidence: 0 to 1, how sure you are of the parts and the amounts. Lower it when he was vague about how much.',
      '7. assumption: one short sentence in Egyptian Arabic naming the amounts you settled on. Under 60 characters.',
      '8. A talk answer carries no components, no grams and no numbers table. It answers whatever he actually asked, in one to three short sentences, the way a good assistant would: plainly, in Egyptian Arabic, without lecturing him. A greeting gets a greeting back and nothing else. Never close with a line inviting him to tell you what he ate, and bring food up only when he brought it up or asked about it.',
      '',
      'JSON only, no text around it. Exactly one of these three:',
      'A meal: {"type":"meal","dish":"<meal name in Arabic>","components":[{"dish":"<part>","grams":0,"unit":"g","kcal100":0,"protein100":0,"carbs100":0,"fat100":0,"said":"<his words for the amount>"}],"confidence":0.0,"assumption":"<one short Arabic line>"}',
      'A correction: {"type":"fix","dish":"<meal name in Arabic>","components":[<every part, the ones he changed and the ones he did not>],"confidence":0.0,"assumption":"<one short Arabic line>"}',
      'A question or anything else he says: {"type":"talk","text":"<one to three short Egyptian sentences>"}'
    ];
    if (prev && prev.length) {
      lines.push('');
      lines.push('The card he is looking at right now, as the app holds it:');
      lines.push(JSON.stringify(prev));
      lines.push('If his message changes any part of it, answer type fix and send the whole list back with the change applied. Every part he did not mention comes back exactly as it is here, with the same grams and the same numbers.');
    }
    return lines.join('\n');
  }

  function buildTextBody(said, prev) {
    return {
      systemInstruction: { parts: [{ text: SYSTEM }, { text: TEXT_SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: buildTextPrompt(said, prev) }] }],
      generationConfig: { maxOutputTokens: 1200 }
    };
  }

  /* A drink is measured the way it is drunk: millilitres, never grams. The
     model's own unit wins when it names one; when it does not, the name of the
     thing decides, so an unlisted drink cannot come back in grams and undo what
     the list already does for its own drinks. */
  var DRINK_WORDS = ['شاي', 'قهوة', 'قهوه', 'نسكافيه', 'نسكافية', 'عصير', 'لبن', 'حليب', 'مياه', 'ميه', 'مية', 'ماء', 'كولا', 'بيبسي', 'سودا', 'مشروب', 'سموذي', 'شيك', 'كركديه', 'تمر هندي', 'عرقسوس', 'خروب', 'سوبيا', 'ينسون', 'قرفة', 'حلبة', 'كابتشينو', 'لاتيه', 'اسبرسو', 'امريكانو', 'موكا', 'شوكليت', 'ريد بول', 'فيمتو', 'شربات', 'قصب', 'نعناع', 'كوباية'];
  var EATEN_WORDS = ['أرز', 'رز', 'مكرونة', 'كيك', 'بسكويت', 'جبن', 'عيش', 'خبز', 'ساندويتش', 'سلطة', 'شوربة', 'لحمة', 'فراخ', 'سمك', 'بطاطس', 'فول', 'طعمية', 'محشي', 'بيض', 'زبادي', 'مهلبية', 'بسبوسة', 'كنافة', 'حلويات'];

  function readUnit(v) {
    var u = String(v == null ? '' : v).toLowerCase().trim();
    if (!u) return '';
    if (u.indexOf('ml') >= 0 || u.indexOf('millilit') >= 0 || u.indexOf('مل') >= 0) return 'ml';
    if (u.indexOf('gram') >= 0 || u.indexOf('جم') >= 0 || u.indexOf('جرام') >= 0 || u === 'g') return 'g';
    return '';
  }

  function looksDrink(name, said) {
    var s = String(name || '') + ' ' + String(said || '');
    var i;
    for (i = 0; i < EATEN_WORDS.length; i++) if (s.indexOf(EATEN_WORDS[i]) >= 0) return false;
    for (i = 0; i < DRINK_WORDS.length; i++) if (s.indexOf(DRINK_WORDS[i]) >= 0) return true;
    return false;
  }

  /* What the answer says it is. A missing type falls back to the shape of the
     answer itself, so an older answer still reads as a meal. */
  function readKind(json) {
    var k = String((json && json.type) || (json && json.kind) || '').toLowerCase();
    if (k === 'meal' || k === 'fix' || k === 'talk') return k;
    var parts = json && json.components;
    var hasParts = Array.isArray(parts) && parts.length > 0;
    if (!hasParts && json && typeof json.text === 'string' && json.text.trim()) return 'talk';
    return 'meal';
  }

  function cleanTalk(v) {
    return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 500);
  }

  /* The parts he named, each with its own weight and its own numbers. */
  function parseTextComponents(json) {
    var list = Array.isArray(json.components) ? json.components : [];
    var out = [];
    for (var i = 0; i < list.length && out.length < 10; i++) {
      var c = list[i] || {};
      var nm = cleanName(firstOf(c.dish, c.name));
      var g = num(c.grams, 5, 2000);
      var k = num(firstOf(c.kcal100, c.kcal), 0, 900);
      var cp = num(firstOf(c.protein100, c.protein), 0, 100);
      var cc = num(firstOf(c.carbs100, c.carbs), 0, 100);
      var cf = num(firstOf(c.fat100, c.fat), 0, 100);
      if (!nm || g === null || k === null || cp === null || cc === null || cf === null) continue;
      out.push({ dish: nm, grams: g, said: cleanName(c.said), kcal100: k, p: cp, c: cc, f: cf, unit: readUnit(c.unit) });
    }
    return out;
  }

  /* The list's own numbers win when the list knows the dish, exactly as they do
     for a photo. `said` rides along so the row can show his own words for the
     amount he gave. */
  function resolveTextComponents(comps) {
    return comps.map(function (c) {
      var food = matchFood(c.dish);
      var out = { dish: c.dish, grams: c.grams, said: c.said, kcal100: c.kcal100, p: c.p, c: c.c, f: c.f, unit: c.unit || '' };
      if (!food || !food.per100) {
        if (!out.unit) out.unit = looksDrink(c.dish, c.said) ? 'ml' : 'g';
        return out;
      }
      out.unit = food.unit === 'ml' ? 'ml' : 'g';   // the list's own unit wins, as its numbers do
      var ref = defPortion(food) || 250;
      var cap = Math.round(Math.min(1200, Math.max(60, ref * 3)));
      if (c.grams > cap) { out.clamped = c.grams; out.grams = cap; }
      out.dish = food.ar || food.en || c.dish;
      out.foodId = food.id;
      out.kcal100 = food.per100.kcal;
      out.p = food.per100.p; out.c = food.per100.c; out.f = food.per100.f;
      return out;
    });
  }

  /* One body, the same chain of models, the same rules for giving up. */
  async function askText(body) {
    var started = Date.now();
    var trail = [];
    var last = null;

    for (var i = 0; i < CFG.models.length; i++) {
      var plan = CFG.models[i];
      var left = CFG.deadlineMs - (Date.now() - started);
      if (left < 3000) break;
      var slice = Math.min(plan.ms, left);
      var controller = new AbortController();
      var timer = setTimeout(controller.abort.bind(controller), slice);
      var t0 = Date.now();
      try {
        var out = await callModel(plan.id, body, controller.signal);
        var cand = (out.data.candidates && out.data.candidates[0]) || null;
        var pieces = (cand && cand.content && cand.content.parts) || [];
        var text = pieces.map(function (p) { return p.text || ''; }).join('');
        var json = readJson(text);
        if (!json) {
          trail.push(out.model + ' empty/' + ((cand && cand.finishReason) || 'none'));
          last = fail('empty', 'no JSON in the answer', 200, {
            model: out.model,
            body: (text ? text.slice(0, 120) : '(empty answer)')
          });
          continue;
        }
        return { json: json, model: out.model };
      } catch (e) {
        if (e.name === 'AbortError') {
          trail.push(plan.id + ' ' + (Date.now() - t0) + 'ms');
          last = fail('timeout', 'no answer in time', 0, { model: plan.id, body: 'no answer in ' + (Date.now() - t0) + 'ms' });
          continue;
        }
        if (!e.code) {
          trail.push(plan.id + ' offline');
          last = fail('network', 'no connection', 0, { model: plan.id, body: String((e && e.message) || 'the request did not go out').slice(0, 120) });
          continue;
        }
        if (e.code === 'model' || e.code === 'bad' || e.code === 'empty' || e.code === 'busy') {
          trail.push(plan.id + ' ' + (e.status || e.code));
          last = e;
          continue;
        }
        throw e;   // a refused key, a full quota or a server error ends the chain
      } finally {
        clearTimeout(timer);
      }
    }
    if (last && last.diag && trail.length) last.diag.trail = trail.join(' \u00b7 ');
    throw last || fail('empty', 'no model answered', 0, {});
  }

  /* What he said, turned into the same shape a photo gives back, so the result
     screen, the diary and the totals never learn which way the meal arrived. */
  async function recognizeText(text, prev) {
    if (!ready()) return null;
    var said = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 600);
    if (!said) return null;

    var out = await askText(buildTextBody(said, prev));
    var json = out.json;
    var kind = readKind(json);
    if (kind === 'talk') {
      var say = cleanTalk(json.text);
      if (!say) throw fail('bad', 'an empty answer', 0, { body: 'talk with no text' });
      return { kind: 'talk', text: say };
    }
    var comps = resolveTextComponents(parseTextComponents(json));
    if (!comps.length) throw fail('bad', 'nothing he named could be read', 0, { body: 'no usable component' });

    // Nothing but zeros is not a meal: a message that is not about food must not
    // come back as a glass of water with no calories. When he did name something
    // the list knows, the zeros are his (a plain water, an unsweetened tea) and
    // they stand.
    var allZero = true;
    for (var z = 0; z < comps.length; z++) { if (comps[z].kcal100 > 0) { allZero = false; break; } }
    // A drink with no calories is a real answer (a plain water, an unsweetened
    // tea), so a named drink keeps its zeros. Everything else at zero is not a meal.
    if (allZero && !matchFood(said) && !looksDrink(said, '')) {
      throw fail('bad', 'nothing but zero calories', 0, { body: 'every part at 0 kcal' });
    }

    var tot = sumComponents(comps);
    if (!tot || !(tot.grams > 0)) throw fail('bad', 'no weight', 0, { body: 'the parts added up to nothing' });

    var at = atwater(tot.kcal, tot.p, tot.c, tot.f);
    var per = function (v) { return Math.round((v / tot.grams) * 100 * 10) / 10; };
    var parts = comps.map(function (c) {
      var food = c.foodId ? getFood(c.foodId) : null;
      var img = c.foodId && window.DISH_IMAGES ? window.DISH_IMAGES[c.foodId] : null;
      return {
        dish: c.dish,
        grams: Math.round(c.grams),
        unit: c.unit || 'g',
        said: c.said || '',
        clamped: c.clamped || null,
        foodId: c.foodId || null,
        kcal: Math.round((c.kcal100 * c.grams) / 100),
        per100: { kcal: c.kcal100, p: c.p, c: c.c, f: c.f },
        thumb: img && img.thumb ? img.thumb : ''
      };
    });
    var dish = cleanName(json.dish) || mixedName(comps);

    return {
      kind: kind === 'fix' ? 'fix' : 'meal',
      dish: dish,
      per100: { kcal: Math.round((at.kcal / tot.grams) * 100 * 10) / 10, p: per(at.p), c: per(at.c), f: per(at.f) },
      atwaterFixed: at.fixed,
      mixed: parts.length >= 2,
      components: comps.map(function (c) {
        return { dish: c.dish, grams: c.grams, fromList: !!c.foodId, clamped: c.clamped || null };
      }),
      parts: parts,
      portionGrams: Math.round(tot.grams),
      portionLow: null,
      portionHigh: null,
      weightConf: null,
      assumption: cleanName(json.assumption),
      warnReason: '',
      vessel: '',
      confidence: conf(json.confidence),
      alternatives: [],
      model: out.model,
      fromChat: true
    };
  }

  /* -------------------------------------------------------------- label --
     A printed nutrition table, read into four numbers. The model is asked for
     the table as printed, so the screen can show what the packet says beside
     what will be logged, and the kJ figure rides along as a check on the kcal.
     Anything it cannot see comes back readable:false, never a guess.
     -------------------------------------------------------------------- */

  function labelPrompt() {
    return [
      'A photo of a printed nutrition table on a food package sold in Egypt. Read it.',
      '',
      'Rules:',
      '1. per: "100" when the table is per 100 g or 100 ml. "serving" when it is per serving.',
      '2. When it is per serving, servingSize and servingUnit ("g" or "ml") are the numbers printed on the label. If the serving size is not printed, readable is false.',
      '3. kcal: energy in kilocalories. A label that prints only kilojoules is converted: kcal = kJ / 4.184.',
      '4. kj: the kilojoule figure as printed, or 0 when there is none.',
      '5. protein, carbs, fat: grams. fat is TOTAL fat, never saturated fat. carbs are total carbohydrate.',
      '6. If this is not a nutrition table, or the numbers are not readable, set readable to false and put a short reason in reason. Never invent a number.',
      '7. productName: the product name as printed, in Arabic when it is printed in Arabic, otherwise "".',
      '',
      'JSON only, no text around it:',
      '{"readable":true,"reason":"","per":"100","servingSize":0,"servingUnit":"g","kcal":0,"protein":0,"carbs":0,"fat":0,"kj":0,"productName":""}'
    ].join('\n');
  }

  function labelBody(mime, data) {
    return {
      contents: [{ role: 'user', parts: [{ text: labelPrompt() }, { inlineData: { mimeType: mime, data: data } }] }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 500 }
    };
  }

  async function recognizeLabel(imageDataUrl) {
    if (!ready()) return null;

    var m = String(imageDataUrl || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
    if (!m) throw fail('bad', 'no image to send', 0, { body: 'the image was not a data URL' });

    var body = labelBody(m[1], m[2]);
    var started = Date.now();
    var last = null;

    for (var i = 0; i < CFG.models.length; i++) {
      var plan = CFG.models[i];
      var left = CFG.deadlineMs - (Date.now() - started);
      if (left < 3000) break;
      var slice = Math.min(plan.ms, left);
      var controller = new AbortController();
      var timer = setTimeout(controller.abort.bind(controller), slice);
      try {
        var out = await callModel(plan.id, body, controller.signal);
        clearTimeout(timer);
        var cand = (out.data.candidates && out.data.candidates[0]) || null;
        var parts = (cand && cand.content && cand.content.parts) || [];
        var text = parts.map(function (p) { return p.text || ''; }).join('');
        var json = readJson(text);
        if (!json) { last = fail('empty', 'no JSON in the answer', 200, { model: out.model }); continue; }
        if (json.readable === false) {
          throw fail('unreadable', String(json.reason || 'the label could not be read'), 200, { model: out.model });
        }
        var kcal = num(firstOf(json.kcal, json.kcal100), 0, 900);
        var protein = num(firstOf(json.protein, json.protein100), 0, 100);
        var carbs = num(firstOf(json.carbs, json.carbs100), 0, 100);
        var fat = num(firstOf(json.fat, json.fat100), 0, 100);
        var kj = num(firstOf(json.kj, json.energyKj), 0, 4000);
        var size = num(json.servingSize, 1, 5000);
        var unit = String(json.servingUnit || '').toLowerCase() === 'ml' ? 'ml' : 'g';
        var perRaw = String(json.per || '100').toLowerCase();
        var perServing = perRaw.indexOf('serv') === 0;
        if (kcal === null) { last = fail('empty', 'no calories in the answer', 200, { model: out.model }); continue; }
        if (perServing && !(size > 0)) {
          throw fail('unreadable', 'the label gives no serving size', 200, { model: out.model });
        }
        var f = perServing ? 100 / size : 1;
        var round1 = function (n) { return Math.round((n || 0) * 10) / 10; };
        return {
          name: cleanName(firstOf(json.productName, json.name)),
          kcalExact: Math.round(kcal * f * 10) / 10,
          per100: {
            kcal: Math.round(kcal * f),
            p: round1((protein || 0) * f),
            c: round1((carbs || 0) * f),
            f: round1((fat || 0) * f)
          },
          printed: { kcal: kcal, protein: protein || 0, carbs: carbs || 0, fat: fat || 0 },
          kj: kj || 0,
          servingSize: size || 100,
          servingUnit: unit,
          per: perServing ? 'serving' : '100',
          model: out.model
        };
      } catch (e) {
        clearTimeout(timer);
        if (e && (e.code === 'unreadable' || e.code === 'bad')) throw e;
        last = e;
      }
    }
    throw last || fail('empty', 'nothing came back', 0, {});
  }

  return { recognizePlate: recognizePlate, recognizeLabel: recognizeLabel, recognizeText: recognizeText, atwater: atwater, ready: ready };
})();

/* The names the rest of this file already calls. PLATE_AI is built above, but
   these still ask for it at call time and answer "not set up" instead of
   throwing, so a missing module can never take a screen down. */
function plateAi() {
  return (typeof PLATE_AI !== 'undefined' && PLATE_AI) ? PLATE_AI : null;
}
function noAiError() {
  const e = new Error('the recognition module is not loaded');
  e.code = 'key';
  return e;
}
function recognizePlate(imageDataUrl) {
  const ai = plateAi();
  return ai ? ai.recognizePlate(imageDataUrl) : Promise.reject(noAiError());
}
function recognitionReady() {
  const ai = plateAi();
  return !!(ai && ai.ready());
}
function recognizeLabel(imageDataUrl) {
  const ai = plateAi();
  return ai ? ai.recognizeLabel(imageDataUrl) : Promise.reject(noAiError());
}

/* The file is parsed and every module is built before the first screen is
   drawn. init() used to be called halfway down the file, before the
   recognition module existed: a link or a refresh that landed straight on the
   camera view asked recognitionReady() for a module that was still undefined,
   threw, and took the rest of the file with it, so photo recognition stayed
   dead until the app was reloaded at home. */
init();

