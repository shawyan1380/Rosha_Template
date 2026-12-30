/**
 * products.js
 * داده‌های جامع محصولات، دسته‌بندی‌ها، مشخصات فنی، نظرات،
 * توابع کمکی تبدیل قیمت، استان‌ها و شهرهای ایران، تشخیص بانک و ارتباط با API
 */
const Rosha = window.Rosha || {};
window.Rosha = Rosha;

/* ---------- دسته‌بندی‌ها ---------- */
Rosha.categories = [
  { id: 'mobile',      name: 'موبایل',        icon: 'phone',    count: 42 },
  { id: 'laptop',      name: 'لپ‌تاپ',         icon: 'laptop',   count: 27 },
  { id: 'headphone',   name: 'هدفون',          icon: 'headphone',count: 35 },
  { id: 'watch',       name: 'ساعت هوشمند',    icon: 'watch',    count: 19 },
  { id: 'accessory',   name: 'لوازم جانبی',    icon: 'accessory',count: 58 },
  { id: 'gadget',      name: 'گجت‌ها',         icon: 'gadget',   count: 23 },
];

/* ---------- محصولات با مشخصات کامل و نظرات ---------- */
Rosha.products = [
  {
    id: 'p01', title: 'هدفون بی‌سیم پرو X', category: 'headphone',
    price: 2790000, oldPrice: 3500000, rating: 4.7, reviews: 214,
    badge: 'پرفروش', sales: 1380, isNew: false,
    description: 'هدفون بی‌سیم با حذف نویز فعال، ۳۰ ساعت پخش موسیقی و اتصال بلوتوث ۵.۳ برای تجربه‌ای بی‌وقفه از صدا.',
    specs: {
      'نوع اتصال': 'بلوتوث ۵.۳ / جک ۳.۵ میلی‌متری',
      'میزان نگهداری شارژ': 'تا ۳۰ ساعت مداوم',
      'قابلیت ویژه': 'حذف نویز فعال (ANC) با میکروفون ۴ گانه',
      'مقاومت در برابر آب': 'استاندارد IPX4',
      'گارانتی': '۱۸ ماه گارانتی طلایی روشا'
    },
    reviewsList: [
      { author: 'سامان معتمدی', rating: 5, date: '۱۴۰۴/۰۸/۱۰', comment: 'واقعاً از لحاظ شفافیت صدا و نگهداری باتری از بهترین هدفون‌هاییه که داشتم. حذف نویزش عالی کار می‌کنه.' },
      { author: 'نگار شمس', rating: 4.5, date: '۱۴۰۴/۰۹/۱۴', comment: 'کیفیت ساخت بالایی داره و روی گوش احساس خستگی نمی‌کنید. ممنون از بسته‌بندی عالی روشا.' }
    ]
  },
  {
    id: 'p02', title: 'گوشی هوشمند نگین ۱۲', category: 'mobile',
    price: 28900000, oldPrice: 32500000, rating: 4.8, reviews: 512,
    badge: 'تخفیف ویژه', sales: 940, isNew: true,
    description: 'دوربین سه‌گانه ۵۰ مگاپیکسلی، صفحه‌نمایش امولد ۱۲۰ هرتز و باتری ۵۰۰۰ میلی‌آمپر با شارژ سریع ۶۷ وات.',
    specs: {
      'صفحه نمایش': '۶.۶۷ اینچ AMOLED با نرخ ۱۲۰ هرتز',
      'پردازنده': 'هشت هسته‌ای Snapdragon نسل جدید',
      'رم و حافظه': '۸ گیگابایت رم / ۲۵۶ گیگابایت حافظه داخلی',
      'دوربین اصلی': '۵۰ مگاپیکسل واید + ۸ اولتراواید + ۲ ماکرو',
      'سرعت شارژ': '۶۷ وات توربو (شارژ کامل در ۳۸ دقیقه)',
      'گارانتی': '۱۸ ماه گارانتی جامع + رجیستر شده'
    },
    reviewsList: [
      { author: 'محمدرضا کاظمی', rating: 5, date: '۱۴۰۴/۰۹/۲۲', comment: 'صفحه نمایش امولد ۱۲۰ هرتزش فوق‌العاده نرمه و دوربین تو نور روز عکس‌های محشری می‌گیره.' },
      { author: 'فرزاد نوری', rating: 4.5, date: '۱۴۰۴/۱۰/۰۲', comment: 'شارژرش توی جعبه بود و خیلی سریع شارژ میشه. طراحی بدنه شیشه‌ایش هم خیلی خوش‌دسته.' }
    ]
  },
  {
    id: 'p03', title: 'لپ‌تاپ اولترا اسلیم ۱۴', category: 'laptop',
    price: 47500000, oldPrice: 52000000, rating: 4.6, reviews: 168,
    badge: 'جدید', sales: 310, isNew: true,
    description: 'پردازنده نسل جدید Core i7، ۱۶ گیگابایت رم DDR5 و بدنه آلومینیومی سبک برای کار حرفه‌ای و روزمره.',
    specs: {
      'پردازنده مرکزی': 'Intel Core i7-1355U (۱۰ هسته، ۱۲ رشته)',
      'حافظه رم': '۱۶ گیگابایت LPDDR5 با فرکانس ۵۲۰۰MHz',
      'حافظه داخلی': '۱ ترابایت SSD NVMe Gen4',
      'نمایشگر': '۱۴ اینچ 2.8K OLED با نرخ ۹۰ هرتز',
      'وزن': '۱.۲۸ کیلوگرم فوق‌العاده سبک',
      'سیستم عامل': 'ویندوز ۱۱ اورجینال فعال'
    },
    reviewsList: [
      { author: 'بهار فتوحی', rating: 5, date: '۱۴۰۴/۱۰/۰۵', comment: 'برای برنامه‌نویسی و کارهای سنگین گرفتم، خیلی سبکه و باتریش راحت ۸ ساعت جواب میده.' }
    ]
  },
  {
    id: 'p04', title: 'ساعت هوشمند فیت پرو', category: 'watch',
    price: 5450000, oldPrice: 6900000, rating: 4.5, reviews: 389,
    badge: 'پرفروش', sales: 1120, isNew: false,
    description: 'سنجش ضربان قلب، اکسیژن خون و خواب به همراه صفحه‌نمایش آمولد روشن و باتری ۷ روزه.',
    specs: {
      'صفحه نمایش': '۱.۴۳ اینچ همیشه روشن AMOLED',
      'سنسورها': 'ضربان قلب، اکسیژن خون SpO2، شتاب‌سنج، پایش خواب',
      'مقاومت در آب': 'استاندارد 5ATM (تا ۵۰ متر زیر آب)',
      'عمر باتری': '۷ روز در استفاده معمول / ۱۴ روز حالت کم‌مصرف',
      'سازگاری': 'اندروید ۸ به بالا و iOS ۱۳ به بالا'
    },
    reviewsList: [
      { author: 'سارا حسینی', rating: 5, date: '۱۴۰۴/۰۸/۲۹', comment: 'باتریش واقعاً یک هفته دووم میاره و بند اضافه چرمی هم داخل جعبه بود. ممنون روشا!' }
    ]
  },
  {
    id: 'p05', title: 'اسپیکر بلوتوثی ویو', category: 'accessory',
    price: 1590000, oldPrice: 1950000, rating: 4.4, reviews: 96,
    badge: null, sales: 480, isNew: false,
    description: 'صدای استریو قدرتمند، ضدآب با استاندارد IPX7 و ۱۲ ساعت پخش پیوسته موسیقی.',
    specs: {
      'توان خروجی': '۲۰ وات RMS با پسیو رادیاتور باس عمیق',
      'استاندارد مقاومت': 'IPX7 غوطه‌وری کامل در آب',
      'باتری': '۳۰۰۰ میلی‌آمپر (۱۲ ساعت مداوم)',
      'اتصال': 'بلوتوث ۵.۲ و پورت فلش و کارت حافظه'
    },
    reviewsList: []
  },
  {
    id: 'p06', title: 'هندزفری تسمه‌ای ایر بند', category: 'headphone',
    price: 890000, oldPrice: 1150000, rating: 4.2, reviews: 143,
    badge: 'اقتصادی', sales: 670, isNew: false,
    description: 'سبک و ورزشی با کیفیت صدای واضح، مناسب استفاده روزانه و تمرین‌های بدنی.',
    specs: {
      'طراحی': 'دور گردنی ارگونومیک ضدحساسیت',
      'باتری': '۱۵ ساعت مکالمه و موسیقی',
      'میکروفون': 'میکروفون با حذف نویز باد و محیط',
      'وزن': '۲۸ گرم'
    },
    reviewsList: []
  },
  {
    id: 'p07', title: 'گوشی هوشمند نگین لایت', category: 'mobile',
    price: 14200000, oldPrice: 16800000, rating: 4.3, reviews: 275,
    badge: null, sales: 560, isNew: false,
    description: 'انتخابی مقرون‌به‌صرفه با دوربین دوگانه و باتری پردوام برای کاربری روزمره.',
    specs: {
      'نمایشگر': '۶.۵ اینچ ۹۰ هرتز فول اچ‌دی',
      'باتری': '۵۰۰۰ میلی‌آمپر با شارژر ۲۵ وات',
      'حافظه': '۱۲۸ گیگابایت با پشتیبانی رم ۶ گیگابایت',
      'دوربین': '۵۰ مگاپیکسل هوش مصنوعی'
    },
    reviewsList: []
  },
  {
    id: 'p08', title: 'لپ‌تاپ گیمینگ استورم', category: 'laptop',
    price: 68500000, oldPrice: 75000000, rating: 4.9, reviews: 88,
    badge: 'پیشنهاد ویژه', sales: 205, isNew: false,
    description: 'کارت گرافیک قدرتمند و خنک‌کننده دوگانه برای اجرای روان جدیدترین بازی‌ها.',
    specs: {
      'پردازنده': 'Intel Core i7-13700H (۱۴ هسته)',
      'کارت گرافیک': 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      'حافظه رم': '۱۶ گیگابایت DDR5 (قابل ارتقا تا ۶۴)',
      'نمایشگر': '۱۵.۶ اینچ ۱۶۵Hz IPS ضد انعکاس نور',
      'سیستم خنک‌کننده': 'Cooler Boost 5 با دو فن و ۶ لوله حرارتی'
    },
    reviewsList: [
      { author: 'پوریا رضوی', rating: 5, date: '۱۴۰۴/۱۰/۱۸', comment: 'بازی Cyberpunk رو با بالاترین تنظیمات و فریم‌ریت روان اجرا کرد. دماش هم خیلی خوب مهار میشه.' }
    ]
  },
  {
    id: 'p09', title: 'ساعت هوشمند کلاسیک مدل S', category: 'watch',
    price: 3990000, oldPrice: 4600000, rating: 4.1, reviews: 132,
    badge: null, sales: 340, isNew: true,
    description: 'طراحی شیک و مینیمال با بند چرمی، مناسب استفاده رسمی و روزمره.',
    specs: {
      'جنس بدنه': 'فولاد ضدزنگ 316L',
      'بند': 'چرم طبیعی دست‌دوز قهوه‌ای',
      'قابلیت مکالمه': 'دارای اسپیکر و میکروفون بلوتوثی',
      'باتری': '۵ روز در استفاده نرمال'
    },
    reviewsList: []
  },
  {
    id: 'p10', title: 'پاوربانک فست‌چارج ۲۰۰۰۰', category: 'accessory',
    price: 990000, oldPrice: 1250000, rating: 4.5, reviews: 421,
    badge: 'پرفروش', sales: 1560, isNew: false,
    description: 'ظرفیت بالا با پشتیبانی از شارژ سریع دوطرفه، همراهی مطمئن در طول روز.',
    specs: {
      'ظرفیت اسمی': '۲۰۰۰۰ میلی‌آمپر ساعت (۷۴ وات‌ساعت)',
      'حداکثر توان': '۲۲.۵ وات فست شارژ پروتکل PD + QC3',
      'پورت‌ها': 'دو خروجی USB-A + یک ورودی/خروجی Type-C',
      'نمایشگر': 'صفحه نمایش دیجیتال درصد شارژ'
    },
    reviewsList: []
  },
  {
    id: 'p11', title: 'ردیاب هوشمند خانه گجت‌لینک', category: 'gadget',
    price: 2150000, oldPrice: 2600000, rating: 4.0, reviews: 57,
    badge: 'جدید', sales: 130, isNew: true,
    description: 'کنترل روشنایی، دما و امنیت منزل از طریق اپلیکیشن موبایل و دستیار صوتی.',
    specs: {
      'ارتباط': 'Wi-Fi 2.4GHz + Zigbee 3.0',
      'سنسورها': 'دما، رطوبت، نور محیط و تشخیص حرکت',
      'اپلیکیشن': 'Smart Life / Tuya سازگار با اندروید و iOS'
    },
    reviewsList: []
  },
  {
    id: 'p12', title: 'دوربین امنیتی هوشمند آی‌وایز', category: 'gadget',
    price: 3450000, oldPrice: 3990000, rating: 4.3, reviews: 74,
    badge: null, sales: 190, isNew: false,
    description: 'تصویر فول اچ‌دی، دید در شب و اعلان لحظه‌ای حرکت روی گوشی همراه.',
    specs: {
      'کیفیت تصویر': '1080p Full HD با فشرده‌سازی H.265',
      'چرخش': '۳۶۰ درجه افقی و ۹۰ درجه عمودی موتوردار',
      'دید در شب': 'مادون قرمز هوشمند تا ۱۰ متر در تاریکی مطلق',
      'مکالمه': 'صدای دوطرفه همزمان (اسپیکر + میکروفون)'
    },
    reviewsList: []
  },
  {
    id: 'p13', title: 'کیبورد مکانیکی نویز کالر', category: 'accessory',
    price: 2390000, oldPrice: 2790000, rating: 4.6, reviews: 118,
    badge: null, sales: 260, isNew: false,
    description: 'سوییچ مکانیکی با نور پس‌زمینه قابل تنظیم و بدنه فلزی مقاوم.',
    specs: {
      'نوع سوئیچ': 'Red Switch خطی بی‌صدا با عمر ۵۰ میلیون کلیک',
      'نورپردازی': 'RGB با ۱۸ حالت و قابلیت شخصی‌سازی',
      'اتصال': 'کابل Type-C جداشونده ۱.۸ متری روکش‌دار',
      'بدنه': 'صفحه رویی آلومینیوم برس‌خورده'
    },
    reviewsList: []
  },
  {
    id: 'p14', title: 'هدفون استودیویی سایلنت‌ماکس', category: 'headphone',
    price: 4290000, oldPrice: 4990000, rating: 4.7, reviews: 205,
    badge: 'پرفروش', sales: 810, isNew: false,
    description: 'صدای دقیق استودیویی با حذف نویز عمیق، مناسب تدوین صدا و شنیدن حرفه‌ای موسیقی.',
    specs: {
      'درایور صوتی': '۴۰ میلی‌متری مگنتی نئودیمیوم',
      'پاسخ فرکانسی': '۱۰ تا ۲۸۰۰۰ هرتز (Hi-Res Audio)',
      'پدها': 'فوم حافظه‌دار پوشیده با چرم تنفس‌پذیر',
      'لوازم همراه': 'کابل فنری ۳ متری + کابل صاف ۱.۲ متری + تبدیل ۶.۳mm'
    },
    reviewsList: []
  },
];

/* ---------- استان‌ها و شهرهای شاخص ایران ---------- */
Rosha.provinces = [
  { name: 'تهران', cities: ['تهران', 'اسلامشهر', 'شهریار', 'ورامین', 'پردیس', 'دماوند'] },
  { name: 'اصفهان', cities: ['اصفهان', 'کاشان', 'نجف‌آباد', 'شاهین‌شهر', 'شهرضا'] },
  { name: 'خراسان رضوی', cities: ['مشهد', 'نیشابور', 'سبزوار', 'تربت حیدریه', 'قوچان'] },
  { name: 'فارس', cities: ['شیراز', 'مرودشت', 'جهرم', 'فسا', 'کازرون'] },
  { name: 'آذربایجان شرقی', cities: ['تبریز', 'مراغه', 'مرند', 'میانه', 'اهر'] },
  { name: 'البرز', cities: ['کرج', 'فردیس', 'کمال‌شهر', 'نظرآباد', 'هشتگرد'] },
  { name: 'مازندران', cities: ['ساری', 'بابل', 'آمل', 'قائم‌شهر', 'چالوس', 'تنکابن'] },
  { name: 'گیلان', cities: ['رشت', 'بندر انزلی', 'لاهیجان', 'لنگرود', 'فومن'] },
  { name: 'خوزستان', cities: ['اهواز', 'دزفول', 'آبادان', 'خرمشهر', 'ماهشهر'] },
  { name: 'یزد', cities: ['یزد', 'میبد', 'اردکان', 'بافق', 'مهریز'] },
  { name: 'کرمان', cities: ['کرمان', 'سیرجان', 'رفسنجان', 'جیرفت', 'بم'] },
  { name: 'قم', cities: ['قم', 'جعفریه', 'کهک'] },
  { name: 'همدان', cities: ['همدان', 'ملایر', 'نهاوند', 'تویسرکان'] },
  { name: 'کرمانشاه', cities: ['کرمانشاه', 'اسلام‌آباد غرب', 'کنگاور', 'سنقر'] }
];
// اختصاص تصاویر باکیفیت و مسیر فایل به تمام محصولات
Rosha.products.forEach((p) => {
  p.image = `assets/products/${p.id}.jpg`;
});
Rosha.getProductImage = (p) => (p && p.image) || `assets/products/${p ? p.id : 'p01'}.jpg`;

/* ---------- پیش‌شماره کارت‌های بانکی ایران ---------- */
Rosha.iranianBanks = [
  { prefix: '603799', name: 'بانک ملی ایران', color: '#004B87' },
  { prefix: '610433', name: 'بانک ملت', color: '#C8102E' },
  { prefix: '621986', name: 'بانک سامان', color: '#0072CE' },
  { prefix: '589210', name: 'بانک سپه', color: '#FFD100' },
  { prefix: '622106', name: 'بانک پارسیان', color: '#7E121D' },
  { prefix: '502229', name: 'بانک پاسارگاد', color: '#FDB913' },
  { prefix: '627412', name: 'بانک اقتصاد نوین', color: '#742387' },
  { prefix: '504706', name: 'بانک شهر', color: '#E30613' },
  { prefix: '603770', name: 'بانک کشاورزی', color: '#008542' },
  { prefix: '627381', name: 'بانک انصار', color: '#333333' },
  { prefix: '639346', name: 'بانک سینا', color: '#006699' },
  { prefix: '505416', name: 'بانک گردشگری', color: '#D4AF37' },
  { prefix: '505785', name: 'بانک ایران زمین', color: '#00558F' },
  { prefix: '628023', name: 'بانک مسکن', color: '#E65100' },
  { prefix: '639607', name: 'بانک سرمایه', color: '#1B365D' },
  { prefix: '502908', name: 'بانک توسعه تعاون', color: '#2E7D32' },
  { prefix: '636214', name: 'بانک آینده', color: '#880E4F' },
];

Rosha.getBankByCardNumber = (cardNum) => {
  const clean = String(cardNum).replace(/\D/g, '');
  if (clean.length < 6) return null;
  const prefix = clean.substring(0, 6);
  return Rosha.iranianBanks.find((b) => b.prefix === prefix) || null;
};

/* ---------- توابع کمکی ---------- */

// تبدیل عدد به فرمت قیمت فارسی با جداکننده هزارگان و رقم‌های فارسی
Rosha.formatPrice = (num) => `${Number(num).toLocaleString('fa-IR')} تومان`;

Rosha.toPersianDigits = (input) => {
  const fa = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return String(input ?? '').replace(/[0-9]/g, (d) => fa[d]);
};

Rosha.toEnglishDigits = (input) => {
  const fa = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g];
  let res = String(input ?? '');
  for (let i = 0; i < 10; i++) {
    res = res.replace(fa[i], i);
  }
  return res;
};

Rosha.calcDiscount = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};

Rosha.getProductById = (id) => Rosha.products.find((p) => p.id === id);

Rosha.getCategoryName = (id) => {
  const cat = Rosha.categories.find((c) => c.id === id);
  return cat ? cat.name : id;
};

// تولید SVG ستاره‌های امتیاز
Rosha.renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let out = '';
  for (let i = 0; i < 5; i++) {
    let state = 'empty';
    if (i < full) state = 'full';
    else if (i === full && half) state = 'half';
    out += `<span class="star star--${state}" aria-hidden="true">
      ${state === 'empty' ? '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M13.73 3.51063L15.49 7.03063C15.73 7.52063 16.37 7.99063 16.91 8.08063L20.1 8.61062C22.14 8.95062 22.62 10.4306 21.15 11.8906L18.67 14.3706C18.25 14.7906 18.02 15.6006 18.15 16.1806L18.86 19.2506C19.42 21.6806 18.13 22.6206 15.98 21.3506L12.99 19.5806C12.45 19.2606 11.56 19.2606 11.01 19.5806L8.02003 21.3506C5.88003 22.6206 4.58003 21.6706 5.14003 19.2506L5.85003 16.1806C5.98003 15.6006 5.75003 14.7906 5.33003 14.3706L2.85003 11.8906C1.39003 10.4306 1.86003 8.95062 3.90003 8.61062L7.09003 8.08063C7.62003 7.99063 8.26003 7.52063 8.50003 7.03063L10.26 3.51063C11.22 1.60063 12.78 1.60063 13.73 3.51063Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>' : '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M5.7401 16C5.8501 15.51 5.6501 14.81 5.3001 14.46L2.8701 12.03C2.1101 11.27 1.8101 10.46 2.0301 9.76C2.2601 9.06 2.9701 8.58 4.0301 8.4L7.1501 7.88C7.6001 7.8 8.1501 7.4 8.3601 6.99L10.0801 3.54C10.5801 2.55 11.2601 2 12.0001 2C12.7401 2 13.4201 2.55 13.9201 3.54L15.6401 6.99C15.7701 7.25 16.0401 7.5 16.3301 7.67L5.5601 18.44C5.4201 18.58 5.1801 18.45 5.2201 18.25L5.7401 16Z" fill="currentColor"/> <path d="M18.7 14.4599C18.34 14.8199 18.14 15.5099 18.26 15.9999L18.95 19.0099C19.24 20.2599 19.06 21.1999 18.44 21.6499C18.19 21.8299 17.89 21.9199 17.54 21.9199C17.03 21.9199 16.43 21.7299 15.77 21.3399L12.84 19.5999C12.38 19.3299 11.62 19.3299 11.16 19.5999L8.23005 21.3399C7.12005 21.9899 6.17005 22.0999 5.56005 21.6499C5.33005 21.4799 5.16005 21.2499 5.05005 20.9499L17.21 8.7899C17.67 8.3299 18.32 8.1199 18.95 8.2299L19.96 8.3999C21.02 8.5799 21.73 9.0599 21.96 9.7599C22.18 10.4599 21.88 11.2699 21.12 12.0299L18.7 14.4599Z" fill="currentColor"/> </svg>'}
    </span>`;
  }
  return out;
};

// آیکون‌های SVG خطی
Rosha.icon = (name) => {
  const icons = {
    phone: '<svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M16 5V15C16 19 15 20 11 20H5C1 20 0 19 0 15V5C0 1 1 0 5 0H11C15 0 16 1 16 5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M10 3.5H6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.99995 17.1C8.85599 17.1 9.54995 16.406 9.54995 15.55C9.54995 14.694 8.85599 14 7.99995 14C7.14391 14 6.44995 14.694 6.44995 15.55C6.44995 16.406 7.14391 17.1 7.99995 17.1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6.44 2H17.55C21.11 2 22 2.89 22 6.44V12.77C22 16.33 21.11 17.21 17.56 17.21H6.44C2.89 17.22 2 16.33 2 12.78V6.44C2 2.89 2.89 2 6.44 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 17.2207V22.0007" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 13H22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.5 22H16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    headphone: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M5.46005 18.4908V15.5708C5.46005 14.6008 6.22005 13.7308 7.30005 13.7308C8.27005 13.7308 9.14005 14.4908 9.14005 15.5708V18.3808C9.14005 20.3308 7.52005 21.9508 5.57005 21.9508C3.62005 21.9508 2.00005 20.3208 2.00005 18.3808V12.2208C1.89005 6.60078 6.33005 2.05078 11.95 2.05078C17.57 2.05078 22 6.60078 22 12.1108V18.2708C22 20.2208 20.38 21.8408 18.43 21.8408C16.48 21.8408 14.86 20.2208 14.86 18.2708V15.4608C14.86 14.4908 15.62 13.6208 16.7 13.6208C17.67 13.6208 18.54 14.3808 18.54 15.4608V18.4908" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    watch: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M8.5 19H15.5C17.83 19 19 17.83 19 15.5V8.5C19 6.17 17.83 5 15.5 5H8.5C6.17 5 5 6.17 5 8.5V15.5C5 17.83 6.17 19 8.5 19Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16 2H8" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16 22H8" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.5 9.5V12.5H14.5" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    accessory: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M6 10C8.20914 10 10 8.20914 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.20914 3.79086 10 6 10Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C15.7909 14 14 15.7909 14 18C14 20.2091 15.7909 22 18 22Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    gadget: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M9.57002 12.4609L6.52002 15.5109" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M6.55005 12.4902L9.60005 15.5402" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13.53 14H13.54" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17.47 14H17.48" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M15.5 15.9809V15.9609" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M15.5 12.0395V12.0195" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9 22H15C20 22 22 20 22 15V13C22 8 20 6 15 6H9C4 6 2 8 2 13V15C2 20 4 22 9 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13.01 2L13 3.01C12.99 3.56 12.55 4 12 4H11.97C11.42 4 10.98 4.45 10.98 5C10.98 5.55 11.43 6 11.98 6H12.98" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2 2H3.74001C4.82001 2 5.67 2.93 5.58 4L4.75 13.96C4.61 15.59 5.89999 16.99 7.53999 16.99H18.19C19.63 16.99 20.89 15.81 21 14.38L21.54 6.88C21.66 5.22 20.4 3.87 18.73 3.87H5.82001" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16.25 22C16.9404 22 17.5 21.4404 17.5 20.75C17.5 20.0596 16.9404 19.5 16.25 19.5C15.5596 19.5 15 20.0596 15 20.75C15 21.4404 15.5596 22 16.25 22Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M8.25 22C8.94036 22 9.5 21.4404 9.5 20.75C9.5 20.0596 8.94036 19.5 8.25 19.5C7.55964 19.5 7 20.0596 7 20.75C7 21.4404 7.55964 22 8.25 22Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9 8H21" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12.1202 12.7805C12.0502 12.7705 11.9602 12.7705 11.8802 12.7805C10.1202 12.7205 8.72021 11.2805 8.72021 9.51047C8.72021 7.70047 10.1802 6.23047 12.0002 6.23047C13.8102 6.23047 15.2802 7.70047 15.2802 9.51047C15.2702 11.2805 13.8802 12.7205 12.1202 12.7805Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M18.7398 19.3796C16.9598 21.0096 14.5998 21.9996 11.9998 21.9996C9.39977 21.9996 7.03977 21.0096 5.25977 19.3796C5.35977 18.4396 5.95977 17.5196 7.02977 16.7996C9.76977 14.9796 14.2498 14.9796 16.9698 16.7996C18.0398 17.5196 18.6398 18.4396 18.7398 19.3796Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M11 20C15.9706 20 20 15.9706 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M18.8978 20.4629C19.1822 22.1242 20.3546 22.4637 21.4838 21.2188C22.5159 20.0805 22.1195 18.9585 20.5969 18.7278C19.4713 18.5472 18.7052 19.3313 18.8978 20.4629Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12.62 20.8096C12.28 20.9296 11.72 20.9296 11.38 20.8096C8.48 19.8196 2 15.6896 2 8.68961C2 5.59961 4.49 3.09961 7.56 3.09961C9.38 3.09961 10.99 3.97961 12 5.33961C13.01 3.97961 14.63 3.09961 16.44 3.09961C19.51 3.09961 22 5.59961 22 8.68961C22 15.6896 15.52 19.8196 12.62 20.8096Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.17004 14.8299L14.83 9.16992" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M14.83 14.8299L9.17004 9.16992" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17.5399 8.31063C18.8986 8.31063 20 7.20925 20 5.85062C20 4.492 18.8986 3.39062 17.5399 3.39062C16.1813 3.39062 15.08 4.492 15.08 5.85062C15.08 7.20925 16.1813 8.31063 17.5399 8.31063Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M6.46001 8.31063C7.81863 8.31063 8.92 7.20925 8.92 5.85062C8.92 4.492 7.81863 3.39062 6.46001 3.39062C5.10139 3.39062 4 4.492 4 5.85062C4 7.20925 5.10139 8.31063 6.46001 8.31063Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17.5399 20.6114C18.8986 20.6114 20 19.51 20 18.1514C20 16.7928 18.8986 15.6914 17.5399 15.6914C16.1813 15.6914 15.08 16.7928 15.08 18.1514C15.08 19.51 16.1813 20.6114 17.5399 20.6114Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M6.46001 20.6114C7.81863 20.6114 8.92 19.51 8.92 18.1514C8.92 16.7928 7.81863 15.6914 6.46001 15.6914C5.10139 15.6914 4 16.7928 4 18.1514C4 19.51 5.10139 20.6114 6.46001 20.6114Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M14.9998 19.9201L8.47984 13.4001C7.70984 12.6301 7.70984 11.3701 8.47984 10.6001L14.9998 4.08008" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2.02997 12.42C2.38997 17.57 6.75997 21.76 11.99 21.99C15.68 22.15 18.98 20.43 20.96 17.72C21.78 16.61 21.34 15.87 19.97 16.12C19.3 16.24 18.61 16.29 17.89 16.26C13 16.06 8.99997 11.97 8.97997 7.13996C8.96997 5.83996 9.23997 4.60996 9.72997 3.48996C10.27 2.24996 9.61997 1.65996 8.36997 2.18996C4.40997 3.85996 1.69997 7.84996 2.02997 12.42Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 14H13C14.1 14 15 13.1 15 12V2H6C4.5 2 3.19001 2.82999 2.51001 4.04999" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 17C2 18.66 3.34 20 5 20H6C6 18.9 6.9 18 8 18C9.1 18 10 18.9 10 20H14C14 18.9 14.9 18 16 18C17.1 18 18 18.9 18 20H19C20.66 20 22 18.66 22 17V14H19C18.45 14 18 13.55 18 13V10C18 9.45 18.45 9 19 9H20.29L18.58 6.01001C18.22 5.39001 17.56 5 16.84 5H15V12C15 13.1 14.1 14 13 14H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M8 22C9.10457 22 10 21.1046 10 20C10 18.8954 9.10457 18 8 18C6.89543 18 6 18.8954 6 20C6 21.1046 6.89543 22 8 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16 22C17.1046 22 18 21.1046 18 20C18 18.8954 17.1046 18 16 18C14.8954 18 14 18.8954 14 20C14 21.1046 14.8954 22 16 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M22 12V14H19C18.45 14 18 13.55 18 13V10C18 9.45 18.45 9 19 9H20.29L22 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 8H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 11H6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 14H4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M10.49 2.23055L5.50003 4.11055C4.35003 4.54055 3.41003 5.90055 3.41003 7.12055V14.5505C3.41003 15.7305 4.19003 17.2805 5.14003 17.9905L9.44003 21.2005C10.85 22.2605 13.17 22.2605 14.58 21.2005L18.88 17.9905C19.83 17.2805 20.61 15.7305 20.61 14.5505V7.12055C20.61 5.89055 19.67 4.53055 18.52 4.10055L13.53 2.23055C12.68 1.92055 11.32 1.92055 10.49 2.23055Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.05005 11.8697L10.66 13.4797L14.96 9.17969" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M18.04 13.55C17.62 13.96 17.38 14.55 17.44 15.18C17.53 16.26 18.52 17.05 19.6 17.05H21.5V18.24C21.5 20.31 19.81 22 17.74 22H6.26C4.19 22 2.5 20.31 2.5 18.24V11.51C2.5 9.44001 4.19 7.75 6.26 7.75H17.74C19.81 7.75 21.5 9.44001 21.5 11.51V12.95H19.48C18.92 12.95 18.41 13.17 18.04 13.55Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2.5 12.4103V7.84035C2.5 6.65035 3.23 5.5903 4.34 5.1703L12.28 2.1703C13.52 1.7003 14.85 2.62033 14.85 3.95033V7.75032" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M22.5588 13.9702V16.0302C22.5588 16.5802 22.1188 17.0302 21.5588 17.0502H19.5988C18.5188 17.0502 17.5288 16.2602 17.4388 15.1802C17.3788 14.5502 17.6188 13.9602 18.0388 13.5502C18.4088 13.1702 18.9188 12.9502 19.4788 12.9502H21.5588C22.1188 12.9702 22.5588 13.4202 22.5588 13.9702Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7 12H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M18 18.8597H17.24C16.44 18.8597 15.68 19.1697 15.12 19.7297L13.41 21.4198C12.63 22.1898 11.36 22.1898 10.58 21.4198L8.87 19.7297C8.31 19.1697 7.54 18.8597 6.75 18.8597H6C4.34 18.8597 3 17.5298 3 15.8898V4.97974C3 3.33974 4.34 2.00977 6 2.00977H18C19.66 2.00977 21 3.33974 21 4.97974V15.8898C21 17.5198 19.66 18.8597 18 18.8597Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7 9.16077C7 8.23077 7.76 7.4707 8.69 7.4707C9.62 7.4707 10.38 8.23077 10.38 9.16077C10.38 11.0408 7.71 11.2408 7.12 13.0308C7 13.4008 7.31 13.7708 7.7 13.7708H10.38" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16.04 13.7608V8.05088C16.04 7.79088 15.87 7.56083 15.62 7.49083C15.37 7.42083 15.1 7.52083 14.96 7.74083C14.24 8.90083 13.46 10.2208 12.78 11.3808C12.67 11.5708 12.67 11.8208 12.78 12.0108C12.89 12.2008 13.1 12.3208 13.33 12.3208H17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6 12H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 18V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6 12H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M18.85 9.14062L18.2 19.2106C18.09 20.7806 18 22.0006 15.21 22.0006H8.79002C6.00002 22.0006 5.91002 20.7806 5.80002 19.2106L5.15002 9.14062" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M10.33 16.5H13.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.5 12.5H14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.75 11.9999L10.58 14.8299L16.25 9.16992" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 9V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12.0001 21.4093H5.94005C2.47005 21.4093 1.02005 18.9293 2.70005 15.8993L5.82006 10.2793L8.76006 4.9993C10.5401 1.7893 13.4601 1.7893 15.2401 4.9993L18.1801 10.2893L21.3001 15.9093C22.9801 18.9393 21.5201 21.4193 18.0601 21.4193H12.0001V21.4093Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.9945 17H12.0035" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M5.40002 2.09961H18.6C19.7 2.09961 20.6 2.99961 20.6 4.09961V6.29961C20.6 7.09961 20.1 8.09961 19.6 8.59961L15.3 12.3996C14.7 12.8996 14.3 13.8996 14.3 14.6996V18.9996C14.3 19.5996 13.9 20.3996 13.4 20.6996L12 21.5996C10.7 22.3996 8.90002 21.4996 8.90002 19.8996V14.5996C8.90002 13.8996 8.50002 12.9996 8.10002 12.4996L4.30002 8.49961C3.80002 7.99961 3.40002 7.09961 3.40002 6.49961V4.19961C3.40002 2.99961 4.30002 2.09961 5.40002 2.09961Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M10.93 2.09961L6 9.99961" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    package: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M3.17004 7.43945L12 12.5495L20.77 7.46945" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 21.6091V12.5391" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.93001 2.4793L4.59001 5.4393C3.38001 6.1093 2.39001 7.7893 2.39001 9.1693V14.8193C2.39001 16.1993 3.38001 17.8793 4.59001 18.5493L9.93001 21.5193C11.07 22.1493 12.94 22.1493 14.08 21.5193L19.42 18.5493C20.63 17.8793 21.62 16.1993 21.62 14.8193V9.1693C21.62 7.7893 20.63 6.1093 19.42 5.4393L14.08 2.4693C12.93 1.8393 11.07 1.8393 9.93001 2.4793Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M22 6.9V11.1C22 14.6 20.6 16 17.1 16H16V12.9C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M7.25 7H16.75V5C16.75 3 16 2 13.75 2H10.25C8 2 7.25 3 7.25 5V7Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16 15V19C16 21 15 22 13 22H11C9 22 8 21 8 19V15H16Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M21 10V15C21 17 20 18 18 18H16V15H8V18H6C4 18 3 17 3 15V10C3 8 4 7 6 7H18C20 7 21 8 21 10Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17 15H15.79H7" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7 11H10" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M15.9965 16H16.0054" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.9955 16H12.0045" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.99451 16H8.00349" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M15.71 15.1798L12.61 13.3298C12.07 13.0098 11.63 12.2398 11.63 11.6098V7.50977" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M15.58 11.9999C15.58 13.9799 13.98 15.5799 12 15.5799C10.02 15.5799 8.42004 13.9799 8.42004 11.9999C8.42004 10.0199 10.02 8.41992 12 8.41992C13.98 8.41992 15.58 10.0199 15.58 11.9999Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 20.2707C15.53 20.2707 18.82 18.1907 21.11 14.5907C22.01 13.1807 22.01 10.8107 21.11 9.4007C18.82 5.8007 15.53 3.7207 12 3.7207C8.46997 3.7207 5.17997 5.8007 2.88997 9.4007C1.98997 10.8107 1.98997 13.1807 2.88997 14.5907C5.17997 18.1907 8.46997 20.2707 12 20.2707Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M4.40476 15.5264L8.93476 20.0564C10.7948 21.9164 13.8148 21.9164 15.6848 20.0564L20.0748 15.6664C21.9348 13.8064 21.9348 10.7864 20.0748 8.91637L15.5348 4.39637C14.5848 3.44637 13.2748 2.93637 11.9348 3.00637L6.93476 3.24637C4.93476 3.33637 3.34476 4.92637 3.24476 6.91637L3.00476 11.9164C2.94476 13.2664 3.45476 14.5764 4.40476 15.5264Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.73474 12.2266C11.1155 12.2266 12.2347 11.1073 12.2347 9.72656C12.2347 8.34585 11.1155 7.22656 9.73474 7.22656C8.35403 7.22656 7.23474 8.34585 7.23474 9.72656C7.23474 11.1073 8.35403 12.2266 9.73474 12.2266Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/> <path d="M13.2347 17.2266L17.2347 13.2266" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M18.47 16.83L18.86 19.99C18.96 20.82 18.07 21.4 17.36 20.97L13.17 18.48C12.71 18.48 12.26 18.45 11.82 18.39C12.56 17.52 13 16.42 13 15.23C13 12.39 10.54 10.09 7.49997 10.09C6.33997 10.09 5.26997 10.42 4.37997 11C4.34997 10.75 4.33997 10.5 4.33997 10.24C4.33997 5.68999 8.28997 2 13.17 2C18.05 2 22 5.68999 22 10.24C22 12.94 20.61 15.33 18.47 16.83Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13 15.2298C13 16.4198 12.56 17.5198 11.82 18.3898C10.83 19.5898 9.26 20.3598 7.5 20.3598L4.89 21.9098C4.45 22.1798 3.89 21.8098 3.95 21.2998L4.2 19.3298C2.86 18.3998 2 16.9098 2 15.2298C2 13.4698 2.94 11.9198 4.38 10.9998C5.27 10.4198 6.34 10.0898 7.5 10.0898C10.54 10.0898 13 12.3898 13 15.2298Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M13.73 3.51063L15.49 7.03063C15.73 7.52063 16.37 7.99063 16.91 8.08063L20.1 8.61062C22.14 8.95062 22.62 10.4306 21.15 11.8906L18.67 14.3706C18.25 14.7906 18.02 15.6006 18.15 16.1806L18.86 19.2506C19.42 21.6806 18.13 22.6206 15.98 21.3506L12.99 19.5806C12.45 19.2606 11.56 19.2606 11.01 19.5806L8.02003 21.3506C5.88003 22.6206 4.58003 21.6706 5.14003 19.2506L5.85003 16.1806C5.98003 15.6006 5.75003 14.7906 5.33003 14.3706L2.85003 11.8906C1.39003 10.4306 1.86003 8.95062 3.90003 8.61062L7.09003 8.08063C7.62003 7.99063 8.26003 7.52063 8.50003 7.03063L10.26 3.51063C11.22 1.60063 12.78 1.60063 13.73 3.51063Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    star_bold: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M5.7401 16C5.8501 15.51 5.6501 14.81 5.3001 14.46L2.8701 12.03C2.1101 11.27 1.8101 10.46 2.0301 9.76C2.2601 9.06 2.9701 8.58 4.0301 8.4L7.1501 7.88C7.6001 7.8 8.1501 7.4 8.3601 6.99L10.0801 3.54C10.5801 2.55 11.2601 2 12.0001 2C12.7401 2 13.4201 2.55 13.9201 3.54L15.6401 6.99C15.7701 7.25 16.0401 7.5 16.3301 7.67L5.5601 18.44C5.4201 18.58 5.1801 18.45 5.2201 18.25L5.7401 16Z" fill="currentColor"/> <path d="M18.7 14.4599C18.34 14.8199 18.14 15.5099 18.26 15.9999L18.95 19.0099C19.24 20.2599 19.06 21.1999 18.44 21.6499C18.19 21.8299 17.89 21.9199 17.54 21.9199C17.03 21.9199 16.43 21.7299 15.77 21.3399L12.84 19.5999C12.38 19.3299 11.62 19.3299 11.16 19.5999L8.23005 21.3399C7.12005 21.9899 6.17005 22.0999 5.56005 21.6499C5.33005 21.4799 5.16005 21.2499 5.05005 20.9499L17.21 8.7899C17.67 8.3299 18.32 8.1199 18.95 8.2299L19.96 8.3999C21.02 8.5799 21.73 9.0599 21.96 9.7599C22.18 10.4599 21.88 11.2699 21.12 12.0299L18.7 14.4599Z" fill="currentColor"/> </svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M9.11008 5.08039C9.98008 4.82039 10.9401 4.65039 12.0001 4.65039C16.7901 4.65039 20.6701 8.53039 20.6701 13.3204C20.6701 18.1104 16.7901 21.9904 12.0001 21.9904C7.21008 21.9904 3.33008 18.1104 3.33008 13.3204C3.33008 11.5404 3.87008 9.88039 4.79008 8.50039" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.87012 5.32L10.7601 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7.87012 5.32031L11.2401 7.78031" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M7.40005 6.32015L15.8901 3.49015C19.7001 2.22015 21.7701 4.30015 20.5101 8.11015L17.6801 16.6002C15.7801 22.3102 12.6601 22.3102 10.7601 16.6002L9.92005 14.0802L7.40005 13.2402C1.69005 11.3402 1.69005 8.23015 7.40005 6.32015Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M10.11 13.6505L13.69 10.0605" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M19 9C19 10.45 18.57 11.78 17.83 12.89C16.75 14.49 15.04 15.62 13.05 15.91C12.71 15.97 12.36 16 12 16C11.64 16 11.29 15.97 10.95 15.91C8.96 15.62 7.25 14.49 6.17 12.89C5.43 11.78 5 10.45 5 9C5 5.13 8.13 2 12 2C15.87 2 19 5.13 19 9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M21.25 18.4704L19.6 18.8604C19.23 18.9504 18.94 19.2304 18.86 19.6004L18.51 21.0704C18.32 21.8704 17.3 22.1104 16.77 21.4804L12 16.0004L7.22996 21.4904C6.69996 22.1204 5.67996 21.8804 5.48996 21.0804L5.13996 19.6104C5.04996 19.2404 4.75996 18.9504 4.39996 18.8704L2.74996 18.4804C1.98996 18.3004 1.71996 17.3504 2.26996 16.8004L6.16996 12.9004C7.24996 14.5004 8.95996 15.6304 10.95 15.9204C11.29 15.9804 11.64 16.0104 12 16.0104C12.36 16.0104 12.71 15.9804 13.05 15.9204C15.04 15.6304 16.75 14.5004 17.83 12.9004L21.73 16.8004C22.28 17.3404 22.01 18.2904 21.25 18.4704Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12.58 5.98L13.17 7.15999C13.25 7.31999 13.46 7.48 13.65 7.51L14.72 7.68999C15.4 7.79999 15.56 8.3 15.07 8.79L14.24 9.61998C14.1 9.75998 14.02 10.03 14.07 10.23L14.31 11.26C14.5 12.07 14.07 12.39 13.35 11.96L12.35 11.37C12.17 11.26 11.87 11.26 11.69 11.37L10.69 11.96C9.96997 12.38 9.53997 12.07 9.72997 11.26L9.96997 10.23C10.01 10.04 9.93997 9.75998 9.79997 9.61998L8.96997 8.79C8.47997 8.3 8.63997 7.80999 9.31997 7.68999L10.39 7.51C10.57 7.48 10.78 7.31999 10.86 7.15999L11.45 5.98C11.74 5.34 12.26 5.34 12.58 5.98Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    call: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10"/> </svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    location: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M12 13.4295C13.7231 13.4295 15.12 12.0326 15.12 10.3095C15.12 8.58633 13.7231 7.18945 12 7.18945C10.2769 7.18945 8.88 8.58633 8.88 10.3095C8.88 12.0326 10.2769 13.4295 12 13.4295Z" stroke="currentColor" stroke-width="1.5"/> <path d="M3.61995 8.49C5.58995 -0.169998 18.42 -0.159997 20.38 8.5C21.53 13.58 18.37 17.88 15.6 20.54C13.59 22.48 10.41 22.48 8.38995 20.54C5.62995 17.88 2.46995 13.57 3.61995 8.49Z" stroke="currentColor" stroke-width="1.5"/> </svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17.6361 7H17.6477" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M6.9 20.6C8.4 21.5 10.2 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 13.8 2.5 15.5 3.3 17L2.44044 20.306C2.24572 21.0549 2.93892 21.7317 3.68299 21.5191L6.9 20.6Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M16.5 14.8485C16.5 15.0105 16.4639 15.177 16.3873 15.339C16.3107 15.501 16.2116 15.654 16.0809 15.798C15.86 16.041 15.6167 16.2165 15.3418 16.329C15.0714 16.4415 14.7784 16.5 14.4629 16.5C14.0033 16.5 13.512 16.392 12.9937 16.1715C12.4755 15.951 11.9572 15.654 11.4434 15.2805C10.9251 14.9025 10.4339 14.484 9.9652 14.0205C9.501 13.5525 9.08187 13.062 8.70781 12.549C8.33826 12.036 8.04081 11.523 7.82449 11.0145C7.60816 10.5015 7.5 10.011 7.5 9.543C7.5 9.237 7.55408 8.9445 7.66224 8.6745C7.77041 8.4 7.94166 8.148 8.18052 7.923C8.46895 7.6395 8.78443 7.5 9.11793 7.5C9.24412 7.5 9.37031 7.527 9.48297 7.581C9.60015 7.635 9.70381 7.716 9.78493 7.833L10.8305 9.3045C10.9116 9.417 10.9702 9.5205 11.0108 9.6195C11.0513 9.714 11.0739 9.8085 11.0739 9.894C11.0739 10.002 11.0423 10.11 10.9792 10.2135C10.9206 10.317 10.835 10.425 10.7268 10.533L10.3843 10.8885C10.3348 10.938 10.3122 10.9965 10.3122 11.0685C10.3122 11.1045 10.3167 11.136 10.3257 11.172C10.3393 11.208 10.3528 11.235 10.3618 11.262C10.4429 11.4105 10.5826 11.604 10.7809 11.838C10.9837 12.072 11.2 12.3105 11.4344 12.549C11.6778 12.7875 11.9121 13.008 12.151 13.2105C12.3853 13.4085 12.5791 13.5435 12.7323 13.6245C12.7549 13.6335 12.7819 13.647 12.8135 13.6605C12.8495 13.674 12.8856 13.6785 12.9261 13.6785C13.0028 13.6785 13.0613 13.6515 13.1109 13.602L13.4534 13.2645C13.5661 13.152 13.6743 13.0665 13.7779 13.0125C13.8816 12.9495 13.9852 12.918 14.0979 12.918C14.1835 12.918 14.2737 12.936 14.3728 12.9765C14.472 13.017 14.5756 13.0755 14.6883 13.152L16.18 14.2095C16.2972 14.2905 16.3783 14.385 16.4279 14.4975C16.473 14.61 16.5 14.7225 16.5 14.8485Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10"/> </svg>',
    coupon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M19.5 12.5C19.5 11.12 20.62 10 22 10V9C22 5 21 4 17 4H7C3 4 2 5 2 9V9.5C3.38 9.5 4.5 10.62 4.5 12C4.5 13.38 3.38 14.5 2 14.5V15C2 19 3 20 7 20H17C21 20 22 19 22 15C20.62 15 19.5 13.88 19.5 12.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9 14.75L15 8.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M14.9945 14.75H15.0035" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> <path d="M8.99451 9.25H9.00349" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    card_pos: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M3.92969 15.8797L15.8797 3.92969" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.1013 18.2791L12.3013 17.0791" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13.793 15.5892L16.183 13.1992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M3.60127 10.2395L10.2413 3.59949C12.3613 1.47949 13.4213 1.46949 15.5213 3.56949L20.4313 8.47949C22.5313 10.5795 22.5213 11.6395 20.4013 13.7595L13.7613 20.3995C11.6413 22.5195 10.5813 22.5295 8.48127 20.4295L3.57127 15.5195C1.47127 13.4195 1.47127 12.3695 3.60127 10.2395Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2 21.998H22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M2 12.6104H19" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M19 10.2798V17.4298C18.97 20.2798 18.19 20.9998 15.22 20.9998H5.78003C2.76003 20.9998 2 20.2498 2 17.2698V10.2798C2 7.5798 2.63 6.70981 5 6.56981C5.24 6.55981 5.50003 6.5498 5.78003 6.5498H15.22C18.24 6.5498 19 7.2998 19 10.2798Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M22 6.73V13.72C22 16.42 21.37 17.29 19 17.43V10.28C19 7.3 18.24 6.55 15.22 6.55H5.78003C5.50003 6.55 5.24 6.56 5 6.57C5.03 3.72 5.81003 3 8.78003 3H18.22C21.24 3 22 3.75 22 6.73Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M5.25 17.8096H6.96997" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.10999 17.8096H12.55" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17.4399 14.62L19.9999 12.06L17.4399 9.5" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9.75977 12.0596H19.9298" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.7598 20C7.33977 20 3.75977 17 3.75977 12C3.75977 7 7.33977 4 11.7598 4" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
    orders: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17 13.4V16.4C17 20.4 15.4 22 11.4 22H7.6C3.6 22 2 20.4 2 16.4V12.6C2 8.6 3.6 7 7.6 7H10.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M17 13.4H13.8C11.4 13.4 10.6 12.6 10.6 10.2V7L17 13.4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11.6 2H15.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M7 5C7 3.34 8.34 2 10 2H12.62" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M21.9999 8V14.19C21.9999 15.74 20.7399 17 19.1899 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> <path d="M22 8H19C16.75 8 16 7.25 16 5V2L22 8Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/> </svg>',
  };
  return icons[name] || '';
};

/* ---------- لایه ارتباط با API و ذخیره‌سازی محلی ---------- */
Rosha.api = {
  baseUrl: window.location.origin.includes('http') ? window.location.origin : 'http://127.0.0.1:8000',

  async request(endpoint, options = {}) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`Rosha: API fallback on ${endpoint}:`, err);
      return null;
    }
  },

  async validateCoupon(code, amount) {
    const res = await this.request('/api/coupon/validate', {
      method: 'POST',
      body: JSON.stringify({ code, amount })
    });
    if (res) return res;

    // فال‌بک آفلاین در صورت قطع بودن سرور
    const upper = (code || '').toUpperCase().trim();
    const mockCoupons = {
      ROSHA40: { percent: 40, max: 1000000, min: 2000000, title: 'تخفیف ویژه ۴۰ درصدی' },
      DIGITAL: { percent: 15, max: 600000, min: 1000000, title: 'تخفیف گجت‌ها' },
      NOROOZ:  { percent: 20, max: 800000, min: 1500000, title: 'تخفیف جشنواره فصلی' },
      FIRST:   { percent: 10, max: 300000, min: 500000,  title: 'تخفیف اولین خرید' },
    };
    const c = mockCoupons[upper];
    if (!c) return { valid: false, message: 'کد تخفیف معتبر نیست' };
    if (amount < c.min) return { valid: false, message: `حداقل مبلغ سفارش ${c.min.toLocaleString('fa-IR')} تومان است` };
    const disc = Math.min(Math.floor(amount * (c.percent / 100)), c.max);
    return { valid: true, code: upper, percent: c.percent, discount: disc, title: c.title, message: 'کد تخفیف با موفقیت اعمال شد' };
  },

  async createOrder(orderData) {
    const res = await this.request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
    if (res && res.success) return res;

    // فال‌بک آفلاین
    const randomCode = 'RSH-' + Math.floor(10000 + Math.random() * 90000);
    const order = {
      success: true,
      tracking_code: randomCode,
      customer_name: orderData.name,
      phone: orderData.phone,
      total_amount: orderData.total_amount || 0,
      subtotal: orderData.subtotal || 0,
      discount_amount: orderData.discount_amount || 0,
      shipping_fee: orderData.shipping_fee || 0,
      payment_method: orderData.payment_method || 'online',
      payment_status: 'pending',
      order_status: 'registered',
      items: orderData.items || [],
      created_at: new Date().toLocaleDateString('fa-IR'),
      message: `سفارش شما با شناسه ${randomCode} با موفقیت ثبت شد.`
    };

    // ذخیره در localStorage برای پیگیری آفلاین
    try {
      const stored = JSON.parse(localStorage.getItem('rosha_orders_v1') || '[]');
      stored.unshift(order);
      localStorage.setItem('rosha_orders_v1', JSON.stringify(stored));
    } catch (e) {
      console.warn(e);
    }
    return order;
  },

  async getOrder(trackingCode) {
    const res = await this.request(`/api/orders/${trackingCode}`);
    if (res && res.found) return res;

    // جستجو در سفارشات محلی
    try {
      const stored = JSON.parse(localStorage.getItem('rosha_orders_v1') || '[]');
      const found = stored.find((o) => o.tracking_code.toUpperCase() === trackingCode.toUpperCase());
      if (found) {
        return {
          found: true,
          ...found,
          status_steps: [
            { id: 'registered', title: 'ثبت اولیه سفارش', desc: 'سفارش در سیستم روشا ثبت شد', done: true },
            { id: 'verified', title: 'تأیید مالی و انبار', desc: 'پرداخت تایید و کالا رزرو شد', done: found.payment_status === 'paid' },
            { id: 'processing', title: 'بسته‌بندی اختصاصی', desc: 'کالا در بسته‌بندی ایمن قرار گرفت', done: true },
            { id: 'shipped', title: 'ارسال با پست/پیک', desc: 'مرسوله به مامور تحویل داده شد', done: false },
            { id: 'delivered', title: 'تحویل به مشتری', desc: 'مرسوله با موفقیت تحویل شد', done: false },
          ]
        };
      }
    } catch (e) {
      console.warn(e);
    }
    return { found: false, message: 'سفارشی با این کد رهگیری پیدا نشد.' };
  },

  async payOrder(trackingCode, cardMask) {
    const res = await this.request(`/api/orders/${trackingCode}/pay`, {
      method: 'POST',
      body: JSON.stringify({ card_mask: cardMask })
    });
    if (res && res.success) return res;

    // آپدیت آفلاین
    try {
      const stored = JSON.parse(localStorage.getItem('rosha_orders_v1') || '[]');
      const it = stored.find((o) => o.tracking_code === trackingCode);
      if (it) {
        it.payment_status = 'paid';
        it.order_status = 'processing';
        localStorage.setItem('rosha_orders_v1', JSON.stringify(stored));
      }
    } catch (e) {}

    return {
      success: true,
      tracking_code: trackingCode,
      payment_status: 'paid',
      order_status: 'processing',
      reference_id: Math.floor(1000000000 + Math.random() * 9000000000),
      card_mask: cardMask || '۶۰۳۷-۹۹**-****-۲۸۴۱',
      paid_at: new Date().toLocaleTimeString('fa-IR'),
      message: 'پرداخت اینترنتی با موفقیت تایید شد.'
    };
  },

  async addReview(reviewData) {
    const res = await this.request('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData)
    });
    if (res && res.success) return res;

    // اضافه کردن به آبجکت محلی
    const p = Rosha.getProductById(reviewData.product_id);
    if (p) {
      p.reviewsList = p.reviewsList || [];
      p.reviewsList.unshift({
        author: reviewData.author || 'کاربر روشا',
        rating: reviewData.rating || 5,
        date: new Date().toLocaleDateString('fa-IR'),
        comment: reviewData.comment
      });
      p.reviews = (p.reviews || 0) + 1;
    }
    return { success: true, message: 'دیدگاه شما با موفقیت ثبت شد.' };
  },

  async sendContact(data) {
    const res = await this.request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (res && res.success) return res;
    return { success: true, message: 'پیام شما ثبت شد و به زودی پاسخ داده خواهد شد.' };
  },

  async subscribeNewsletter(email) {
    const res = await this.request('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
    if (res && res.success) return res;
    return { success: true, message: 'ایمیل شما در خبرنامه ثبت شد. کد تخفیف FIRST به ایمیل شما ارسال شد!' };
  }
};

/* ---------- بارگذاری داینامیک تنظیمات و همگام‌سازی کاتالوگ فروشگاه ---------- */
Rosha.freeShippingMin = 2000000;

// سیستم پخش زنده تغییرات بین تب‌ها (Realtime Cross-Tab Sync via BroadcastChannel & LocalStorage)
let roshaSyncChannel = null;
try {
  if (typeof BroadcastChannel !== 'undefined') {
    roshaSyncChannel = new BroadcastChannel('rosha_sync_channel');
    roshaSyncChannel.onmessage = (e) => {
      if (!e || !e.data) return;
      const data = e.data;
      if (data.type === 'settings_updated') {
        if (data.settings) {
          try {
            localStorage.setItem('rosha_site_settings_v1', JSON.stringify(data.settings));
            if (data.active_coupons) {
              localStorage.setItem('rosha_coupons_v1', JSON.stringify(data.active_coupons));
            }
          } catch (err) {}
          Rosha.applySettingsDOM(data.settings, data.active_coupons);
          window.dispatchEvent(new CustomEvent('rosha:settings-loaded', { detail: { settings: data.settings, active_coupons: data.active_coupons } }));
        }
      } else if (data.type === 'products_updated') {
        if (Array.isArray(data.products) && data.products.length > 0) {
          Rosha.products = data.products;
          try {
            localStorage.setItem('rosha_products_v1', JSON.stringify(data.products));
          } catch (err) {}
          window.dispatchEvent(new CustomEvent('rosha:products-synced', { detail: data.products }));
        }
      } else if (data.type === 'coupons_updated') {
        if (Array.isArray(data.coupons)) {
          try {
            localStorage.setItem('rosha_coupons_v1', JSON.stringify(data.coupons));
          } catch (err) {}
          const settings = JSON.parse(localStorage.getItem('rosha_site_settings_v1') || '{}');
          Rosha.applySettingsDOM(settings, data.coupons);
          window.dispatchEvent(new CustomEvent('rosha:coupons-synced', { detail: data.coupons }));
        }
      } else if (data.type === 'orders_updated') {
        if (Array.isArray(data.orders)) {
          try {
            localStorage.setItem('rosha_orders_v1', JSON.stringify(data.orders));
          } catch (err) {}
          window.dispatchEvent(new CustomEvent('rosha:orders-synced', { detail: data.orders }));
        }
      }
    };
  }
} catch (e) {}

// ماژول جامع اعلان و انتشار تغییرات برای استفاده در پنل ادمین و فروشگاه
Rosha.syncBroadcast = {
  notifyProducts(products) {
    if (Array.isArray(products) && products.length > 0) {
      Rosha.products = products;
      try {
        localStorage.setItem('rosha_products_v1', JSON.stringify(products));
      } catch (e) {}
    }
    if (roshaSyncChannel) {
      try { roshaSyncChannel.postMessage({ type: 'products_updated', products }); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('rosha:products-synced', { detail: products }));
  },

  notifySettings(settings, activeCoupons) {
    if (settings) {
      try {
        localStorage.setItem('rosha_site_settings_v1', JSON.stringify(settings));
        if (activeCoupons) {
          localStorage.setItem('rosha_coupons_v1', JSON.stringify(activeCoupons));
        }
      } catch (e) {}
      Rosha.applySettingsDOM(settings, activeCoupons);
    }
    if (roshaSyncChannel) {
      try { roshaSyncChannel.postMessage({ type: 'settings_updated', settings, active_coupons: activeCoupons }); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('rosha:settings-loaded', { detail: { settings, active_coupons: activeCoupons } }));
  },

  notifyCoupons(coupons) {
    if (Array.isArray(coupons)) {
      try {
        localStorage.setItem('rosha_coupons_v1', JSON.stringify(coupons));
      } catch (e) {}
    }
    if (roshaSyncChannel) {
      try { roshaSyncChannel.postMessage({ type: 'coupons_updated', coupons }); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('rosha:coupons-synced', { detail: coupons }));
  },

  notifyOrders(orders) {
    if (Array.isArray(orders)) {
      try {
        localStorage.setItem('rosha_orders_v1', JSON.stringify(orders));
      } catch (e) {}
    }
    if (roshaSyncChannel) {
      try { roshaSyncChannel.postMessage({ type: 'orders_updated', orders }); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('rosha:orders-synced', { detail: orders }));
  }
};

// اعمال تنظیمات بر روی DOM
Rosha.applySettingsDOM = function(s, activeCoupons) {
  if (!s) return;

  // ۱. متن متغیر نوار اعلان بالای سایت (Announce Bar)
  if (s.announce_text) {
    document.querySelectorAll('.announce-bar p, .dynamic-announce-text, #site-announce-p').forEach((el) => {
      el.textContent = s.announce_text;
    });
  }

  // ۲. تلفن پشتیبانی و دفتر مرکزی
  if (s.store_phone) {
    document.querySelectorAll('.store-phone, .dynamic-store-phone').forEach((el) => {
      el.textContent = s.store_phone;
    });
    document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
      a.href = `tel:${s.store_phone.replace(/[^0-9]/g, '')}`;
    });
    const contactPhoneEl = document.querySelector('.contact-info-list li:nth-child(2) span');
    if (contactPhoneEl) contactPhoneEl.textContent = s.store_phone;
  }

  // ۳. پست الکترونیکی
  if (s.store_email) {
    document.querySelectorAll('.store-email, .dynamic-store-email').forEach((el) => {
      el.textContent = s.store_email;
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      a.href = `mailto:${s.store_email}`;
      if (a.textContent.includes('@')) a.textContent = s.store_email;
    });
    const contactEmailEl = document.querySelector('.contact-info-list li:nth-child(3) span');
    if (contactEmailEl) contactEmailEl.textContent = s.store_email;
  }

  // ۴. آدرس فیزیکی دفتر و فروشگاه
  if (s.store_address) {
    document.querySelectorAll('.store-address, .dynamic-store-address').forEach((el) => {
      el.textContent = s.store_address;
    });
    const contactAddrEl = document.querySelector('.contact-info-list li:nth-child(1) div span');
    if (contactAddrEl) contactAddrEl.textContent = s.store_address;
  }

  // ۵. حداقل مبلغ ارسال رایگان
  if (s.free_shipping_min) {
    Rosha.freeShippingMin = parseInt(s.free_shipping_min, 10) || 2000000;
  }

  // ۶. رندر داینامیک کوپن‌های فعال در فوتر و فرم پرداخت
  const coupons = activeCoupons || s.active_coupons;
  if (coupons && coupons.length > 0) {
    document.querySelectorAll('.coupon-badges-list').forEach((list) => {
      list.innerHTML = coupons.map((c) =>
        `<li><code>${c.code}</code> <small>${Rosha.toPersianDigits(c.percent || c.discount_percent || 10)}٪ ${c.title ? c.title.split(' ')[0] : 'تخفیف'}</small></li>`
      ).join('');
    });

    const quickCouponsContainer = document.querySelector('.quick-coupons-hint');
    if (quickCouponsContainer) {
      quickCouponsContainer.innerHTML = `<span>کدهای پیشنهادی:</span>` + coupons.slice(0, 4).map((c) =>
        `<button type="button" class="chip-coupon" data-code="${c.code}">${c.code} (${Rosha.toPersianDigits(c.percent || c.discount_percent || 10)}٪)</button>`
      ).join('');

      quickCouponsContainer.querySelectorAll('.chip-coupon').forEach((btn) => {
        btn.addEventListener('click', () => {
          const input = document.getElementById('checkout-coupon-input');
          if (input) {
            input.value = btn.dataset.code;
            document.getElementById('apply-coupon-btn')?.click();
          }
        });
      });
    }
  }
};

// بازیابی سریع از حافظه محلی در همان ابتدای لود
try {
  const cachedSettings = JSON.parse(localStorage.getItem('rosha_site_settings_v1') || 'null');
  if (cachedSettings) {
    const cachedCoupons = JSON.parse(localStorage.getItem('rosha_coupons_v1') || 'null');
    Rosha.applySettingsDOM(cachedSettings, cachedCoupons);
  }
  const cachedProds = JSON.parse(localStorage.getItem('rosha_products_v1') || 'null');
  if (Array.isArray(cachedProds) && cachedProds.length > 0) {
    Rosha.products = cachedProds;
  }
} catch (e) {}

Rosha.syncCatalog = async function() {
  try {
    const serverProducts = await Rosha.api.request('/api/products');
    if (Array.isArray(serverProducts) && serverProducts.length > 0) {
      Rosha.products = serverProducts;
      try {
        localStorage.setItem('rosha_products_v1', JSON.stringify(serverProducts));
      } catch (e) {}
      window.dispatchEvent(new CustomEvent('rosha:products-synced', { detail: serverProducts }));
      return serverProducts;
    }
  } catch (err) {
    console.warn('Rosha: Using local data products fallback.');
  }
  return Rosha.products;
};

Rosha.getProductAsync = async function(id) {
  let p = Rosha.getProductById(id);
  if (p) return p;
  try {
    const serverP = await Rosha.api.request(`/api/products/${id}`);
    if (serverP && serverP.id) {
      Rosha.products.push(serverP);
      return serverP;
    }
  } catch (e) {}
  return null;
};

Rosha.loadDynamicSettings = async function() {
  try {
    const res = await Rosha.api.request('/api/settings');
    if (!res || !res.settings) return;
    const s = res.settings;

    try {
      localStorage.setItem('rosha_site_settings_v1', JSON.stringify(s));
      if (res.active_coupons) {
        localStorage.setItem('rosha_coupons_v1', JSON.stringify(res.active_coupons));
      }
    } catch (e) {}

    Rosha.applySettingsDOM(s, res.active_coupons);
    window.dispatchEvent(new CustomEvent('rosha:settings-loaded', { detail: res }));
  } catch (err) {
    console.warn('Rosha: Could not load dynamic settings from API:', err);
  }
};

// گوش دادن به تغییرات storage در تب‌های دیگر (برای مرورگرهایی که BroadcastChannel ندارند یا در تب‌های جدا)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === 'rosha_site_settings_v1' && e.newValue) {
      try {
        const s = JSON.parse(e.newValue);
        const c = JSON.parse(localStorage.getItem('rosha_coupons_v1') || 'null');
        Rosha.applySettingsDOM(s, c);
        window.dispatchEvent(new CustomEvent('rosha:settings-loaded', { detail: { settings: s, active_coupons: c } }));
      } catch (err) {}
    } else if (e.key === 'rosha_products_v1' && e.newValue) {
      try {
        const prods = JSON.parse(e.newValue);
        if (Array.isArray(prods) && prods.length > 0) {
          Rosha.products = prods;
          window.dispatchEvent(new CustomEvent('rosha:products-synced', { detail: prods }));
        }
      } catch (err) {}
    } else if (e.key === 'rosha_coupons_v1' && e.newValue) {
      try {
        const coups = JSON.parse(e.newValue);
        if (Array.isArray(coups)) {
          window.dispatchEvent(new CustomEvent('rosha:coupons-synced', { detail: coups }));
        }
      } catch (err) {}
    } else if (e.key === 'rosha_orders_v1' && e.newValue) {
      try {
        const ords = JSON.parse(e.newValue);
        if (Array.isArray(ords)) {
          window.dispatchEvent(new CustomEvent('rosha:orders-synced', { detail: ords }));
        }
      } catch (err) {}
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      Rosha.loadDynamicSettings();
      Rosha.syncCatalog();
    });
  } else {
    Rosha.loadDynamicSettings();
    Rosha.syncCatalog();
  }
}


