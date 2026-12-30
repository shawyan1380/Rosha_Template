"""
روشا | فروشگاه دیجیتال پریمیوم
Rosha Premium Digital Store - Backend Server & REST API
Built with Python, Starlette, Uvicorn & SQLite3
"""

import json
import os
import random
import sqlite3
import string
import sys
import webbrowser
from datetime import datetime
from pathlib import Path

# Ensure UTF-8 output on Windows consoles
try:
    if sys.stdout:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if sys.stderr:
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

from starlette.applications import Starlette
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse, HTMLResponse, Response
from starlette.routing import Route, Mount
from starlette.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "rosha_store.db"

# =========================================================
# Database Initialization & Helpers
# =========================================================

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cur = conn.cursor()

    # جدول محصولات
    cur.execute("""
    CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        price INTEGER NOT NULL,
        old_price INTEGER,
        rating REAL DEFAULT 4.5,
        reviews INTEGER DEFAULT 0,
        badge TEXT,
        sales INTEGER DEFAULT 0,
        is_new INTEGER DEFAULT 0,
        description TEXT,
        specs TEXT
    );
    """)

    # جدول سفارشات
    cur.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tracking_code TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        province TEXT,
        city TEXT,
        address TEXT NOT NULL,
        postal_code TEXT,
        shipping_method TEXT,
        shipping_fee INTEGER DEFAULT 0,
        payment_method TEXT NOT NULL,
        payment_status TEXT DEFAULT 'pending',
        order_status TEXT DEFAULT 'registered',
        items_json TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        discount_amount INTEGER DEFAULT 0,
        coupon_code TEXT,
        total_amount INTEGER NOT NULL,
        created_at TEXT NOT NULL
    );
    """)

    # جدول کوپن‌های تخفیف
    cur.execute("""
    CREATE TABLE IF NOT EXISTS coupons (
        code TEXT PRIMARY KEY,
        discount_percent INTEGER NOT NULL,
        max_discount INTEGER NOT NULL,
        min_order INTEGER NOT NULL,
        title TEXT NOT NULL,
        is_active INTEGER DEFAULT 1
    );
    """)

    # جدول نظرات کاربران
    cur.execute("""
    CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id TEXT NOT NULL,
        author_name TEXT NOT NULL,
        rating REAL NOT NULL,
        comment TEXT NOT NULL,
        created_at TEXT NOT NULL
    );
    """)

    # جدول پیام‌های تماس با ما
    cur.execute("""
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT,
        email TEXT,
        subject TEXT,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
    );
    """)

    
    # جدول تنظیمات عمومی و متغیر سایت
    cur.execute("""
    CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    );
    """)

    cur.execute("SELECT COUNT(*) FROM settings")
    if cur.fetchone()[0] == 0:
        default_settings = [
            ("announce_text", "ارسال رایگان برای خریدهای بالای ۲,۰۰۰,۰۰۰ تومان در سراسر کشور | ضمانت اصالت کالا"),
            ("store_phone", "۰۲۱-۸۸۸۸۴۵۰۰"),
            ("store_email", "support@rosha-digital.ir"),
            ("store_address", "تهران، خیابان ولیعصر، بالاتر از میدان ونک، برج فناوری روشا، طبقه ۸"),
            ("free_shipping_min", "2000000"),
            ("admin_username", "admin"),
            ("admin_password", "admin123"),
        ]
        cur.executemany("INSERT INTO settings VALUES (?, ?)", default_settings)

    # جدول مشترکین خبرنامه
    cur.execute("""
    CREATE TABLE IF NOT EXISTS newsletter (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        created_at TEXT NOT NULL
    );
    """)

    # افزودن کوپن‌های پیش‌فرض
    cur.execute("SELECT COUNT(*) FROM coupons")
    if cur.fetchone()[0] == 0:
        default_coupons = [
            ("ROSHA40", 40, 1000000, 2000000, "تخفیف ویژه ۴۰ درصدی تا سقف یک میلیون تومان", 1),
            ("DIGITAL", 15, 600000, 1000000, "تخفیف گجت‌ها و لوازم دیجیتال", 1),
            ("NOROOZ", 20, 800000, 1500000, "جشنواره فصلی روشا", 1),
            ("FIRST", 10, 300000, 500000, "تخفیف اولین خرید از روشا", 1),
        ]
        cur.executemany("INSERT INTO coupons VALUES (?, ?, ?, ?, ?, ?)", default_coupons)

    # افزودن محصولات پیش‌فرض در صورت خالی بودن
    cur.execute("SELECT COUNT(*) FROM products")
    if cur.fetchone()[0] == 0:
        default_products = [
            (
                'p01', 'هدفون بی‌سیم پرو X', 'headphone', 2790000, 3500000, 4.7, 214, 'پرفروش', 1380, 0,
                'هدفون بی‌سیم با حذف نویز فعال، ۳۰ ساعت پخش موسیقی و اتصال بلوتوث ۵.۳ برای تجربه‌ای بی‌وقفه از صدا.',
                json.dumps({'نوع اتصال': 'بلوتوث ۵.۳ / کابل AUX', 'باتری': 'تا ۳۰ ساعت مداوم', 'قابلیت': 'حذف نویز فعال (ANC)', 'گارانتی': '۱۸ ماه شرکتی روشا'})
            ),
            (
                'p02', 'گوشی هوشمند نگین ۱۲', 'mobile', 28900000, 32500000, 4.8, 512, 'تخفیف ویژه', 940, 1,
                'دوربین سه‌گانه ۵۰ مگاپیکسلی، صفحه‌نمایش امولد ۱۲۰ هرتز و باتری ۵۰۰۰ میلی‌آمپر با شارژ سریع ۶۷ وات.',
                json.dumps({'صفحه نمایش': '۶.۶۷ اینچ AMOLED ۱۲۰Hz', 'پردازنده': 'هشت هسته‌ای نسل جدید', 'رم و حافظه': '۸ گیگابایت / ۲۵۶ گیگابایت', 'دوربین': '۵۰+۸+۲ مگاپیکسل'})
            ),
            (
                'p03', 'لپ‌تاپ اولترا اسلیم ۱۴', 'laptop', 47500000, 52000000, 4.6, 168, 'جدید', 310, 1,
                'پردازنده نسل جدید Core i7، ۱۶ گیگابایت رم DDR5 و بدنه آلومینیومی فوق‌العاده سبک مناسب طراحی و کار اداری.',
                json.dumps({'پردازنده': 'Intel Core i7 Gen-13', 'حافظه رم': '۱۶ گیگابایت LPDDR5', 'حافظه داخلی': '۱ ترابایت NVMe SSD', 'وزن': '۱.۲۸ کیلوگرم'})
            ),
            (
                'p04', 'ساعت هوشمند فیت پرو', 'watch', 5450000, 6900000, 4.5, 389, 'پرفروش', 1120, 0,
                'سنجش ضربان قلب، اکسیژن خون SpO2 و پایش خواب به همراه صفحه‌نمایش آمولد ۱.۴ اینچ و باتری ۷ روزه.',
                json.dumps({'صفحه نمایش': '۱.۴۳ اینچ AMOLED', 'سنسورها': 'ضربان قلب، اکسیژن خون، شتاب‌سنج', 'مقاومت در آب': 'استاندارد 5ATM', 'سازگاری': 'اندروید و iOS'})
            ),
            (
                'p05', 'اسپیکر بلوتوثی ویو', 'accessory', 1590000, 1950000, 4.4, 96, None, 480, 0,
                'صدای استریو قدرتمند ۲۰ وات، ضدآب با استاندارد IPX7 و ۱۲ ساعت پخش پیوسته موسیقی مناسب سفر و طبیعت‌گردی.',
                json.dumps({'توان خروجی': '۲۰ وات استریو', 'استاندارد': 'IPX7 کاملاً ضدآب', 'باتری': '۳۰۰۰ میلی‌آمپر (۱۲ ساعت)', 'برد اتصال': 'تا ۱۵ متر'})
            ),
            (
                'p06', 'هندزفری تسمه‌ای ایر بند', 'headphone', 890000, 1150000, 4.2, 143, 'اقتصادی', 670, 0,
                'سبک و ورزشی با کیفیت صدای شفاف و بیس تقویت‌شده، مناسب استفاده روزمره، مکالمه و تمرین‌های ورزشی.',
                json.dumps({'طراحی': 'دور گردنی ارگونومیک', 'باتری': '۱۵ ساعت پخش موسیقی', 'میکروفون': 'مجهز به حذف نویز محیطی', 'وزن': '۲۸ گرم'})
            ),
            (
                'p07', 'گوشی هوشمند نگین لایت', 'mobile', 14200000, 16800000, 4.3, 275, None, 560, 0,
                'انتخابی مقرون‌به‌صرفه با دوربین ۵۰ مگاپیکسلی، نمایشگر روان ۹۰ هرتز و باتری ۵۰۰۰ میلی‌آمپر برای استفاده روزمره.',
                json.dumps({'صفحه نمایش': '۶.۵ اینچ IPS ۹۰Hz', 'رم و حافظه': '۶ گیگابایت / ۱۲۸ گیگابایت', 'باتری': '۵۰۰۰ میلی‌آمپر', 'شارژ': 'فست شارژ ۲۵ وات'})
            ),
            (
                'p08', 'لپ‌تاپ گیمینگ استورم', 'laptop', 68500000, 75000000, 4.9, 88, 'پیشنهاد ویژه', 205, 0,
                'کارت گرافیک RTX 4060 با ۸ گیگابایت GDDR6، خنک‌کننده دوگانه و صفحه‌نمایش ۱۶۵ هرتز برای اجرای روان بازی‌ها و رندرهای سنگین.',
                json.dumps({'کارت گرافیک': 'NVIDIA RTX 4060 8GB', 'پردازنده': 'Core i7-13700H', 'رم': '۱۶ گیگابایت قابل ارتقا', 'نمایشگر': '۱۵.۶ اینچ ۱۶۵Hz FHD'})
            ),
            (
                'p09', 'ساعت هوشمند کلاسیک مدل S', 'watch', 3990000, 4600000, 4.1, 132, None, 340, 1,
                'طراحی شیک و مینیمال با بند چرم طبیعی، مناسب استایل‌های رسمی و محیط کار با حسگرهای جامع سلامتی.',
                json.dumps({'جنس بدنه': 'استیل ضدزنگ', 'جنس بند': 'چرم طبیعی مقاوم', 'باتری': '۵ روز در استفاده نرمال', 'قابلیت تماس': 'دارد (میکروفون و اسپیکر داخلی)'})
            ),
            (
                'p10', 'پاوربانک فست‌چارج ۲۰۰۰۰', 'accessory', 990000, 1250000, 4.5, 421, 'پرفروش', 1560, 0,
                'ظرفیت ۲۰ هزار میلی‌آمپر با پشتیبانی از پروتکل PD و QC 3.0 توان ۲۲.۵ وات، خروجی سه‌گانه و بدنه مقاوم در برابر حرارت.',
                json.dumps({'ظرفیت': '۲۰۰۰۰ میلی‌آمپر ساعت', 'توان خروجی': '۲۲.۵ وات فست‌شارژ', 'پورت‌ها': '۲ پورت USB-A + ۱ پورت Type-C دوطرفه', 'ایمنی': 'محافظ جریان و ولتاژ'})
            ),
            (
                'p11', 'ردیاب هوشمند خانه گجت‌لینک', 'gadget', 2150000, 2600000, 4.0, 57, 'جدید', 130, 1,
                'کنترل هوشمند روشنایی، دما و سناریوهای امنیتی خانه از طریق اپلیکیشن موبایل، سازگار با دستیار صوتی.',
                json.dumps({'پروتکل ارتباطی': 'Zigbee ۳.۰ / Wi-Fi', 'پشتیبانی': 'دستیار صوتی گوگل و الکسا', 'منبع تغذیه': 'آداپتور تایپ‌سی ۵ ولت', 'اپلیکیشن': 'اندروید و iOS'})
            ),
            (
                'p12', 'دوربین امنیتی هوشمند آی‌وایز', 'gadget', 3450000, 3990000, 4.3, 74, None, 190, 0,
                'تصویر Full HD 1080p، چرخش ۳۶۰ درجه، دید در شب مادون قرمز تا ۱۰ متر و امکان مکالمه دوطرفه صوتی.',
                json.dumps({'رزولوشن': '۱۰۸۰p Full HD', 'زاویه دید': '۳۶۰ درجه افقی و ۹۰ درجه عمودی', 'دید در شب': 'مادون قرمز هوشمند', 'پشتیبانی کارت': 'تا ۱۲۸ گیگابایت MicroSD'})
            ),
            (
                'p13', 'کیبورد مکانیکی نویز کالر', 'accessory', 2390000, 2790000, 4.6, 118, None, 260, 0,
                'سوئیچ‌های قرمز مکانیکی نرم و کم‌صدا، نورپردازی RGB خیره‌کننده با ۱۸ حالت و بدنه آلومینیومی مقاوم.',
                json.dumps({'نوع سوئیچ': 'مکانیکی Red Switch خطی', 'نورپردازی': 'RGB چند رنگ با کلید کنترل', 'طول کابل': '۱.۸ متر با روکش کنفی', 'سازگاری': 'ویندوز، مک و لینوکس'})
            ),
            (
                'p14', 'هدفون استودیویی سایلنت‌ماکس', 'headphone', 4290000, 4990000, 4.7, 205, 'پرفروش', 810, 0,
                'صدای بسیار شفاف استودیویی با درایورهای ۴۰ میلی‌متری، پدهای فوق نرم فوم حافظه‌دار و حذف نویز غیرفعال فوق‌العاده.',
                json.dumps({'اندازه درایور': '۴۰ میلی‌متر نئودیمیوم', 'پاسخ فرکانسی': '۱۰ تا ۲۸۰۰۰ هرتز', 'محتویات': 'کابل پیچ‌دار، تبدیل ۶.۳ میلی‌متری و کیف حمل', 'گارانتی': '۲۴ ماه'})
            ),
        ]
        cur.executemany("""
        INSERT INTO products (id, title, category, price, old_price, rating, reviews, badge, sales, is_new, description, specs)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, default_products)

        # اضافه کردن چند نظر اولیه برای نمایش واقعی
        sample_reviews = [
            ('p01', 'سامان معتمدی', 5.0, 'واقعاً از لحاظ شفافیت صدا و نگهداری باتری از بهترین هدفون‌هاییه که داشتم. حذف نویزش عالی کار می‌کنه.', '۱۴۰۴/۰۸/۱۰'),
            ('p01', 'نگار شمس', 4.5, 'کیفیت ساخت بالایی داره و روی گوش احساس خستگی نمی‌کنید. ممنون از بسته‌بندی عالی روشا.', '۱۴۰۴/۰۹/۱۴'),
            ('p02', 'محمدرضا کاظمی', 5.0, 'صفحه نمایش امولد ۱۲۰ هرتزش فوق‌العاده نرمه و دوربین تو نور روز عکس‌های محشری می‌گیره.', '۱۴۰۴/۰۹/۲۲'),
            ('p03', 'بهار فتوحی', 4.8, 'برای برنامه‌نویسی و کارهای سنگین دانشگاهی گرفتم، خیلی سبکه و باتریش راحت ۸ ساعت جواب میده.', '۱۴۰۴/۱۰/۰۵'),
            ('p08', 'پوریا رضوی', 5.0, 'بازی Cyberpunk رو با بالاترین تنظیمات و فریم‌ریت روان اجرا کرد. دماش هم به لطف دو فن کنترل می‌شه.', '۱۴۰۴/۱۰/۱۸'),
        ]
        cur.executemany("""
        INSERT INTO reviews (product_id, author_name, rating, comment, created_at)
        VALUES (?, ?, ?, ?, ?)
        """, sample_reviews)

    conn.commit()
    conn.close()


# =========================================================
# Route Handlers
# =========================================================

async def homepage(request):
    """سرو فایل اصلی index.html"""
    html_file = BASE_DIR / "index.html"
    if not html_file.exists():
        return HTMLResponse("<h1>File index.html not found!</h1>", status_code=404)
    with open(html_file, "r", encoding="utf-8") as f:
        content = f.read()
    return HTMLResponse(content)

async def api_health(request):
    """بررسی وضعیت فعال بودن سرور"""
    return JSONResponse({
        "status": "healthy",
        "store": "روشا (Rosha Premium Store)",
        "server_time": datetime.now().isoformat(),
        "version": "1.0.0"
    })

async def api_products(request):
    """دریافت لیست محصولات با فیلتر دسته‌بندی، جستجو و مرتب‌سازی"""
    category = request.query_params.get("category", "all")
    search = request.query_params.get("search", "").strip().lower()
    sort_by = request.query_params.get("sort", "popularity")
    price_range = request.query_params.get("price", "all")

    conn = get_db_connection()
    cur = conn.cursor()

    query = "SELECT * FROM products WHERE 1=1"
    params = []

    if category != "all":
        query += " AND category = ?"
        params.append(category)

    if search:
        query += " AND (LOWER(title) LIKE ? OR LOWER(description) LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%"])

    if price_range == "under2":
        query += " AND price < 2000000"
    elif price_range == "2to10":
        query += " AND price >= 2000000 AND price <= 10000000"
    elif price_range == "10to30":
        query += " AND price > 10000000 AND price <= 30000000"
    elif price_range == "over30":
        query += " AND price > 30000000"

    if sort_by == "newest":
        query += " ORDER BY is_new DESC, id DESC"
    elif sort_by == "cheapest":
        query += " ORDER BY price ASC"
    elif sort_by == "expensive":
        query += " ORDER BY price DESC"
    else: # popularity / sales
        query += " ORDER BY sales DESC"

    cur.execute(query, params)
    rows = cur.fetchall()

    results = []
    for r in rows:
        results.append({
            "id": r["id"],
            "title": r["title"],
            "category": r["category"],
            "price": r["price"],
            "oldPrice": r["old_price"],
            "rating": r["rating"],
            "reviews": r["reviews"],
            "badge": r["badge"],
            "sales": r["sales"],
            "isNew": bool(r["is_new"]),
            "description": r["description"],
            "specs": json.loads(r["specs"]) if r["specs"] else {}
        })

    conn.close()
    return JSONResponse(results)

async def api_product_detail(request):
    """دریافت مشخصات تکی یک محصول همراه با نظرات آن"""
    product_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM products WHERE id = ?", (product_id,))
    row = cur.fetchone()

    if not row:
        conn.close()
        return JSONResponse({"error": "محصول مورد نظر یافت نشد"}, status_code=404)

    cur.execute("SELECT * FROM reviews WHERE product_id = ? ORDER BY id DESC", (product_id,))
    review_rows = cur.fetchall()
    reviews_list = [
        {
            "id": rev["id"],
            "author": rev["author_name"],
            "rating": rev["rating"],
            "comment": rev["comment"],
            "created_at": rev["created_at"]
        }
        for rev in review_rows
    ]

    product = {
        "id": row["id"],
        "title": row["title"],
        "category": row["category"],
        "price": row["price"],
        "oldPrice": row["old_price"],
        "rating": row["rating"],
        "reviews": row["reviews"],
        "badge": row["badge"],
        "sales": row["sales"],
        "isNew": bool(row["is_new"]),
        "description": row["description"],
        "specs": json.loads(row["specs"]) if row["specs"] else {},
        "reviewsList": reviews_list
    }

    conn.close()
    return JSONResponse(product)

async def api_categories(request):
    """لیست دسته‌بندی‌ها به همراه تعداد کالای هر دسته"""
    categories = [
        {"id": "mobile", "name": "موبایل", "icon": "phone"},
        {"id": "laptop", "name": "لپ‌تاپ", "icon": "laptop"},
        {"id": "headphone", "name": "هدفون", "icon": "headphone"},
        {"id": "watch", "name": "ساعت هوشمند", "icon": "watch"},
        {"id": "accessory", "name": "لوازم جانبی", "icon": "accessory"},
        {"id": "gadget", "name": "گجت‌ها", "icon": "gadget"},
    ]

    conn = get_db_connection()
    cur = conn.cursor()
    for cat in categories:
        cur.execute("SELECT COUNT(*) FROM products WHERE category = ?", (cat["id"],))
        cat["count"] = cur.fetchone()[0]

    conn.close()
    return JSONResponse(categories)

async def api_validate_coupon(request):
    """بررسی و اعتبارسنجی کد تخفیف"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"valid": False, "message": "اطلاعات نامعتبر است"}, status_code=400)

    code = (data.get("code") or "").strip().upper()
    order_amount = data.get("amount", 0)

    if not code:
        return JSONResponse({"valid": False, "message": "کد تخفیف را وارد کنید"})

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM coupons WHERE code = ? AND is_active = 1", (code,))
    coupon = cur.fetchone()
    conn.close()

    if not coupon:
        return JSONResponse({"valid": False, "message": "کد تخفیف وارد شده نامعتبر یا منقضی شده است"})

    min_order = coupon["min_order"]
    if order_amount < min_order:
        return JSONResponse({
            "valid": False,
            "message": f"حداقل مبلغ سفارش برای این کد تخفیف {min_order:,} تومان است"
        })

    percent = coupon["discount_percent"]
    max_discount = coupon["max_discount"]
    raw_discount = int(order_amount * (percent / 100))
    discount = min(raw_discount, max_discount)

    return JSONResponse({
        "valid": True,
        "code": code,
        "percent": percent,
        "discount": discount,
        "title": coupon["title"],
        "message": f"کد تخفیف با موفقیت اعمال شد ({percent}٪ تخفیف تا سقف {max_discount:,} تومان)"
    })

async def api_create_order(request):
    """ثبت سفارش نهایی، محاسبه هزینه‌ها، ذخیره در دیتابیس و صدور شناسه پیگیری"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده‌های ورودی نامعتبر است"}, status_code=400)

    customer_name = (data.get("name") or "").strip()
    phone = (data.get("phone") or "").strip()
    province = (data.get("province") or "").strip()
    city = (data.get("city") or "").strip()
    address = (data.get("address") or "").strip()
    postal_code = (data.get("postal_code") or "").strip()
    items = data.get("items") or []
    coupon_code = (data.get("coupon") or "").strip().upper()
    shipping_method = data.get("shipping_method") or "express"
    payment_method = data.get("payment_method") or "online"

    if not customer_name or not phone or not address:
        return JSONResponse({"success": False, "message": "لطفاً اطلاعات گیرنده و آدرس را کامل وارد کنید"}, status_code=400)

    if not items:
        return JSONResponse({"success": False, "message": "سبد خرید شما خالی است"}, status_code=400)

    conn = get_db_connection()
    cur = conn.cursor()

    # محاسبه مبلغ سفارش از روی دیتابیس جهت امنیت
    subtotal = 0
    validated_items = []
    for it in items:
        cur.execute("SELECT id, title, price, category FROM products WHERE id = ?", (it["id"],))
        prod = cur.fetchone()
        if prod:
            qty = max(1, int(it.get("qty", 1)))
            item_total = prod["price"] * qty
            subtotal += item_total
            validated_items.append({
                "id": prod["id"],
                "title": prod["title"],
                "category": prod["category"],
                "price": prod["price"],
                "qty": qty,
                "total": item_total
            })

    # هزینه ارسال
    shipping_fee = 0 if subtotal >= 2000000 else 65000
    if shipping_method == "tipax":
        shipping_fee += 25000

    # بررسی کوپن تخفیف
    discount_amount = 0
    if coupon_code:
        cur.execute("SELECT * FROM coupons WHERE code = ? AND is_active = 1", (coupon_code,))
        coupon = cur.fetchone()
        if coupon and subtotal >= coupon["min_order"]:
            raw_discount = int(subtotal * (coupon["discount_percent"] / 100))
            discount_amount = min(raw_discount, coupon["max_discount"])

    total_amount = max(0, subtotal - discount_amount + shipping_fee)

    # ایجاد کد پیگیری یکتا
    random_digits = ''.join(random.choices(string.digits, k=5))
    tracking_code = f"RSH-{random_digits}"
    created_at = datetime.now().strftime("%Y/%m/%d %H:%M")

    payment_status = "pending"
    order_status = "registered"  # registered -> processing -> shipped -> delivered

    cur.execute("""
    INSERT INTO orders (
        tracking_code, customer_name, phone, province, city, address, postal_code,
        shipping_method, shipping_fee, payment_method, payment_status, order_status,
        items_json, subtotal, discount_amount, coupon_code, total_amount, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        tracking_code, customer_name, phone, province, city, address, postal_code,
        shipping_method, shipping_fee, payment_method, payment_status, order_status,
        json.dumps(validated_items, ensure_ascii=False), subtotal, discount_amount,
        coupon_code, total_amount, created_at
    ))

    # افزایش آمار فروش محصولات
    for it in validated_items:
        cur.execute("UPDATE products SET sales = sales + ? WHERE id = ?", (it["qty"], it["id"]))

    conn.commit()
    conn.close()

    return JSONResponse({
        "success": True,
        "tracking_code": tracking_code,
        "customer_name": customer_name,
        "phone": phone,
        "total_amount": total_amount,
        "subtotal": subtotal,
        "discount_amount": discount_amount,
        "shipping_fee": shipping_fee,
        "payment_method": payment_method,
        "payment_status": payment_status,
        "order_status": order_status,
        "items": validated_items,
        "created_at": created_at,
        "message": f"سفرش شما با شناسه {tracking_code} با موفقیت ثبت شد."
    })

async def api_get_order(request):
    """رهگیری وضعیت سفارش بر اساس کد رهگیری"""
    tracking_code = request.path_params.get("tracking_code", "").strip().upper()
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM orders WHERE tracking_code = ?", (tracking_code,))
    order = cur.fetchone()
    conn.close()

    if not order:
        return JSONResponse({"found": False, "message": "سفارشی با این کد رهگیری پیدا نشد."}, status_code=404)

    items = json.loads(order["items_json"])
    status_steps = [
        {"id": "registered", "title": "ثبت اولیه سفارش", "desc": "سفارش در سامانه روشا ثبت شد", "done": True},
        {"id": "verified", "title": "تأیید مالی و انبار", "desc": "پرداخت تأیید و کالا از انبار تحویل گرفته شد", "done": order["payment_status"] == "paid" or order["order_status"] in ["processing", "shipped", "delivered"]},
        {"id": "processing", "title": "بسته‌بندی اختصاصی", "desc": "کالا در کارتن استاندارد بسته‌بندی شد", "done": order["order_status"] in ["processing", "shipped", "delivered"]},
        {"id": "shipped", "title": "ارسال با مامور پست/پیک", "desc": "سفارش به مقصد رهسپار شد", "done": order["order_status"] in ["shipped", "delivered"]},
        {"id": "delivered", "title": "تحویل به مشتری", "desc": "مرسوله با موفقیت تحویل داده شد", "done": order["order_status"] == "delivered"},
    ]

    return JSONResponse({
        "found": True,
        "tracking_code": order["tracking_code"],
        "customer_name": order["customer_name"],
        "phone": order["phone"],
        "province": order["province"],
        "city": order["city"],
        "address": order["address"],
        "shipping_method": order["shipping_method"],
        "shipping_fee": order["shipping_fee"],
        "payment_method": order["payment_method"],
        "payment_status": order["payment_status"],
        "order_status": order["order_status"],
        "subtotal": order["subtotal"],
        "discount_amount": order["discount_amount"],
        "total_amount": order["total_amount"],
        "items": items,
        "created_at": order["created_at"],
        "status_steps": status_steps
    })

async def api_pay_order(request):
    """شبیه‌سازی بازگشت موفق از درگاه پرداخت شاپرک و تایید سفارش"""
    tracking_code = request.path_params.get("tracking_code", "").strip().upper()
    try:
        data = await request.json()
    except Exception:
        data = {}

    card_mask = data.get("card_mask", "۶۰۳۷-۹۹**-****-۵۸۲۱")
    ref_id = ''.join(random.choices(string.digits, k=10))

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM orders WHERE tracking_code = ?", (tracking_code,))
    order = cur.fetchone()

    if not order:
        conn.close()
        return JSONResponse({"success": False, "message": "سفارش پیدا نشد"}, status_code=404)

    cur.execute("""
    UPDATE orders
    SET payment_status = 'paid', order_status = 'processing'
    WHERE tracking_code = ?
    """, (tracking_code,))
    conn.commit()
    conn.close()

    return JSONResponse({
        "success": True,
        "tracking_code": tracking_code,
        "payment_status": "paid",
        "order_status": "processing",
        "card_mask": card_mask,
        "reference_id": ref_id,
        "paid_at": datetime.now().strftime("%Y/%m/%d %H:%M:%S"),
        "message": "پرداخت با موفقیت در شاپرک تایید شد. سفارش شما در حال آماده‌سازی است."
    })

async def api_user_orders(request):
    """دریافت لیست سفارش‌های ثبت‌شده برای یک شماره تماس"""
    phone = request.path_params.get("phone", "").strip()
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM orders WHERE phone = ? ORDER BY id DESC", (phone,))
    rows = cur.fetchall()
    conn.close()

    orders_list = []
    for r in rows:
        orders_list.append({
            "tracking_code": r["tracking_code"],
            "total_amount": r["total_amount"],
            "order_status": r["order_status"],
            "payment_status": r["payment_status"],
            "created_at": r["created_at"],
            "items_count": len(json.loads(r["items_json"])),
            "items": json.loads(r["items_json"])
        })

    return JSONResponse(orders_list)

async def api_add_review(request):
    """ثبت دیدگاه یا نظر جدید برای یک محصول"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    product_id = (data.get("product_id") or "").strip()
    author = (data.get("author") or "کاربر روشا").strip()
    rating = float(data.get("rating", 5.0))
    comment = (data.get("comment") or "").strip()

    if not product_id or not comment:
        return JSONResponse({"success": False, "message": "متن دیدگاه نمی‌تواند خالی باشد"}, status_code=400)

    created_at = datetime.now().strftime("%Y/%m/%d")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("""
    INSERT INTO reviews (product_id, author_name, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?)
    """, (product_id, author, rating, comment, created_at))

    # به روز رسانی تعداد نظرات محصول
    cur.execute("UPDATE products SET reviews = reviews + 1 WHERE id = ?", (product_id,))
    conn.commit()
    conn.close()

    return JSONResponse({
        "success": True,
        "author": author,
        "rating": rating,
        "comment": comment,
        "created_at": created_at,
        "message": "دیدگاه شما با موفقیت ثبت شد و بلافاصله نمایش داده می‌شود."
    })

async def api_contact(request):
    """ثبت فرم ارتباط با ما"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    name = (data.get("name") or "").strip()
    phone = (data.get("phone") or "").strip()
    email = (data.get("email") or "").strip()
    subject = (data.get("subject") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not message:
        return JSONResponse({"success": False, "message": "لطفاً نام و متن پیام را وارد کنید"}, status_code=400)

    created_at = datetime.now().strftime("%Y/%m/%d %H:%M")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("""
    INSERT INTO contacts (name, phone, email, subject, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
    """, (name, phone, email, subject, message, created_at))
    conn.commit()
    conn.close()

    return JSONResponse({
        "success": True,
        "message": f"پیام شما با موفقیت ثبت شد. کارشناسان روشا به زودی با شما تماس خواهند گرفت."
    })

async def api_newsletter(request):
    """عضویت در خبرنامه ایمیلی"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    email = (data.get("email") or "").strip().lower()
    if not email or "@" not in email:
        return JSONResponse({"success": False, "message": "لطفاً یک ایمیل معتبر وارد کنید"}, status_code=400)

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        cur.execute("INSERT INTO newsletter (email, created_at) VALUES (?, ?)", (email, datetime.now().strftime("%Y/%m/%d %H:%M")))
        conn.commit()
        conn.close()
        return JSONResponse({"success": True, "message": "ایمیل شما در خبرنامه روشا ثبت شد. ۱۰٪ تخفیف اولین خرید به ایمیل شما ارسال شد!"})
    except sqlite3.IntegrityError:
        conn.close()
        return JSONResponse({"success": True, "message": "ایمیل شما پیش‌تر در خبرنامه ثبت شده است. از همراهی شما سپاسگزاریم!"})



# =========================================================
# تنظیمات سایت و پنل مدیریت (Admin & Settings APIs)
# =========================================================

async def api_get_settings(request):
    """دریافت تنظیمات عمومی سایت و لیست کوپن‌های فعال"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT key, value FROM settings WHERE key != 'admin_password'")
    settings_rows = cur.fetchall()
    settings_dict = {r["key"]: r["value"] for r in settings_rows}

    # کوپن‌های فعال
    cur.execute("SELECT code, discount_percent, title FROM coupons WHERE is_active = 1")
    coupons = [{"code": r["code"], "percent": r["discount_percent"], "title": r["title"]} for r in cur.fetchall()]
    conn.close()

    return JSONResponse({
        "success": True,
        "settings": settings_dict,
        "active_coupons": coupons
    })

async def api_admin_login(request):
    """ورود به پنل مدیریت"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده‌های ورودی نامعتبر است"}, status_code=400)

    username = (data.get("username") or "").strip()
    password = (data.get("password") or "").strip()

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT value FROM settings WHERE key = 'admin_username'")
    saved_user = cur.fetchone()
    cur.execute("SELECT value FROM settings WHERE key = 'admin_password'")
    saved_pass = cur.fetchone()
    conn.close()

    real_user = saved_user["value"] if saved_user else "admin"
    real_pass = saved_pass["value"] if saved_pass else "admin123"

    if username == real_user and password == real_pass:
        return JSONResponse({
            "success": True,
            "token": "rosha_adm_secure_session_token",
            "name": "مدیر ارشد روشا",
            "message": "ورود به پنل مدیریت با موفقیت انجام شد."
        })
    else:
        return JSONResponse({
            "success": False,
            "message": "نام کاربری یا رمز عبور اشتباه است."
        }, status_code=401)

async def api_admin_stats(request):
    """آمار جامع داشبورد مدیریت"""
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT COUNT(*) FROM orders")
    total_orders = cur.fetchone()[0]

    cur.execute("SELECT COALESCE(SUM(total_amount), 0) FROM orders")
    total_sales = cur.fetchone()[0]

    cur.execute("SELECT COUNT(*) FROM orders WHERE order_status = 'registered' OR payment_status = 'pending'")
    pending_orders = cur.fetchone()[0]

    cur.execute("SELECT COUNT(*) FROM products")
    total_products = cur.fetchone()[0]

    cur.execute("SELECT COUNT(*) FROM contacts")
    total_contacts = cur.fetchone()[0]

    cur.execute("SELECT COUNT(*) FROM newsletter")
    total_newsletter = cur.fetchone()[0]

    cur.execute("SELECT COUNT(*) FROM reviews")
    total_reviews = cur.fetchone()[0]

    # سفارشات اخیر
    cur.execute("SELECT * FROM orders ORDER BY id DESC LIMIT 5")
    recent_orders = [dict(r) for r in cur.fetchall()]
    for ro in recent_orders:
        try:
            ro["items"] = json.loads(ro["items_json"])
        except Exception:
            ro["items"] = []

    # پرفروش‌ترین محصولات
    cur.execute("SELECT id, title, category, price, sales, rating FROM products ORDER BY sales DESC LIMIT 5")
    top_products = [dict(r) for r in cur.fetchall()]

    conn.close()

    return JSONResponse({
        "success": True,
        "stats": {
            "total_sales": total_sales,
            "total_orders": total_orders,
            "pending_orders": pending_orders,
            "total_products": total_products,
            "total_contacts": total_contacts,
            "total_newsletter": total_newsletter,
            "total_reviews": total_reviews
        },
        "recent_orders": recent_orders,
        "top_products": top_products
    })

# --- مدیریت کالاها ---
async def api_admin_products_list(request):
    """لیست تمام کالاها در پنل مدیریت"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM products ORDER BY id DESC")
    rows = cur.fetchall()
    conn.close()

    products = []
    for r in rows:
        specs_dict = {}
        if r["specs"]:
            try:
                specs_dict = json.loads(r["specs"])
            except Exception:
                pass
        products.append({
            "id": r["id"],
            "title": r["title"],
            "category": r["category"],
            "price": r["price"],
            "oldPrice": r["old_price"],
            "rating": r["rating"],
            "reviews": r["reviews"],
            "badge": r["badge"],
            "sales": r["sales"],
            "isNew": bool(r["is_new"]),
            "description": r["description"],
            "specs": specs_dict
        })

    return JSONResponse(products)

async def api_admin_product_create(request):
    """افزودن محصول جدید"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    title = (data.get("title") or "").strip()
    category = (data.get("category") or "mobile").strip()
    price = int(data.get("price") or 0)
    old_price = int(data.get("oldPrice") or 0) if data.get("oldPrice") else None
    badge = (data.get("badge") or "").strip() or None
    is_new = 1 if data.get("isNew") else 0
    sales = int(data.get("sales") or 0)
    description = (data.get("description") or "").strip()
    specs = data.get("specs") or {}
    specs_json = json.dumps(specs, ensure_ascii=False) if isinstance(specs, dict) else "{}"

    if not title or price <= 0:
        return JSONResponse({"success": False, "message": "عنوان کالا و قیمت الزامی است"}, status_code=400)

    conn = get_db_connection()
    cur = conn.cursor()

    # ایجاد کد id یکتا
    p_id = data.get("id")
    if not p_id:
        cur.execute("SELECT COUNT(*) FROM products")
        cnt = cur.fetchone()[0] + 1
        p_id = f"p{cnt:02d}"
        # اطمینان از یکتا بودن
        while True:
            cur.execute("SELECT id FROM products WHERE id = ?", (p_id,))
            if not cur.fetchone():
                break
            cnt += 1
            p_id = f"p{cnt:02d}"

    cur.execute("""
    INSERT INTO products (id, title, category, price, old_price, rating, reviews, badge, sales, is_new, description, specs)
    VALUES (?, ?, ?, ?, ?, 5.0, 0, ?, ?, ?, ?, ?)
    """, (p_id, title, category, price, old_price, badge, sales, is_new, description, specs_json))

    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "id": p_id, "message": f"محصول «{title}» با موفقیت اضافه شد."})

async def api_admin_product_update(request):
    """ویرایش محصول"""
    p_id = request.path_params.get("id")
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    title = (data.get("title") or "").strip()
    category = (data.get("category") or "mobile").strip()
    price = int(data.get("price") or 0)
    old_price = int(data.get("oldPrice") or 0) if data.get("oldPrice") else None
    badge = (data.get("badge") or "").strip() or None
    is_new = 1 if data.get("isNew") else 0
    sales = int(data.get("sales") or 0)
    description = (data.get("description") or "").strip()
    specs = data.get("specs") or {}
    specs_json = json.dumps(specs, ensure_ascii=False) if isinstance(specs, dict) else "{}"

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("""
    UPDATE products
    SET title = ?, category = ?, price = ?, old_price = ?, badge = ?, sales = ?, is_new = ?, description = ?, specs = ?
    WHERE id = ?
    """, (title, category, price, old_price, badge, sales, is_new, description, specs_json, p_id))
    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "message": "اطلاعات محصول با موفقیت به‌روزرسانی شد."})

async def api_admin_product_delete(request):
    """حذف محصول"""
    p_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM products WHERE id = ?", (p_id,))
    cur.execute("DELETE FROM reviews WHERE product_id = ?", (p_id,))
    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "message": "محصول مورد نظر با موفقیت حذف شد."})

# --- مدیریت سفارش‌ها ---
async def api_admin_orders_list(request):
    """لیست سفارشات در پنل مدیریت با فیلتر وضعیت اختیاری"""
    status = request.query_params.get("status", "all")
    conn = get_db_connection()
    cur = conn.cursor()

    if status != "all":
        cur.execute("SELECT * FROM orders WHERE order_status = ? OR payment_status = ? ORDER BY id DESC", (status, status))
    else:
        cur.execute("SELECT * FROM orders ORDER BY id DESC")

    rows = cur.fetchall()
    conn.close()

    orders = []
    for r in rows:
        item = dict(r)
        try:
            item["items"] = json.loads(r["items_json"])
        except Exception:
            item["items"] = []
        orders.append(item)

    return JSONResponse(orders)

async def api_admin_order_update_status(request):
    """تغییر وضعیت سفارش و وضعیت پرداخت"""
    order_id = request.path_params.get("id")
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    order_status = data.get("order_status")
    payment_status = data.get("payment_status")

    conn = get_db_connection()
    cur = conn.cursor()

    if order_status and payment_status:
        cur.execute("UPDATE orders SET order_status = ?, payment_status = ? WHERE id = ?", (order_status, payment_status, order_id))
    elif order_status:
        cur.execute("UPDATE orders SET order_status = ? WHERE id = ?", (order_status, order_id))
    elif payment_status:
        cur.execute("UPDATE orders SET payment_status = ? WHERE id = ?", (payment_status, order_id))

    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "message": "وضعیت سفارش با موفقیت تغییر یافت."})

async def api_admin_order_delete(request):
    """حذف سفارش"""
    order_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM orders WHERE id = ?", (order_id,))
    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "message": "سفارش با موفقیت حذف شد."})

# --- مدیریت کوپن‌ها ---
async def api_admin_coupons_list(request):
    """لیست کوپن‌ها"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM coupons ORDER BY code ASC")
    coupons = [dict(r) for r in cur.fetchall()]
    conn.close()
    return JSONResponse(coupons)

async def api_admin_coupon_create(request):
    """ایجاد کد تخفیف جدید"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    code = (data.get("code") or "").strip().upper()
    percent = int(data.get("percent") or 10)
    max_discount = int(data.get("max_discount") or 500000)
    min_order = int(data.get("min_order") or 1000000)
    title = (data.get("title") or "").strip() or f"تخفیف {percent} درصدی روشا"
    is_active = 1 if data.get("is_active", True) else 0

    if not code:
        return JSONResponse({"success": False, "message": "کد تخفیف الزامی است"}, status_code=400)

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        cur.execute("""
        INSERT INTO coupons (code, discount_percent, max_discount, min_order, title, is_active)
        VALUES (?, ?, ?, ?, ?, ?)
        """, (code, percent, max_discount, min_order, title, is_active))
        conn.commit()
        conn.close()
        return JSONResponse({"success": True, "message": f"کد تخفیف {code} با موفقیت ثبت شد."})
    except sqlite3.IntegrityError:
        conn.close()
        return JSONResponse({"success": False, "message": "این کد تخفیف قبلاً ثبت شده است."}, status_code=400)

async def api_admin_coupon_toggle(request):
    """فعال/غیرفعال کردن یا ویرایش کوپن"""
    code = request.path_params.get("code", "").strip().upper()
    try:
        data = await request.json()
    except Exception:
        data = {}

    conn = get_db_connection()
    cur = conn.cursor()

    if "is_active" in data:
        cur.execute("UPDATE coupons SET is_active = ? WHERE code = ?", (1 if data["is_active"] else 0, code))
    else:
        cur.execute("UPDATE coupons SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END WHERE code = ?", (code,))

    conn.commit()
    conn.close()
    return JSONResponse({"success": True, "message": "وضعیت کد تخفیف تغییر یافت."})

async def api_admin_coupon_delete(request):
    """حذف کوپن"""
    code = request.path_params.get("code", "").strip().upper()
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM coupons WHERE code = ?", (code,))
    conn.commit()
    conn.close()
    return JSONResponse({"success": True, "message": "کد تخفیف با موفقیت حذف شد."})

# --- مدیریت نظرات ---
async def api_admin_reviews_list(request):
    """لیست نظرات کاربران به همراه نام محصول"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("""
    SELECT r.id, r.product_id, r.author_name, r.rating, r.comment, r.created_at, p.title as product_title
    FROM reviews r
    LEFT JOIN products p ON r.product_id = p.id
    ORDER BY r.id DESC
    """)
    reviews = [dict(row) for row in cur.fetchall()]
    conn.close()
    return JSONResponse(reviews)

async def api_admin_review_delete(request):
    """حذف نظر"""
    review_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM reviews WHERE id = ?", (review_id,))
    conn.commit()
    conn.close()
    return JSONResponse({"success": True, "message": "دیدگاه مورد نظر حذف شد."})

# --- مدیریت پیام‌های تماس ---
async def api_admin_contacts_list(request):
    """لیست پیام‌های تماس با ما"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM contacts ORDER BY id DESC")
    contacts = [dict(r) for r in cur.fetchall()]
    conn.close()
    return JSONResponse(contacts)

async def api_admin_contact_delete(request):
    """حذف پیام تماس"""
    contact_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM contacts WHERE id = ?", (contact_id,))
    conn.commit()
    conn.close()
    return JSONResponse({"success": True, "message": "پیام مورد نظر حذف شد."})

# --- مدیریت خبرنامه ---
async def api_admin_newsletter_list(request):
    """لیست اعضای خبرنامه"""
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM newsletter ORDER BY id DESC")
    subs = [dict(r) for r in cur.fetchall()]
    conn.close()
    return JSONResponse(subs)

async def api_admin_newsletter_delete(request):
    """حذف عضو خبرنامه"""
    sub_id = request.path_params.get("id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM newsletter WHERE id = ?", (sub_id,))
    conn.commit()
    conn.close()
    return JSONResponse({"success": True, "message": "ایمیل از خبرنامه حذف شد."})

# --- ذخیره تنظیمات سایت ---
async def api_admin_update_settings(request):
    """به‌روزرسانی تنظیمات عمومی سایت"""
    try:
        data = await request.json()
    except Exception:
        return JSONResponse({"success": False, "message": "داده نامعتبر"}, status_code=400)

    conn = get_db_connection()
    cur = conn.cursor()

    updatable_keys = ["announce_text", "store_phone", "store_email", "store_address", "free_shipping_min", "admin_username", "admin_password"]
    for k in updatable_keys:
        if k in data and data[k] is not None:
            val = str(data[k]).strip()
            if val:
                cur.execute("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", (k, val))

    conn.commit()
    conn.close()

    return JSONResponse({"success": True, "message": "تنظیمات فروشگاه با موفقیت ذخیره شد."})

# =========================================================
# Application & Middleware Definition
# =========================================================

middleware = [
    Middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_methods=["*"],
        allow_headers=["*"],
    )
]

def make_page_handler(filename):
    async def handler(request):
        p = BASE_DIR / filename
        if p.exists():
            with open(p, "r", encoding="utf-8") as f:
                return HTMLResponse(f.read())
        return HTMLResponse("<h1>صفحه یافت نشد</h1>", status_code=404)
    return handler

routes = [
    Route("/", endpoint=homepage, methods=["GET"]),
    Route("/index.html", endpoint=homepage, methods=["GET"]),
    Route("/products", endpoint=make_page_handler("products.html"), methods=["GET"]),
    Route("/products.html", endpoint=make_page_handler("products.html"), methods=["GET"]),
    Route("/product-detail", endpoint=make_page_handler("product-detail.html"), methods=["GET"]),
    Route("/product-detail.html", endpoint=make_page_handler("product-detail.html"), methods=["GET"]),
    Route("/cart", endpoint=make_page_handler("cart.html"), methods=["GET"]),
    Route("/cart.html", endpoint=make_page_handler("cart.html"), methods=["GET"]),
    Route("/checkout", endpoint=make_page_handler("checkout.html"), methods=["GET"]),
    Route("/checkout.html", endpoint=make_page_handler("checkout.html"), methods=["GET"]),
    Route("/gateway", endpoint=make_page_handler("gateway.html"), methods=["GET"]),
    Route("/gateway.html", endpoint=make_page_handler("gateway.html"), methods=["GET"]),
    Route("/tracking", endpoint=make_page_handler("tracking.html"), methods=["GET"]),
    Route("/tracking.html", endpoint=make_page_handler("tracking.html"), methods=["GET"]),
    Route("/about", endpoint=make_page_handler("about.html"), methods=["GET"]),
    Route("/about.html", endpoint=make_page_handler("about.html"), methods=["GET"]),
    Route("/contact", endpoint=make_page_handler("contact.html"), methods=["GET"]),
    Route("/contact.html", endpoint=make_page_handler("contact.html"), methods=["GET"]),
    Route("/faq", endpoint=make_page_handler("faq.html"), methods=["GET"]),
    Route("/faq.html", endpoint=make_page_handler("faq.html"), methods=["GET"]),
    Route("/profile", endpoint=make_page_handler("profile.html"), methods=["GET"]),
    Route("/profile.html", endpoint=make_page_handler("profile.html"), methods=["GET"]),
    Route("/admin", endpoint=make_page_handler("admin.html"), methods=["GET"]),
    Route("/admin.html", endpoint=make_page_handler("admin.html"), methods=["GET"]),
    Route("/api/settings", endpoint=api_get_settings, methods=["GET"]),
    Route("/api/admin/login", endpoint=api_admin_login, methods=["POST"]),
    Route("/api/admin/stats", endpoint=api_admin_stats, methods=["GET"]),
    Route("/api/admin/products", endpoint=api_admin_products_list, methods=["GET"]),
    Route("/api/admin/products", endpoint=api_admin_product_create, methods=["POST"]),
    Route("/api/admin/products/{id}", endpoint=api_admin_product_update, methods=["PUT"]),
    Route("/api/admin/products/{id}", endpoint=api_admin_product_delete, methods=["DELETE"]),
    Route("/api/admin/orders", endpoint=api_admin_orders_list, methods=["GET"]),
    Route("/api/admin/orders/{id}/status", endpoint=api_admin_order_update_status, methods=["PUT"]),
    Route("/api/admin/orders/{id}", endpoint=api_admin_order_delete, methods=["DELETE"]),
    Route("/api/admin/coupons", endpoint=api_admin_coupons_list, methods=["GET"]),
    Route("/api/admin/coupons", endpoint=api_admin_coupon_create, methods=["POST"]),
    Route("/api/admin/coupons/{code}", endpoint=api_admin_coupon_toggle, methods=["PUT"]),
    Route("/api/admin/coupons/{code}", endpoint=api_admin_coupon_delete, methods=["DELETE"]),
    Route("/api/admin/reviews", endpoint=api_admin_reviews_list, methods=["GET"]),
    Route("/api/admin/reviews/{id}", endpoint=api_admin_review_delete, methods=["DELETE"]),
    Route("/api/admin/contacts", endpoint=api_admin_contacts_list, methods=["GET"]),
    Route("/api/admin/contacts/{id}", endpoint=api_admin_contact_delete, methods=["DELETE"]),
    Route("/api/admin/newsletter", endpoint=api_admin_newsletter_list, methods=["GET"]),
    Route("/api/admin/newsletter/{id}", endpoint=api_admin_newsletter_delete, methods=["DELETE"]),
    Route("/api/admin/settings", endpoint=api_admin_update_settings, methods=["POST"]),

    Route("/api/health", endpoint=api_health, methods=["GET"]),
    Route("/api/products", endpoint=api_products, methods=["GET"]),
    Route("/api/products/{id}", endpoint=api_product_detail, methods=["GET"]),
    Route("/api/categories", endpoint=api_categories, methods=["GET"]),
    Route("/api/coupon/validate", endpoint=api_validate_coupon, methods=["POST"]),
    Route("/api/orders", endpoint=api_create_order, methods=["POST"]),
    Route("/api/orders/{tracking_code}", endpoint=api_get_order, methods=["GET"]),
    Route("/api/orders/{tracking_code}/pay", endpoint=api_pay_order, methods=["POST"]),
    Route("/api/orders/user/{phone}", endpoint=api_user_orders, methods=["GET"]),
    Route("/api/reviews", endpoint=api_add_review, methods=["POST"]),
    Route("/api/contact", endpoint=api_contact, methods=["POST"]),
    Route("/api/newsletter", endpoint=api_newsletter, methods=["POST"]),
    Mount("/css", app=StaticFiles(directory=str(BASE_DIR / "css")), name="css"),
    Mount("/js", app=StaticFiles(directory=str(BASE_DIR / "js")), name="js"),
    Mount("/assets", app=StaticFiles(directory=str(BASE_DIR / "assets")), name="assets"),
]

from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app):
    init_db()
    yield

app = Starlette(debug=True, routes=routes, middleware=middleware, lifespan=lifespan)



# =========================================================
# Main Entry Point
# =========================================================

if __name__ == "__main__":
    import uvicorn

    init_db()

    banner = """
========================================================================
   ✨ فروشگاه دیجیتال روشا (Rosha Digital Store) ✨
   --------------------------------------------------------
   سرور وب و وب‌سرویس RESTful پایتون با موفقیت فعال شد!
   🚀 آدرس سرور و فروشگاه: http://127.0.0.1:8000
   📄 دیتابیس محلی: rosha_store.db (SQLite)
   🛠 پشتیبانی از تمام متدهای API: سفارشات، پرداخت، محصولات و نظرات
========================================================================
    """
    print(banner)

    # اجرای سرور در پورت 8000
    try:
        uvicorn.run("index:app", host="127.0.0.1", port=8000, reload=False, log_level="info")
    except KeyboardInterrupt:
        print("\nسرور متوقف شد.")
