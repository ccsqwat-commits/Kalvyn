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
    per100: { kcal: 110, p: 7, c: 14, f: 2.5 },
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
    per100: { kcal: 160, p: 3.4, c: 33, f: 1.8 },
    oil: 2,
    portions: { plate: 250, half: 125, spoon: 30 }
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
    portions: { plate: 180, half: 90 },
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
    portions: { plate: 200, half: 100 },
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
    per100: { kcal: 45, p: 1.2, c: 6, f: 2 },
    oil: 4,
    portions: { plate: 150, half: 75, spoon: 30 }
  },
  {
    id: 'baba', en: 'Baba ghanoush', ar: 'بابا غنوج', cuisine: 'egypt',
    per100: { kcal: 130, p: 2.5, c: 8, f: 10 },
    oil: 5,
    portions: { plate: 150, half: 75, spoon: 30 }
  },
  {
    id: 'tahini', en: 'Tahini sauce', ar: 'طحينة', cuisine: 'egypt',
    per100: { kcal: 590, p: 17, c: 21, f: 53 },
    portions: { spoon: 20 }
  },
  {
    id: 'om-ali', en: 'Om Ali', ar: 'أم علي', cuisine: 'egypt',
    per100: { kcal: 260, p: 5, c: 30, f: 13 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'basbousa', en: 'Basbousa', ar: 'بسبوسة', cuisine: 'egypt',
    per100: { kcal: 350, p: 5, c: 55, f: 12 },
    portions: { plate: 140, half: 70 }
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
    portions: { plate: 110, half: 55 }
  },
  {
    id: 'egg-boiled', en: 'Boiled egg', ar: 'بيض مسلوق', cuisine: 'egypt',
    per100: { kcal: 155, p: 13, c: 1.1, f: 10.5 },
    portions: { plate: 110, half: 55 }
  },
  {
    id: 'omelette', en: 'Omelette', ar: 'أومليت', cuisine: 'egypt',
    per100: { kcal: 185, p: 12, c: 2, f: 14 },
    oil: 6,
    portions: { plate: 120, half: 60 }
  },
  {
    id: 'domiati', en: 'Domiati cheese', ar: 'جبنة دمياطي', cuisine: 'egypt',
    per100: { kcal: 290, p: 17, c: 2, f: 24 },
    portions: { plate: 50, half: 25, spoon: 20 }
  },
  {
    id: 'white-cheese', en: 'White cheese', ar: 'جبنة بيضاء', cuisine: 'egypt',
    per100: { kcal: 255, p: 15, c: 3, f: 20 },
    portions: { plate: 50, half: 25, spoon: 20 }
  },
  {
    id: 'yogurt', en: 'Plain yogurt', ar: 'زبادي', cuisine: 'egypt',
    per100: { kcal: 60, p: 4, c: 5, f: 2.8 },
    portions: { plate: 170, half: 85, spoon: 30 }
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
    per100: { kcal: 72, p: 4, c: 11, f: 1.5 },
    unit: 'ml',
    oil: 1.5,
    portions: { bowl: 300, cup: 240 }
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
    id: 'sogaa', en: 'Alexandrian sausage (sogo2)', ar: 'سجق إسكندراني', cuisine: 'egypt',
    per100: { kcal: 295, p: 14, c: 6, f: 24 },
    portions: { plate: 200, half: 100 }
  },
  {
    id: 'romi-cheese', en: 'Romi cheese', ar: 'جبنة رومي', cuisine: 'egypt',
    per100: { kcal: 380, p: 25, c: 2, f: 30 },
    portions: { piece: 30, plate: 60 }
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
    portions: { plate: 105, half: 52 }
  },
  {
    id: 'luqaimat', en: 'Luqaimat', ar: 'لقيمات', cuisine: 'gulf',
    per100: { kcal: 330, p: 4, c: 50, f: 12 },
    portions: { plate: 100, half: 50 }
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
    per100: { kcal: 150, p: 3, c: 32, f: 0.5 },
    oil: 2,
    portions: { plate: 250, half: 125, spoon: 30 }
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
    portions: { plate: 200, half: 100 }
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
    per100: { kcal: 80, p: 1.5, c: 10, f: 4 },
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
    portions: { plate: 120, half: 60 }
  },
  {
    id: 'halloumi', en: 'Grilled halloumi', ar: 'حلوم مشوي', cuisine: 'levant',
    per100: { kcal: 320, p: 22, c: 2, f: 25 },
    portions: { plate: 80, half: 40 }
  },
  {
    id: 'labneh', en: 'Labneh', ar: 'لبنة', cuisine: 'levant',
    per100: { kcal: 150, p: 8, c: 6, f: 11 },
    portions: { plate: 100, half: 50, spoon: 30 }
  },
  {
    id: 'tawook', en: 'Shish tawook', ar: 'شيش طاووق', cuisine: 'levant',
    per100: { kcal: 175, p: 25, c: 2, f: 7.5 },
    portions: { plate: 220, half: 110 },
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
    per100: { kcal: 150, p: 4.5, c: 28, f: 2 },
    oil: 2.5,
    portions: { plate: 300, half: 150 }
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
    portions: { plate: 80, half: 40 }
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
    id: 'ghee', en: 'Ghee / butter', ar: 'سمنة', cuisine: 'basic',
    per100: { kcal: 900, p: 0, c: 0, f: 100 },
    portions: { spoon: 14 }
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
    counts: [5, 10],
    pieceName: 'حبة', pieceName2: 'حبتين', pieceNameN: 'حبات',
    portions: { bunch: 150 }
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
