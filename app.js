/* ================= DATA: COFFEES (14), DESSERTS (12), OFFERS (3) ================= */
const PRODUCTS = [
  // 14 COFFEES
  {
    id: 'c1',
    category: 'coffee',
    sub: 'hot',
    featured: true,
    price: 18000,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Espresso', ru: 'Эспрессо', en: 'Espresso' },
    desc: {
      uz: "100% Arabica donlaridan tayyorlangan boy va quyuq klassik kofe.",
      ru: "Насыщенный и крепкий классический кофе из 100% зерен Арабики.",
      en: "Rich and bold classic shot brewed from 100% Arabica beans."
    }
  },
  {
    id: 'c2',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 20000,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Americano', ru: 'Американо', en: 'Americano' },
    desc: {
      uz: "Issiq toza suv bilan yumshatilgan klassik qo'shaloq espresso.",
      ru: "Классический двойной эспрессо, смягченный горячей очищенной водой.",
      en: "Smooth double espresso diluted with hot filtered water."
    }
  },
  {
    id: 'c3',
    category: 'coffee',
    sub: 'hot',
    featured: true,
    price: 25000,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Cappuccino', ru: 'Капучино', en: 'Cappuccino' },
    desc: {
      uz: "Espresso va mayin ko'pirtirilgan baxmaldek sut ko'pigining mukammal uyg'unligi.",
      ru: "Идеальный баланс эспрессо и нежной бархатистой молочной пенки.",
      en: "Perfect balance of rich espresso and velvety steamed milk foam."
    }
  },
  {
    id: 'c4',
    category: 'coffee',
    sub: 'hot',
    featured: true,
    price: 27000,
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Latte', ru: 'Латте', en: 'Latte' },
    desc: {
      uz: "Ko'p miqdordagi iliq sut va nafis latte-art bilan bezatilgan yumshoq kofe.",
      ru: "Мягкий кофейный напиток с большим количеством молока и латте-артом.",
      en: "Creamy steamed milk poured over espresso with delicate latte art."
    }
  },
  {
    id: 'c5',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 30000,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Mocha', ru: 'Мокко', en: 'Mocha' },
    desc: {
      uz: "Tabiiy Belgiya shokoladi, espresso va qaymoqli sut uyg'unligi.",
      ru: "Сочетание натурального бельгийского шоколада, эспрессо и молока.",
      en: "Decadent blend of Belgian chocolate, espresso, and steamed milk."
    }
  },
  {
    id: 'c6',
    category: 'coffee',
    sub: 'hot',
    featured: true,
    price: 32000,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Raf Coffee', ru: 'Раф Кофе', en: 'Raf Coffee' },
    desc: {
      uz: "Espresso, qaymoq va vanil shakaridan bug'da ko'pirtirilgan mayin desert kofe.",
      ru: "Нежный сливочный кофе, взбитый паром с ванильным сахаром.",
      en: "Silky espresso steamed together with rich cream and vanilla sugar."
    }
  },
  {
    id: 'c7',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 22000,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Turkish Coffee', ru: 'Кофе по-турецки', en: 'Turkish Coffee' },
    desc: {
      uz: "Jezvada mayin maydalangan donlardan an'anaviy usulda damlangan xushbo'y kofe.",
      ru: "Ароматный кофе тонкого помола, сваренный в турке по традициям.",
      en: "Finely ground coffee slowly brewed in a cezve for deep aroma."
    }
  },
  {
    id: 'c8',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 28000,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Flat White', ru: 'Флэт Уайт', en: 'Flat White' },
    desc: {
      uz: "Qo'shaloq espresso va yupqa mikroko'pikli sutdan iborat yorqin kofe ta'mi.",
      ru: "Двойной эспрессо с тонкой микропенкой для яркого кофейного вкуса.",
      en: "Double espresso topped with velvety microfoam for bold flavor."
    }
  },
  {
    id: 'c9',
    category: 'coffee',
    sub: 'hot',
    featured: true,
    price: 31000,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Caramel Macchiato', ru: 'Карамельный Макиато', en: 'Caramel Macchiato' },
    desc: {
      uz: "Vanilli sut, espresso va ustidan quyilgan uy karameli sousi.",
      ru: "Ванильное молоко, эспрессо и тягучий домашний карамельный соус.",
      en: "Vanilla milk marked with espresso and drizzled with rich caramel."
    }
  },
  {
    id: 'c10',
    category: 'coffee',
    sub: 'iced',
    featured: false,
    price: 24000,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Iced Coffee', ru: 'Айс Кофе', en: 'Iced Coffee' },
    desc: {
      uz: "Muz bo'laklari ustiga quyilgan tetiklantiruvchi sovutilgan kofe.",
      ru: "Освежающий охлажденный кофе со льдом для бодрого дня.",
      en: "Chilled brewed coffee served over crystal-clear ice cubes."
    }
  },
  {
    id: 'c11',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 29000,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Vanilla Latte', ru: 'Ванильный Латте', en: 'Vanilla Latte' },
    desc: {
      uz: "Tabiiy Madagaskar vanili siropi qo'shilgan mayin sutli latte.",
      ru: "Нежный молочный латте с натуральным сиропом мадагаскарской ванили.",
      en: "Smooth latte infused with fragrant Madagascar vanilla syrup."
    }
  },
  {
    id: 'c12',
    category: 'coffee',
    sub: 'iced',
    featured: false,
    price: 28000,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Ice Cappuccino', ru: 'Айс Капучино', en: 'Ice Cappuccino' },
    desc: {
      uz: "Sovuq sut, muz va mayin sovuq ko'pik bilan tayyorlangan kapuchino.",
      ru: "Холодный капучино со льдом и воздушной холодной пенкой.",
      en: "Chilled espresso and milk over ice topped with cold foam."
    }
  },
  {
    id: 'c13',
    category: 'coffee',
    sub: 'iced',
    featured: true,
    price: 34000,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Frappuccino', ru: 'Фраппучино', en: 'Frappuccino' },
    desc: {
      uz: "Muz, kofe, sut va qaymoqli krem bilan blenderda tayyorlangan kokteyl.",
      ru: "Взбитый со льдом кофейный коктейль со сливками и карамелью.",
      en: "Blended iced coffee beverage topped with whipped cream."
    }
  },
  {
    id: 'c14',
    category: 'coffee',
    sub: 'hot',
    featured: false,
    price: 31000,
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Chocolate Coffee', ru: 'Шоколадный Кофе', en: 'Chocolate Coffee' },
    desc: {
      uz: "Achchiq qora shokolad va yangi espresso uyg'unligidagi quyuq ichimlik.",
      ru: "Густой напиток из темного шоколада и свежесваренного эспрессо.",
      en: "Velvety dark cocoa melted into freshly pulled espresso."
    }
  },

  // 12 DESSERTS
  {
    id: 'd1',
    category: 'dessert',
    sub: 'dessert',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Croissant', ru: 'Круассан', en: 'Croissant' },
    desc: {
      uz: "Tabiiy sariyog'da pishirilgan qarsildoq va qatlamli fransuz kruassani.",
      ru: "Хрустящий слоеный французский круассан на натуральном сливочном масле.",
      en: "Flaky, golden-baked French butter croissant."
    }
  },
  {
    id: 'd2',
    category: 'dessert',
    sub: 'dessert',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Chocolate Croissant', ru: 'Шоколадный Круассан', en: 'Chocolate Croissant' },
    desc: {
      uz: "Ichida erigan Belgiya sutli shokoladi bo'lgan issiq kruassan.",
      ru: "Теплый круассан с начинкой из тающего бельгийского шоколада.",
      en: "Warm flaky pastry filled with rich Belgian chocolate."
    }
  },
  {
    id: 'd3',
    category: 'dessert',
    sub: 'dessert',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Cheesecake', ru: 'Чизкейк Нью-Йорк', en: 'Cheesecake' },
    desc: {
      uz: "Qarsildoq pechenye asosida pishirilgan klassik Nyu-York chizkeyki.",
      ru: "Классический нежный чизкейк на хрустящей песочной основе.",
      en: "Creamy classic New York cheesecake on a graham cracker crust."
    }
  },
  {
    id: 'd4',
    category: 'dessert',
    sub: 'dessert',
    price: 34000,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Tiramisu', ru: 'Тирамису', en: 'Tiramisu' },
    desc: {
      uz: "Espressoga botirilgan savoyardi va maskarpone kremidan italyan deserti.",
      ru: "Итальянский десерт из савоярди с эспрессо и кремом маскарпоне.",
      en: "Italian espresso-soaked ladyfingers layered with mascarpone cream."
    }
  },
  {
    id: 'd5',
    category: 'dessert',
    sub: 'dessert',
    price: 30000,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Chocolate Cake', ru: 'Шоколадный Торт', en: 'Chocolate Cake' },
    desc: {
      uz: "Uch qavatli shokoladli biskvit va quyuq ganash kremli tort.",
      ru: "Трехслойный шоколадный бисквит с насыщенным кремом ганаш.",
      en: "Three-layer moist chocolate sponge frosted with rich ganache."
    }
  },
  {
    id: 'd6',
    category: 'dessert',
    sub: 'dessert',
    price: 31000,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Strawberry Cake', ru: 'Клубничный Торт', en: 'Strawberry Cake' },
    desc: {
      uz: "Yangi qulupnay bo'laklari va yengil qaymoqli krem bilan bezatilgan tort.",
      ru: "Воздушный торт со свежей клубникой и нежным сливочным кремом.",
      en: "Light vanilla sponge layered with fresh strawberries and cream."
    }
  },
  {
    id: 'd7',
    category: 'dessert',
    sub: 'dessert',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Donuts', ru: 'Пончики (Донатс)', en: 'Donuts' },
    desc: {
      uz: "Shokoladli va mevali glazur bilan qoplangan yumshoq amerika ponchiklari.",
      ru: "Мягкие пончики в шоколадной и ягодной глазури.",
      en: "Soft, fluffy glazed donuts topped with colorful sprinkles."
    }
  },
  {
    id: 'd8',
    category: 'dessert',
    sub: 'dessert',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Macarons', ru: 'Макаронс', en: 'Macarons' },
    desc: {
      uz: "Bodom unidan tayyorlangan 3 xil ta'mli nafis fransuz makaronlari.",
      ru: "Нежные французские пирожные из миндальной муки (3 вкуса).",
      en: "Delicate French almond meringue cookies in assorted flavors."
    }
  },
  {
    id: 'd9',
    category: 'dessert',
    sub: 'dessert',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Waffles', ru: 'Бельгийские Вафли', en: 'Waffles' },
    desc: {
      uz: "Muzqaymoq, rezavorlar va zarang siropi bilan issiq Belgiya vaflisi.",
      ru: "Горячие бельгийские вафли с ягодами, мороженым и сиропом.",
      en: "Crispy warm Belgian waffles topped with berries and syrup."
    }
  },
  {
    id: 'd10',
    category: 'dessert',
    sub: 'dessert',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Brownies', ru: 'Брауни', en: 'Brownies' },
    desc: {
      uz: "Yong'oq bo'laklari va erigan qora shokoladli nam amerika braunisi.",
      ru: "Влажный шоколадный брауни с грецкими орехами.",
      en: "Fudgy dark chocolate brownie studded with roasted walnuts."
    }
  },
  {
    id: 'd11',
    category: 'dessert',
    sub: 'dessert',
    price: 17000,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Muffins', ru: 'Маффины', en: 'Muffins' },
    desc: {
      uz: "Chernika va shokolad tomchilari qo'shilgan yumshoq uy mafinlari.",
      ru: "Пышные домашние маффины с черникой и шоколадной крошкой.",
      en: "Freshly baked blueberry and chocolate chip muffins."
    }
  },
  {
    id: 'd12',
    category: 'dessert',
    sub: 'dessert',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    name: { uz: 'Cookies', ru: 'Печенье с шоколадом', en: 'Cookies' },
    desc: {
      uz: "Chetlari qarsildoq, o'rtasi yumshoq yirik shokoladli pechenye.",
      ru: "Хрустящее снаружи и мягкое внутри печенье с кусочками шоколада.",
      en: "Chewy bakery-style chocolate chunk cookies."
    }
  }
];

const SPECIAL_OFFERS = [
  {
    id: 'off1',
    badge: '-25%',
    oldPrice: 43000,
    price: 32000,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: 'Ertalabki Kombo: Cappuccino + Croissant',
      ru: 'Утреннее Комбо: Капучино + Круассан',
      en: 'Morning Combo: Cappuccino + Croissant'
    },
    desc: {
      uz: "Kuningizni mukammal boshlash uchun issiq kapuchino va yangi pishgan sariyog'li kruassan.",
      ru: "Горячий капучино и свежеиспеченный сливочный круассан для идеального утра.",
      en: "Hot velvety cappuccino paired with a freshly baked butter croissant."
    }
  },
  {
    id: 'off2',
    badge: { uz: 'Kun kofesi', ru: 'Кофе дня', en: 'Coffee of the Day' },
    oldPrice: 32000,
    price: 24000,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: 'Maxsus Vanilli Raf Coffee',
      ru: 'Фирменный Ванильный Раф',
      en: 'Signature Vanilla Raf Coffee'
    },
    desc: {
      uz: "Bugun kun davomida baristamizning maxsus retsepti asosidagi Raf kofega 25% chegirma!",
      ru: "Сегодня весь день скидка 25% на фирменный Раф от нашего шеф-бариста!",
      en: "Enjoy 25% off our barista's signature creamy Vanilla Raf all day long."
    }
  },
  {
    id: 'off3',
    badge: '-20%',
    oldPrice: 66000,
    price: 52000,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: 'Shirin Juftlik: Cheesecake + Tiramisu',
      ru: 'Сладкая Пара: Чизкейк + Тирамису',
      en: 'Sweet Duo: Cheesecake + Tiramisu'
    },
    desc: {
      uz: "Ikki kishilik shirin suhbatlar uchun eng mashhur ikki desertimiz maxsus narxda.",
      ru: "Два самых популярных десерта по специальной цене для приятной встречи.",
      en: "Two of our best-selling desserts together at a special bundle price."
    }
  }
];

/* ================= TRANSLATIONS (UZ / RU / EN) ================= */
const I18N = {
  uz: {
    nav_home: "Bosh sahifa",
    nav_coffees: "Kofelar",
    nav_desserts: "Desertlar",
    nav_about: "Biz haqimizda",
    nav_contact: "Aloqa",
    hero_badge: "100% Tabiiy Arabica Donlari",
    hero_title: "Har bir qultumda haqiqiy san'at va iliqlik",
    hero_subtitle: "Toshkentning eng shinam qahvaxonasida yangi qovurilgan kofe va qo'l mehnati bilan tayyorlangan nafis desertlardan bahramand bo'ling.",
    hero_btn_menu: "Menyuni ko'rish",
    hero_btn_offers: "Maxsus takliflar",
    offers_tag: "Foydali takliflar",
    offers_title: "Maxsus Aksiyalar va Kombolar",
    search_placeholder: "Kofe yoki desert nomini qidiring...",
    filter_all: "Barchasi",
    filter_coffee: "Kofelar",
    filter_iced: "Muzdek kofelar",
    filter_dessert: "Desertlar",
    no_results_title: "Hech narsa topilmadi",
    no_results_desc: "Boshqa nom bilan qidirib ko'ring yoki filtrlarni tozalang.",
    coffee_tag: "Barista tanlovi",
    coffee_title: "Bizning Kofelar",
    coffee_desc: "Issiq klassikadan tortib, tetiklantiruvchi muzdek ichimliklargacha — 14 xil betakror ta'm.",
    dessert_tag: "Shirin lahzalar",
    dessert_title: "Nafis Desertlar",
    dessert_desc: "Har kuni tongda yangi pishiriladigan 12 xil yevropacha va mualliflik shirinliklari.",
    about_tag: "Bizning hikoya",
    about_title: 'Nima uchun aynan "Bizning Koffe"?',
    about_p1: '"Bizning Koffe" — bu shunchaki qahvaxona emas, balki do\'stlar uchrashadigan, ijodiy g\'oyalar tug\'iladigan va kunning shovqinidan dam olinadigan shinam maskan. Biz Efiopiya, Braziliya va Kolumbiyadan keltirilgan eng sara Arabica donlarini o\'zimiz qovuramiz.',
    about_p2: "Har bir finjon professional baristalarimiz tomonidan mehr bilan tayyorlanadi, qandolatchilarimiz esa tabiiy sariyog', Belgiya shokoladi va yangi mevalardan unutilmas desertlar yaratadilar.",
    feat_1_title: "100% Specialty Donlar",
    feat_1_desc: "Haftalik yangi qovurish",
    feat_2_title: "Yangi Pishiriqlar",
    feat_2_desc: "Konservantlarsiz tabiiy tarkib",
    feat_3_title: "Shinam Muhit",
    feat_3_desc: "Tezkor Wi-Fi va sokin musiqa",
    contact_tag: "Bog'lanish",
    contact_title: "Biz Bilan Aloqaga Chiqing",
    contact_info_heading: "Aloqa ma'lumotlari",
    contact_info_sub: "Savollaringiz bormi yoki stol band qilmoqchimisiz? Biz har doim xursandmiz!",
    contact_addr_label: "Manzil:",
    contact_addr_val: "Toshkent sh., Amir Temur shoh ko'chasi, 45-uy",
    contact_phone_label: "Telefon:",
    contact_hours_label: "Ish vaqti:",
    contact_hours_val: "Har kuni: 08:00 — 23:00",
    form_name: "Ismingiz",
    form_name_ph: "Ismingizni kiriting",
    form_phone: "Telefon raqamingiz",
    form_msg: "Xabaringiz",
    form_msg_ph: "Xabar yoki izoh yozing...",
    form_submit: "Xabar yuborish",
    form_success: "Rahmat! Xabaringiz muvaffaqiyatli yuborildi. Tez orada bog'lanamiz.",
    footer_desc: "Har bir finjonda iliqlik, sifat va haqiqiy kofe madaniyati. Biz bilan kuningiz yanada mazali!",
    footer_nav: "Navigatsiya",
    footer_contact: "Bog'lanish",
    footer_rights: "Barcha huquqlar himoyalangan.",
    cart_title: "Savatcha",
    cart_total: "Jami summa:",
    cart_checkout: "Buyurtma berish",
    cart_clear: "Savatchani tozalash",
    cart_empty: "Savatchangiz hozircha bo'sh",
    add_btn: "Savatchaga",
    tag_hot: "Issiq",
    tag_iced: "Muzdek",
    tag_dessert: "Desert",
    toast_added: "savatchaga qo'shildi!",
    toast_order: "Buyurtmangiz qabul qilindi! Tez orada tayyor bo'ladi ☕",
    err_name: "Iltimos, ismingizni kamida 2 ta harf bilan kiriting.",
    err_phone: "To'g'ri telefon raqamini kiriting (masalan: +998901234567).",
    err_msg: "Xabar matni kamida 5 ta belgidan iborat bo'lishi kerak."
  },
  ru: {
    nav_home: "Главная",
    nav_coffees: "Кофе",
    nav_desserts: "Десерты",
    nav_about: "О нас",
    nav_contact: "Контакты",
    hero_badge: "100% Натуральные Зерна Арабики",
    hero_title: "Настоящее искусство и тепло в каждом глотке",
    hero_subtitle: "Насладитесь свежеобжаренным кофе и изысканными десертами ручной работы в самой уютной кофейне Ташкента.",
    hero_btn_menu: "Смотреть меню",
    hero_btn_offers: "Спецпредложения",
    offers_tag: "Выгодные предложения",
    offers_title: "Специальные Акции и Комбо",
    search_placeholder: "Поиск кофе или десерта по названию...",
    filter_all: "Все",
    filter_coffee: "Кофе",
    filter_iced: "Холодный кофе",
    filter_dessert: "Десерты",
    no_results_title: "Ничего не найдено",
    no_results_desc: "Попробуйте другой запрос или сбросьте фильтры.",
    coffee_tag: "Выбор бариста",
    coffee_title: "Наш Кофе",
    coffee_desc: "От горячей классики до освежающих холодных напитков — 14 неповторимых вкусов.",
    dessert_tag: "Сладкие моменты",
    dessert_title: "Изысканные Десерты",
    dessert_desc: "12 видов европейских и авторских десертов, которые мы выпекаем каждое утро.",
    about_tag: "Наша история",
    about_title: 'Почему именно "Bizning Koffe"?',
    about_p1: '"Bizning Koffe" — это не просто кофейня, а уютное пространство для встреч с друзьями, вдохновения и отдыха от городской суеты. Мы сами обжариваем отборные зерна Арабики из Эфиопии, Бразилии и Колумбии.',
    about_p2: "Каждая чашка готовится с любовью нашими профессиональными бариста, а кондитеры создают десерты исключительно из натурального сливочного масла, бельгийского шоколада и свежих ягод.",
    feat_1_title: "100% Specialty Зерна",
    feat_1_desc: "Еженедельная свежая обжарка",
    feat_2_title: "Свежая Выпечка",
    feat_2_desc: "Натуральный состав без добавок",
    feat_3_title: "Уютная Атмосфера",
    feat_3_desc: "Быстрый Wi-Fi и приятная музыка",
    contact_tag: "Связаться",
    contact_title: "Свяжитесь С Нами",
    contact_info_heading: "Контактная информация",
    contact_info_sub: "Есть вопросы или хотите забронировать столик? Мы всегда вам рады!",
    contact_addr_label: "Адрес:",
    contact_addr_val: "г. Ташкент, проспект Амира Темура, 45",
    contact_phone_label: "Телефон:",
    contact_hours_label: "Время работы:",
    contact_hours_val: "Ежедневно: 08:00 — 23:00",
    form_name: "Ваше имя",
    form_name_ph: "Введите ваше имя",
    form_phone: "Номер телефона",
    form_msg: "Сообщение",
    form_msg_ph: "Напишите ваш вопрос или пожелание...",
    form_submit: "Отправить сообщение",
    form_success: "Спасибо! Ваше сообщение успешно отправлено. Мы скоро свяжемся с вами.",
    footer_desc: "Тепло, качество и настоящая кофейная культура в каждой чашке. С нами ваш день вкуснее!",
    footer_nav: "Навигация",
    footer_contact: "Контакты",
    footer_rights: "Все права защищены.",
    cart_title: "Корзина",
    cart_total: "Итого:",
    cart_checkout: "Оформить заказ",
    cart_clear: "Очистить корзину",
    cart_empty: "Ваша корзина пока пуста",
    add_btn: "В корзину",
    tag_hot: "Горячий",
    tag_iced: "Холодный",
    tag_dessert: "Десерт",
    toast_added: "добавлен(о) в корзину!",
    toast_order: "Ваш заказ принят! Скоро будет готов ☕",
    err_name: "Пожалуйста, введите имя (минимум 2 символа).",
    err_phone: "Введите корректный номер телефона (+998901234567).",
    err_msg: "Сообщение должно содержать минимум 5 символов."
  },
  en: {
    nav_home: "Home",
    nav_coffees: "Coffees",
    nav_desserts: "Desserts",
    nav_about: "About Us",
    nav_contact: "Contact",
    hero_badge: "100% Specialty Arabica Beans",
    hero_title: "True craftsmanship and warmth in every sip",
    hero_subtitle: "Enjoy freshly roasted specialty coffee and handcrafted artisanal desserts in the coziest coffee house in Tashkent.",
    hero_btn_menu: "Explore Menu",
    hero_btn_offers: "Special Offers",
    offers_tag: "Great Deals",
    offers_title: "Special Offers & Combos",
    search_placeholder: "Search coffee or desserts by name...",
    filter_all: "All",
    filter_coffee: "Coffees",
    filter_iced: "Iced Coffees",
    filter_dessert: "Desserts",
    no_results_title: "No products found",
    no_results_desc: "Try searching with another keyword or reset your filters.",
    coffee_tag: "Barista's Choice",
    coffee_title: "Our Coffee Menu",
    coffee_desc: "From hot classics to refreshing iced blends — 14 unforgettable flavors.",
    dessert_tag: "Sweet Moments",
    dessert_title: "Artisanal Desserts",
    dessert_desc: "12 varieties of European and signature pastries baked fresh every morning.",
    about_tag: "Our Story",
    about_title: 'Why Choose "Bizning Koffe"?',
    about_p1: '"Bizning Koffe" is more than just a coffee shop — it is a warm sanctuary where friends gather, ideas spark, and city rush fades away. We roast premium Arabica beans sourced from Ethiopia, Brazil, and Colombia.',
    about_p2: "Every cup is crafted with care by our skilled baristas, while our pastry chefs bake unforgettable desserts using real butter, Belgian chocolate, and fresh fruits.",
    feat_1_title: "100% Specialty Beans",
    feat_1_desc: "Fresh weekly roasting",
    feat_2_title: "Freshly Baked",
    feat_2_desc: "All-natural ingredients",
    feat_3_title: "Cozy Atmosphere",
    feat_3_desc: "Fast Wi-Fi & chill music",
    contact_tag: "Get in Touch",
    contact_title: "Contact Us",
    contact_info_heading: "Contact Information",
    contact_info_sub: "Have a question or want to book a table? We would love to hear from you!",
    contact_addr_label: "Address:",
    contact_addr_val: "45 Amir Temur Avenue, Tashkent",
    contact_phone_label: "Phone:",
    contact_hours_label: "Working Hours:",
    contact_hours_val: "Daily: 08:00 — 23:00",
    form_name: "Your Name",
    form_name_ph: "Enter your name",
    form_phone: "Phone Number",
    form_msg: "Message",
    form_msg_ph: "Write your message or note...",
    form_submit: "Send Message",
    form_success: "Thank you! Your message has been sent successfully. We will contact you soon.",
    footer_desc: "Warmth, quality, and authentic coffee culture in every cup. Make your day sweeter with us!",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_rights: "All rights reserved.",
    cart_title: "Your Cart",
    cart_total: "Total:",
    cart_checkout: "Place Order",
    cart_clear: "Clear Cart",
    cart_empty: "Your cart is currently empty",
    add_btn: "Add to Cart",
    tag_hot: "Hot",
    tag_iced: "Iced",
    tag_dessert: "Dessert",
    toast_added: "added to cart!",
    toast_order: "Order placed! Your coffee is being prepared ☕",
    err_name: "Please enter your name (at least 2 characters).",
    err_phone: "Please enter a valid phone number (+998901234567).",
    err_msg: "Message must be at least 5 characters long."
  }
};

/* ================= STATE ================= */
let currentLang = localStorage.getItem('bk_lang') || 'uz';
let currentTheme = localStorage.getItem('bk_theme') || 'light';
let cart = JSON.parse(localStorage.getItem('bk_cart')) || [];
let activeFilter = 'all';
let searchQuery = '';

/* ================= DOM ELEMENTS ================= */
const langSelect = document.getElementById('langSelect');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

const coffeeGrid = document.getElementById('coffeeGrid');
const dessertGrid = document.getElementById('dessertGrid');
const offersGrid = document.getElementById('offersGrid');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const filterPills = document.getElementById('filterPills');
const noResults = document.getElementById('noResults');

const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartHeaderCount = document.getElementById('cartHeaderCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const toast = document.getElementById('toast');

/* ================= HELPERS ================= */
function formatUZS(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ================= THEME (DARK / LIGHT) ================= */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('bk_theme', theme);
}

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(currentTheme);
});

/* ================= LANGUAGE ================= */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('bk_lang', lang);
  langSelect.value = lang;
  document.documentElement.lang = lang;

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.placeholder = dict[key];
  });

  renderCarousel();
  renderOffers();
  renderMenus();
  renderCart();
}

langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));

/* ================= CAROUSEL (6+ FEATURED COFFEES) ================= */
const carouselTrack = document.getElementById('carouselTrack');
const carouselDots = document.getElementById('carouselDots');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const heroCarousel = document.getElementById('heroCarousel');

const featuredCoffees = PRODUCTS.filter(p => p.featured);
let slideIndex = 0;
let autoSlideInterval;

function renderCarousel() {
  const dict = I18N[currentLang];
  carouselTrack.innerHTML = featuredCoffees.map(item => `
    <div class="carousel-slide">
      <img src="${item.image}" alt="${item.name[currentLang]}">
      <div class="carousel-caption">
        <h3>${item.name[currentLang]}</h3>
        <p>${item.desc[currentLang]}</p>
        <div class="carousel-meta">
          <span class="carousel-price">${formatUZS(item.price)}</span>
          <button class="add-cart-btn" onclick="addToCart('${item.id}')">
            <i class="fa-solid fa-plus"></i> ${dict.add_btn}
          </button>
        </div>
      </div>
    </div>
  `).join('');

  carouselDots.innerHTML = featuredCoffees.map((_, idx) => `
    <button class="carousel-dot ${idx === slideIndex ? 'active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
  `).join('');

  carouselDots.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
    });
  });

  updateCarouselPosition();
}

function updateCarouselPosition() {
  carouselTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
  carouselDots.querySelectorAll('.carousel-dot').forEach((d, idx) => {
    d.classList.toggle('active', idx === slideIndex);
  });
}

function goToSlide(index) {
  slideIndex = (index + featuredCoffees.length) % featuredCoffees.length;
  updateCarouselPosition();
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideInterval = setInterval(() => goToSlide(slideIndex + 1), 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

carouselPrev.addEventListener('click', () => goToSlide(slideIndex - 1));
carouselNext.addEventListener('click', () => goToSlide(slideIndex + 1));
heroCarousel.addEventListener('mouseenter', stopAutoSlide);
heroCarousel.addEventListener('mouseleave', startAutoSlide);

// Touch / Swipe Support
let touchStartX = 0;
heroCarousel.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  stopAutoSlide();
}, { passive: true });

heroCarousel.addEventListener('touchend', (e) => {
  const touchEndX = e.changedTouches[0].screenX;
  if (touchStartX - touchEndX > 45) goToSlide(slideIndex + 1);
  if (touchEndX - touchStartX > 45) goToSlide(slideIndex - 1);
  startAutoSlide();
}, { passive: true });

/* ================= RENDER OFFERS ================= */
function renderOffers() {
  const dict = I18N[currentLang];
  offersGrid.innerHTML = SPECIAL_OFFERS.map(offer => {
    const badgeText = typeof offer.badge === 'object' ? offer.badge[currentLang] : offer.badge;
    return `
      <article class="offer-card">
        <span class="offer-badge">${badgeText}</span>
        <img src="${offer.image}" alt="${offer.name[currentLang]}" class="offer-img" loading="lazy">
        <div class="offer-body">
          <h3>${offer.name[currentLang]}</h3>
          <p>${offer.desc[currentLang]}</p>
          <div class="offer-footer">
            <div class="price-group">
              <span class="old-price">${formatUZS(offer.oldPrice)}</span>
              <span class="new-price">${formatUZS(offer.price)}</span>
            </div>
            <button class="add-cart-btn" onclick="addToCart('${offer.id}')">
              <i class="fa-solid fa-cart-plus"></i> ${dict.add_btn}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ================= RENDER MENUS, SEARCH & FILTER ================= */
function createProductCard(item) {
  const dict = I18N[currentLang];
  const tagLabel = item.sub === 'iced' ? dict.tag_iced : (item.category === 'coffee' ? dict.tag_hot : dict.tag_dessert);
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${item.image}" alt="${item.name[currentLang]}" loading="lazy">
        <span class="product-tag">${tagLabel}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${item.name[currentLang]}</h3>
        <p class="product-desc">${item.desc[currentLang]}</p>
        <div class="product-footer">
          <span class="product-price">${formatUZS(item.price)}</span>
          <button class="add-cart-btn" onclick="addToCart('${item.id}')">
            <i class="fa-solid fa-plus"></i> ${dict.add_btn}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderMenus() {
  const q = searchQuery.trim().toLowerCase();

  const matches = (item) => {
    const matchesSearch = !q ||
      item.name.uz.toLowerCase().includes(q) ||
      item.name.ru.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'coffee') return item.category === 'coffee';
    if (activeFilter === 'iced') return item.sub === 'iced';
    if (activeFilter === 'dessert') return item.category === 'dessert';
    return true;
  };

  const coffees = PRODUCTS.filter(p => p.category === 'coffee' && matches(p));
  const desserts = PRODUCTS.filter(p => p.category === 'dessert' && matches(p));

  const coffeeSection = document.getElementById('coffees');
  const dessertSection = document.getElementById('desserts');

  coffeeSection.classList.toggle('hidden', coffees.length === 0);
  dessertSection.classList.toggle('hidden', desserts.length === 0);
  noResults.classList.toggle('hidden', coffees.length + desserts.length > 0);

  coffeeGrid.innerHTML = coffees.map(createProductCard).join('');
  dessertGrid.innerHTML = desserts.map(createProductCard).join('');
}

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  clearSearch.classList.toggle('visible', searchQuery.length > 0);
  renderMenus();
});

clearSearch.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  clearSearch.classList.remove('visible');
  renderMenus();
});

filterPills.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeFilter = pill.dataset.filter;
    renderMenus();
  });
});

/* ================= SHOPPING CART ================= */
function saveCart() {
  localStorage.setItem('bk_cart', JSON.stringify(cart));
}

function findItemById(id) {
  return PRODUCTS.find(p => p.id === id) || SPECIAL_OFFERS.find(o => o.id === id);
}

window.addToCart = function(id) {
  const product = findItemById(id);
  if (!product) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`☕ ${product.name[currentLang]} ${I18N[currentLang].toast_added}`);
};

window.changeQty = function(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  saveCart();
  renderCart();
};

window.removeFromCart = function(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
};

function renderCart() {
  const dict = I18N[currentLang];
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalCount;
  cartHeaderCount.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-mug-saucer"></i>
        <p>${dict.cart_empty}</p>
      </div>
    `;
    cartTotalPrice.textContent = '0 UZS';
    return;
  }

  let totalSum = 0;
  cartItemsContainer.innerHTML = cart.map(entry => {
    const product = findItemById(entry.id);
    if (!product) return '';
    const subTotal = product.price * entry.qty;
    totalSum += subTotal;

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name[currentLang]}">
        <div class="cart-item-info">
          <h4>${product.name[currentLang]}</h4>
          <span class="cart-item-price">${formatUZS(subTotal)}</span>
          <div class="cart-qty-controls">
            <button class="qty-btn" onclick="changeQty('${entry.id}', -1)">-</button>
            <span>${entry.qty}</span>
            <button class="qty-btn" onclick="changeQty('${entry.id}', 1)">+</button>
          </div>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart('${entry.id}')" aria-label="O'chirish">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');

  cartTotalPrice.textContent = formatUZS(totalSum);
}

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

cartOpenBtn.addEventListener('click', openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

clearCartBtn.addEventListener('click', () => {
  cart = [];
  saveCart();
  renderCart();
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  renderCart();
  closeCart();
  showToast(I18N[currentLang].toast_order);
});

/* ================= MOBILE MENU & ACTIVE LINK ================= */
mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navLinks.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ================= CONTACT FORM VALIDATION ================= */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dict = I18N[currentLang];

  const nameInput = document.getElementById('cName');
  const phoneInput = document.getElementById('cPhone');
  const msgInput = document.getElementById('cMessage');

  const errName = document.getElementById('errName');
  const errPhone = document.getElementById('errPhone');
  const errMessage = document.getElementById('errMessage');
  const formSuccess = document.getElementById('formSuccess');

  let isValid = true;
  errName.textContent = '';
  errPhone.textContent = '';
  errMessage.textContent = '';
  formSuccess.classList.add('hidden');

  if (nameInput.value.trim().length < 2) {
    errName.textContent = dict.err_name;
    isValid = false;
  }

  const phoneRegex = /^\+?[\d\s\-()]{9,18}$/;
  if (!phoneRegex.test(phoneInput.value.trim())) {
    errPhone.textContent = dict.err_phone;
    isValid = false;
  }

  if (msgInput.value.trim().length < 5) {
    errMessage.textContent = dict.err_msg;
    isValid = false;
  }

  if (isValid) {
    formSuccess.classList.remove('hidden');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.add('hidden'), 5000);
  }
});

/* ================= INIT ================= */
applyTheme(currentTheme);
applyLanguage(currentLang);
startAutoSlide();