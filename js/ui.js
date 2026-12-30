/**
 * ui.js
 * تمام رفتارهای رابط کاربری: نوتیفیکیشن toast، مودال‌ها، کشوی سبد خرید،
 * کشوی علاقه‌مندی‌ها، تسویه حساب ۳ مرحله‌ای، شبیه‌ساز درگاه پرداخت شاپرک،
 * فاکتور رسمی خرید، رهگیری لحظه‌ای سفارش، پنل کاربری، سوالات متداول و جستجوی زنده.
 */
const R = window.Rosha;
R.UI = {};

/* ============ Toast ============ */
R.UI.toast = (message, type = 'success') => {
  const host = document.getElementById('toast-host');
  if (!host) return;

  const icons = { success: 'check', error: 'alert', info: 'heart' };
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="toast__icon">${R.icon(icons[type] || 'check')}</span>
    <span class="toast__msg">${message}</span>
  `;
  host.appendChild(el);

  requestAnimationFrame(() => el.classList.add('is-visible'));

  const remove = () => {
    el.classList.remove('is-visible');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 600);
  };
  setTimeout(remove, 3500);
};

/* ============ Header scroll state ============ */
R.UI.initHeaderScroll = () => {
  const header = document.getElementById('site-header');
  if (!header) return;
  let ticking = false;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();
};

/* ============ Body scroll lock helper ============ */
let lockCount = 0;
R.UI.lockBody = () => {
  lockCount++;
  document.body.classList.add('no-scroll');
};
R.UI.unlockBody = () => {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.body.classList.remove('no-scroll');
};

/* ============ Mobile Nav ============ */
R.UI.initMobileNav = () => {
  const toggle = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-nav');
  const overlay = document.getElementById('mobile-nav-overlay');
  const closeBtn = document.getElementById('mobile-nav-close');
  if (!toggle || !menu || !overlay) return;

  const open = () => {
    menu.classList.add('is-open');
    overlay.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    R.UI.lockBody();
  };
  const close = () => {
    menu.classList.remove('is-open');
    overlay.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    R.UI.unlockBody();
  };

  toggle.addEventListener('click', open);
  overlay.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
};

/* ============ Theme Toggle (Dark Mode) ============ */
R.UI.initTheme = () => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const key = 'rosha_theme';

  const stored = localStorage.getItem(key);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  const paint = () => {
    if (!toggle) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    toggle.innerHTML = R.icon(isDark ? 'sun' : 'moon');
    toggle.setAttribute('aria-label', isDark ? 'فعال‌سازی حالت روشن' : 'فعال‌سازی حالت تاریک');
  };
  paint();

  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(key, next);
    paint();
  });
};

/* ============ Scroll Reveal ============ */
R.UI.initScrollReveal = () => {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach((el) => observer.observe(el));
};

/* ============ Enhanced Quick View Modal with Tabs & Reviews ============ */
R.UI.initModal = () => {
  const modal = document.getElementById('quickview-modal');
  const overlay = document.getElementById('quickview-overlay');
  const closeBtn = document.getElementById('quickview-close');
  const body = document.getElementById('quickview-body');
  if (!modal) return;

  let currentProduct = null;
  let currentQty = 1;

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  const renderBody = () => {
    if (!currentProduct) return;
    const p = currentProduct;
    const discount = R.calcDiscount(p.price, p.oldPrice);
    const wished = R.cart.isWished(p.id);

    // ساخت جدول مشخصات فنی
    const specsHtml = p.specs && Object.keys(p.specs).length > 0
      ? `<table class="specs-table">
          <tbody>
            ${Object.entries(p.specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
          </tbody>
        </table>`
      : '<p class="text-muted">مشخصات تکمیلی به زودی اضافه می‌شود.</p>';

    // ساخت لیست نظرات
    const reviews = p.reviewsList || [];
    const reviewsHtml = reviews.length > 0
      ? reviews.map((r) => `
          <div class="review-item">
            <div class="review-head">
              <strong>${r.author || 'کاربر روشا'}</strong>
              <span class="stars">${R.renderStars(r.rating || 5)}</span>
              <small class="text-muted">${r.date || 'اخیر'}</small>
            </div>
            <p class="review-comment">${r.comment}</p>
          </div>
        `).join('')
      : '<p class="text-muted">هنوز نظری برای این کالا ثبت نشده است. اولین نظر را شما بنویسید!</p>';

    body.innerHTML = `
      <div class="quickview__media">
        <img src="${R.getProductImage(p)}" alt="${p.title}" class="quickview__thumb" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'">
        <div class="quickview__fallback gem-frame gem-frame--${p.category}" style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">
          ${R.icon(p.category === 'mobile' ? 'phone' : p.category)}
        </div>
      </div>
      <div class="quickview__info">
        <span class="eyebrow">${R.getCategoryName(p.category)}</span>
        <h3 class="quickview__title"><a href="product-detail.html?id=${p.id}" class="link-reset">${p.title}</a></h3>
        <div class="product-rating">
          <span class="stars">${R.renderStars(p.rating)}</span>
          <span class="rating-num">${R.toPersianDigits(p.rating)}</span>
          <span class="rating-count">(${R.toPersianDigits(p.reviews || reviews.length)} نظر خریداران)</span>
        </div>
        <p class="quickview__desc">${p.description}</p>
        <div class="price-row">
          ${discount ? `<span class="price-old">${R.formatPrice(p.oldPrice)}</span>` : ''}
          <span class="price-current">${R.formatPrice(p.price)}</span>
          ${discount ? `<span class="badge badge--danger">٪${R.toPersianDigits(discount)}-</span>` : ''}
        </div>
        <div class="qty-row">
          <span class="qty-label">تعداد</span>
          <div class="qty-control" role="group" aria-label="تعداد محصول">
            <button type="button" class="qty-btn" id="qv-dec" aria-label="کاهش تعداد">${R.icon('minus')}</button>
            <span class="qty-value" id="qv-qty">${R.toPersianDigits(currentQty)}</span>
            <button type="button" class="qty-btn" id="qv-inc" aria-label="افزایش تعداد">${R.icon('plus')}</button>
          </div>
        </div>
        <div class="quickview__actions">
          <button type="button" class="btn btn--primary btn--block" id="qv-add">
            ${R.icon('cart')} افزودن به سبد خرید
          </button>
          <button type="button" class="icon-btn icon-btn--outline wishlist-btn ${wished ? 'is-active' : ''}" id="qv-wish" aria-pressed="${wished}" aria-label="علاقه‌مندی‌ها">
            ${R.icon('heart')}
          </button>
        </div>
        <a href="product-detail.html?id=${p.id}" class="btn btn--outline btn--block" style="margin-top:8px;">
          مشاهده صفحه کامل و خرید اختصاصی
        </a>

        <!-- تب‌های مشخصات و نظرات -->
        <div class="quickview__tabs">
          <button type="button" class="tab-btn is-active" data-tab="specs">مشخصات فنی</button>
          <button type="button" class="tab-btn" data-tab="reviews">نظرات کاربران (${R.toPersianDigits(reviews.length)})</button>
        </div>

        <div class="tab-pane is-active" id="qv-tab-specs">
          ${specsHtml}
        </div>

        <div class="tab-pane" id="qv-tab-reviews">
          <div class="reviews-container">${reviewsHtml}</div>
          <div class="add-review-box">
            <h4>ثبت دیدگاه جدید برای این کالا</h4>
            <form id="qv-review-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="rev-author">نام شما</label>
                  <input type="text" id="rev-author" placeholder="مثال: سارا محمدی" required>
                </div>
                <div class="form-group">
                  <label>امتیاز شما</label>
                  <div class="stars-picker" id="stars-picker">
                    ${[1,2,3,4,5].map((i) => `<span class="star-pick-btn is-active" data-val="${i}">${R.icon('check')}</span>`).join('')}
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label for="rev-comment">متن دیدگاه</label>
                <textarea id="rev-comment" rows="2" placeholder="تجربه خود از کار با این کالا را بنویسید…" required></textarea>
              </div>
              <button type="submit" class="btn btn--outline btn--sm" style="margin-top:8px;">ارسال نظر</button>
            </form>
          </div>
        </div>

      </div>
    `;

    // دکمه‌های کنترل تعداد
    document.getElementById('qv-dec').addEventListener('click', () => {
      currentQty = Math.max(1, currentQty - 1);
      document.getElementById('qv-qty').textContent = R.toPersianDigits(currentQty);
    });
    document.getElementById('qv-inc').addEventListener('click', () => {
      currentQty += 1;
      document.getElementById('qv-qty').textContent = R.toPersianDigits(currentQty);
    });

    // افزودن به سبد
    document.getElementById('qv-add').addEventListener('click', () => {
      R.cart.add(p.id, currentQty);
      R.UI.toast(`تعداد ${R.toPersianDigits(currentQty)} عدد «${p.title}» به سبد اضافه شد`, 'success');
      close();
    });

    // علاقه‌مندی
    document.getElementById('qv-wish').addEventListener('click', (e) => {
      const added = R.cart.toggleWishlist(p.id);
      e.currentTarget.classList.toggle('is-active', added);
      e.currentTarget.setAttribute('aria-pressed', String(added));
      R.UI.toast(added ? 'به لیست علاقه‌مندی‌ها افزوده شد' : 'از لیست علاقه‌مندی‌ها حذف شد', 'info');
    });

    // مدیریت تب‌ها
    body.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('is-active'));
        body.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.getElementById(`qv-tab-${btn.dataset.tab}`).classList.add('is-active');
      });
    });

    // ثبت نظر
    let selectedRating = 5;
    const picker = document.getElementById('stars-picker');
    picker?.querySelectorAll('.star-pick-btn').forEach((starBtn) => {
      starBtn.addEventListener('click', () => {
        selectedRating = Number(starBtn.dataset.val);
        picker.querySelectorAll('.star-pick-btn').forEach((sb) => {
          sb.classList.toggle('is-active', Number(sb.dataset.val) <= selectedRating);
        });
      });
    });

    document.getElementById('qv-review-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const author = document.getElementById('rev-author').value.trim();
      const comment = document.getElementById('rev-comment').value.trim();
      if (!comment) return;

      await R.api.addReview({ product_id: p.id, author, rating: selectedRating, comment });
      R.UI.toast('نظر ارزشمند شما با موفقیت ثبت شد', 'success');
      renderBody(); // رفرش محتوای مودال
    });
  };

  R.UI.openQuickView = (productId) => {
    currentProduct = R.getProductById(productId);
    currentQty = 1;
    if (!currentProduct) return;
    renderBody();
    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
    closeBtn.focus();
  };

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
};

/* ============ Cart Drawer ============ */
R.UI.initCartDrawer = () => {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  const closeBtn = document.getElementById('cart-close');
  const list = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const emptyEl = document.getElementById('cart-empty');
  const shippingText = document.getElementById('cart-shipping-text');
  const openers = document.querySelectorAll('[data-open-cart]');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  if (!drawer) return;

  const open = () => {
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
  };
  const close = () => {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  const renderItem = (item) => {
    const p = R.getProductById(item.id);
    if (!p) return '';
    return `
      <li class="cart-item" data-id="${p.id}">
        <img src="${R.getProductImage(p)}" alt="${p.title}" style="width:54px;height:54px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;">
        <div class="cart-item__info">
          <p class="cart-item__title">${p.title}</p>
          <span class="cart-item__price">${R.formatPrice(p.price)}</span>
          <div class="qty-control qty-control--sm" role="group" aria-label="تعداد ${p.title}">
            <button type="button" class="qty-btn" data-action="dec" aria-label="کاهش تعداد">${R.icon('minus')}</button>
            <span class="qty-value">${R.toPersianDigits(item.qty)}</span>
            <button type="button" class="qty-btn" data-action="inc" aria-label="افزایش تعداد">${R.icon('plus')}</button>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-action="remove" aria-label="حذف ${p.title} از سبد">
          ${R.icon('trash')}
        </button>
      </li>
    `;
  };

  const render = () => {
    const items = R.cart.items;
    list.innerHTML = items.map(renderItem).join('');
    const subtotal = R.cart.getTotal();
    subtotalEl.textContent = R.formatPrice(subtotal);
    emptyEl.hidden = items.length > 0;
    list.hidden = items.length === 0;

    if (shippingText) {
      if (subtotal >= 2000000) {
        shippingText.innerHTML = '<span style="color:var(--primary);font-weight:700;">رایگان (طرح ویژه)</span>';
      } else {
        shippingText.textContent = `${R.toPersianDigits('۶۵,۰۰۰')} تومان`;
      }
    }

    document.querySelectorAll('.cart-count').forEach((el) => {
      el.textContent = R.toPersianDigits(R.cart.getCount());
      el.classList.toggle('is-visible', R.cart.getCount() > 0);
    });
  };

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.closest('.cart-item').dataset.id;
    const item = R.cart.items.find((it) => it.id === id);
    if (btn.dataset.action === 'inc') R.cart.setQty(id, item.qty + 1);
    if (btn.dataset.action === 'dec') {
      if (item.qty <= 1) {
        R.cart.remove(id);
        R.UI.toast('محصول از سبد خرید حذف شد', 'info');
      } else {
        R.cart.setQty(id, item.qty - 1);
      }
    }
    if (btn.dataset.action === 'remove') {
      R.cart.remove(id);
      R.UI.toast('محصول از سبد خرید حذف شد', 'info');
    }
  });

  openers.forEach((btn) => btn.addEventListener('click', open));
  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  document.getElementById('cart-continue')?.addEventListener('click', close);
  document.getElementById('cart-empty-browse')?.addEventListener('click', close);

  // دکمه ورود به مرحله تسویه حساب
  checkoutBtn?.addEventListener('click', () => {
    if (R.cart.getCount() === 0) {
      R.UI.toast('سبد خرید شما خالی است!', 'error');
      return;
    }
    close();
    R.UI.openCheckout();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
  });

  document.addEventListener('rosha:cart-updated', render);
  render();
};

/* ============ Wishlist Drawer ============ */
R.UI.initWishlistDrawer = () => {
  const drawer = document.getElementById('wishlist-drawer');
  const overlay = document.getElementById('wishlist-overlay');
  const closeBtn = document.getElementById('wishlist-close');
  const closeBtn2 = document.getElementById('wishlist-close-btn');
  const list = document.getElementById('wishlist-items');
  const emptyEl = document.getElementById('wishlist-empty');
  const triggers = document.querySelectorAll('[data-open-wishlist]');
  const countBadge = document.getElementById('wishlist-count');

  if (!drawer) return;

  const open = () => {
    render();
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
  };
  const close = () => {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  const renderItem = (id) => {
    const p = R.getProductById(id);
    if (!p) return '';
    return `
      <li class="cart-item" data-id="${p.id}">
        <img src="${R.getProductImage(p)}" alt="${p.title}" style="width:54px;height:54px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;">
        <div class="cart-item__info">
          <p class="cart-item__title">${p.title}</p>
          <span class="cart-item__price">${R.formatPrice(p.price)}</span>
          <button type="button" class="btn btn--primary btn--sm" data-action="move-to-cart" style="margin-top:6px;padding:4px 10px;font-size:.78rem;">
            ${R.icon('cart')} انتقال به سبد
          </button>
        </div>
        <button type="button" class="cart-item__remove" data-action="remove-wish" aria-label="حذف از علاقه‌مندی‌ها">
          ${R.icon('trash')}
        </button>
      </li>
    `;
  };

  const render = () => {
    const wishes = R.cart.wishlist;
    list.innerHTML = wishes.map(renderItem).join('');
    emptyEl.hidden = wishes.length > 0;
    list.hidden = wishes.length === 0;

    if (countBadge) {
      countBadge.textContent = R.toPersianDigits(wishes.length);
      countBadge.hidden = wishes.length === 0;
    }
  };

  list.addEventListener('click', (e) => {
    const moveBtn = e.target.closest('[data-action="move-to-cart"]');
    if (moveBtn) {
      const id = moveBtn.closest('.cart-item').dataset.id;
      R.cart.moveToCart(id);
      R.UI.toast('محصول به سبد خرید منتقل شد', 'success');
      render();
      return;
    }
    const remBtn = e.target.closest('[data-action="remove-wish"]');
    if (remBtn) {
      const id = remBtn.closest('.cart-item').dataset.id;
      R.cart.toggleWishlist(id);
      R.UI.toast('محصول از علاقه‌مندی‌ها حذف شد', 'info');
      render();
    }
  });

  triggers.forEach((btn) => btn.addEventListener('click', open));
  overlay.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  closeBtn2?.addEventListener('click', close);
  document.getElementById('wishlist-empty-browse')?.addEventListener('click', close);

  document.addEventListener('rosha:wishlist-updated', render);
  render();
};

/* ============ Multi-Step Checkout Modal ============ */
R.UI.initCheckoutModal = () => {
  const modal = document.getElementById('checkout-modal');
  const overlay = document.getElementById('checkout-overlay');
  const closeBtn = document.getElementById('checkout-close');
  if (!modal) return;

  let currentStep = 1;

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  const setStep = (step) => {
    currentStep = step;
    [1, 2, 3].forEach((s) => {
      const pane = document.getElementById(`checkout-pane-${s}`);
      const ind = document.getElementById(`step-ind-${s}`);
      if (pane) pane.classList.toggle('is-active', s === step);
      if (ind) {
        ind.classList.toggle('is-active', s === step);
        ind.classList.toggle('is-done', s < step);
      }
    });

    if (step === 1) renderStep1();
    if (step === 2) renderStep2();
    if (step === 3) renderStep3();
  };

  // گام ۱: بازبینی و کوپن
  const renderStep1 = () => {
    const itemsPreview = document.getElementById('checkout-items-list');
    const items = R.cart.items;
    itemsPreview.innerHTML = items.map((it) => {
      const p = R.getProductById(it.id);
      if (!p) return '';
      return `
        <div class="chk-item-line">
          <span>${p.title} (×${R.toPersianDigits(it.qty)})</span>
          <strong>${R.formatPrice(p.price * it.qty)}</strong>
        </div>
      `;
    }).join('');

    const subtotal = R.cart.getTotal();
    const discount = R.cart.getDiscount();
    const shipping = R.cart.getShippingFee();
    const grand = R.cart.getGrandTotal();

    document.getElementById('chk-subtotal').textContent = R.formatPrice(subtotal);
    const discRow = document.getElementById('chk-discount-row');
    if (discount > 0) {
      discRow.hidden = false;
      document.getElementById('chk-discount').textContent = `- ${R.formatPrice(discount)}`;
    } else {
      discRow.hidden = true;
    }
    document.getElementById('chk-shipping').textContent = shipping === 0 ? 'رایگان' : R.formatPrice(shipping);
    document.getElementById('chk-grandtotal').textContent = R.formatPrice(grand);

    // وضعیت کوپن فعال
    const appliedTag = document.getElementById('applied-coupon-tag');
    if (R.cart.coupon) {
      appliedTag.hidden = false;
      document.getElementById('coupon-info-text').textContent = `کد تخفیف فعال: ${R.cart.coupon.code} (${R.cart.coupon.percent || 10}٪ تخفیف)`;
    } else {
      appliedTag.hidden = true;
    }
  };

  // گام ۲: استان‌ها و شهرهای ایران
  const renderStep2 = () => {
    const provSelect = document.getElementById('ship-province');
    const citySelect = document.getElementById('ship-city');
    if (!provSelect || provSelect.options.length > 0) return;

    provSelect.innerHTML = '<option value="">انتخاب استان…</option>' +
      R.provinces.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');

    provSelect.addEventListener('change', () => {
      const selected = R.provinces.find((p) => p.name === provSelect.value);
      if (selected) {
        citySelect.innerHTML = selected.cities.map((c) => `<option value="${c}">${c}</option>`).join('');
      } else {
        citySelect.innerHTML = '<option value="">ابتدا استان را انتخاب کنید</option>';
      }
    });

    provSelect.value = 'تهران';
    provSelect.dispatchEvent(new Event('change'));
  };

  // گام ۳: تایید نهایی و مرور
  const renderStep3 = () => {
    const recap = document.getElementById('final-order-recap');
    const name = document.getElementById('ship-name').value.trim();
    const phone = document.getElementById('ship-phone').value.trim();
    const province = document.getElementById('ship-province').value;
    const city = document.getElementById('ship-city').value;
    const address = document.getElementById('ship-address').value.trim();
    const grand = R.cart.getGrandTotal();

    recap.innerHTML = `
      <div><strong>تحویل‌گیرنده:</strong> ${name} — <strong>شماره تماس:</strong> ${phone}</div>
      <div><strong>مقصد مرسوله:</strong> ${province}، ${city} — ${address}</div>
      <div><strong>مبلغ پرداختی نهایی:</strong> <span style="color:var(--primary);font-weight:800;">${R.formatPrice(grand)}</span></div>
    `;
  };

  // رویدادهای کوپن
  document.getElementById('apply-coupon-btn')?.addEventListener('click', async () => {
    const input = document.getElementById('checkout-coupon-input');
    const code = (input.value || '').trim();
    if (!code) {
      R.UI.toast('لطفاً کد تخفیف را وارد کنید', 'error');
      return;
    }
    const res = await R.api.validateCoupon(code, R.cart.getTotal());
    if (res.valid) {
      R.cart.setCoupon(res);
      R.UI.toast(res.message, 'success');
      input.value = '';
      renderStep1();
    } else {
      R.UI.toast(res.message, 'error');
    }
  });

  document.getElementById('remove-coupon-btn')?.addEventListener('click', () => {
    R.cart.removeCoupon();
    R.UI.toast('کد تخفیف حذف شد', 'info');
    renderStep1();
  });

  document.querySelectorAll('.chip-coupon').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.getElementById('checkout-coupon-input').value = chip.dataset.code;
      document.getElementById('apply-coupon-btn').click();
    });
  });

  // کنترل جابه‌جایی گام‌ها
  document.getElementById('chk-back-to-cart')?.addEventListener('click', () => {
    close();
    document.querySelector('[data-open-cart]')?.click();
  });
  document.getElementById('chk-to-step-2')?.addEventListener('click', () => setStep(2));
  document.getElementById('chk-back-to-1')?.addEventListener('click', () => setStep(1));

  document.getElementById('chk-to-step-3')?.addEventListener('click', (e) => {
    e.preventDefault();
    const name = document.getElementById('ship-name').value.trim();
    const phone = document.getElementById('ship-phone').value.trim();
    const address = document.getElementById('ship-address').value.trim();

    if (!name) {
      R.UI.toast('لطفاً نام تحویل‌گیرنده را وارد کنید', 'error');
      document.getElementById('ship-name').focus();
      return;
    }
    if (!phone || !/^09\d{9}$/.test(R.toEnglishDigits(phone))) {
      R.UI.toast('شماره همراه باید با ۰۹ شروع شود و ۱۱ رقمی باشد', 'error');
      document.getElementById('ship-phone').focus();
      return;
    }
    if (!address) {
      R.UI.toast('لطفاً آدرس پستی دقیق را وارد کنید', 'error');
      document.getElementById('ship-address').focus();
      return;
    }

    const shipMethod = document.getElementById('ship-method').value;
    R.cart.setShippingMethod(shipMethod);

    setStep(3);
  });

  document.getElementById('chk-back-to-2')?.addEventListener('click', () => setStep(2));

  // انتخاب کارت پرداخت
  document.querySelectorAll('input[name="payment_choice"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.payment-method-card').forEach((c) => c.classList.remove('is-selected'));
      radio.closest('.payment-method-card')?.classList.add('is-selected');
    });
  });

  // ثبت نهایی سفارش
  document.getElementById('chk-submit-order')?.addEventListener('click', async () => {
    const isOnline = document.querySelector('input[name="payment_choice"]:checked')?.value === 'online';
    const orderData = {
      name: document.getElementById('ship-name').value.trim(),
      phone: R.toEnglishDigits(document.getElementById('ship-phone').value.trim()),
      province: document.getElementById('ship-province').value,
      city: document.getElementById('ship-city').value,
      address: document.getElementById('ship-address').value.trim(),
      postal_code: document.getElementById('ship-postal').value.trim(),
      shipping_method: document.getElementById('ship-method').value,
      payment_method: isOnline ? 'درگاه بانکی شاپرک' : 'پرداخت در محل',
      items: R.cart.items,
      coupon: R.cart.coupon ? R.cart.coupon.code : null,
      subtotal: R.cart.getTotal(),
      discount_amount: R.cart.getDiscount(),
      shipping_fee: R.cart.getShippingFee(),
      total_amount: R.cart.getGrandTotal()
    };

    const res = await R.api.createOrder(orderData);
    if (!res.success) {
      R.UI.toast(res.message || 'خطا در ثبت سفارش', 'error');
      return;
    }

    close();

    if (isOnline) {
      // باز کردن شبیه‌ساز درگاه شاپرک
      R.UI.openGateway(res);
    } else {
      // پرداخت در محل -> نمایش فاکتور
      R.cart.clear();
      R.UI.openInvoice(res);
      R.UI.toast('سفارش شما با موفقیت ثبت شد و در صف آماده‌سازی قرار گرفت.', 'success');
    }
  });

  R.UI.openCheckout = () => {
    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
    setStep(1);
    closeBtn.focus();
  };

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
};

/* ============ Simulated Shaparak Gateway ============ */
R.UI.initGatewayModal = () => {
  const modal = document.getElementById('gateway-modal');
  const overlay = document.getElementById('gateway-overlay');
  const cancelBtn = document.getElementById('gw-cancel');
  const form = document.getElementById('gateway-form');
  const cardInput = document.getElementById('gw-card');
  const detectedBank = document.getElementById('detected-bank-name');
  const sampleCardBtn = document.getElementById('fill-sample-card');
  const requestOtpBtn = document.getElementById('gw-request-otp');
  const otpTimer = document.getElementById('otp-timer');
  const otpBtnText = document.getElementById('otp-btn-text');

  if (!modal) return;
  let currentOrder = null;
  let timerInterval = null;

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
    clearInterval(timerInterval);
  };

  // فرمت ۴ رقمی کارت و تشخیص خودکار بانک
  cardInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    let parts = [];
    for (let i = 0; i < val.length; i += 4) {
      parts.push(val.substring(i, i + 4));
    }
    e.target.value = parts.join(' - ');

    const bank = R.getBankByCardNumber(val);
    if (bank) {
      detectedBank.textContent = bank.name;
      detectedBank.style.color = bank.color;
    } else {
      detectedBank.textContent = 'کارت عضو شتاب';
      detectedBank.style.color = '';
    }
  });

  // کارت تستی
  sampleCardBtn.addEventListener('click', () => {
    cardInput.value = '۶۰۳۷ - ۹۹۱۸ - ۴۵۲۱ - ۷۳۹۰';
    cardInput.dispatchEvent(new Event('input'));
    document.getElementById('gw-cvv2').value = '۴۸۲';
    document.getElementById('gw-exp-month').value = '۰۸';
    document.getElementById('gw-exp-year').value = '۰۶';
    document.getElementById('gw-otp').value = '۹۴۲۸۱۰';
    R.UI.toast('اطلاعات کارت تستی با موفقیت درج شد', 'info');
  });

  // رمز پویا
  requestOtpBtn.addEventListener('click', () => {
    let seconds = 120;
    otpTimer.hidden = false;
    otpBtnText.textContent = 'ارسال شد';
    requestOtpBtn.disabled = true;

    // شبیه‌سازی ارسال رمز پیامکی
    setTimeout(() => {
      document.getElementById('gw-otp').value = '۸۴۳۱۲۰';
      R.UI.toast('رمز پویا با پیامک ارسال شد و خودکار جای‌گذاری گردید: ۸۴۳۱۲۰', 'success');
    }, 1200);

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      seconds--;
      otpTimer.textContent = `(${R.toPersianDigits(seconds)})`;
      if (seconds <= 0) {
        clearInterval(timerInterval);
        requestOtpBtn.disabled = false;
        otpBtnText.textContent = 'درخواست رمز پویا';
        otpTimer.hidden = true;
      }
    }, 1000);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const card = cardInput.value.trim();
    if (card.replace(/\D/g, '').length < 16) {
      R.UI.toast('لطفاً شماره کارت ۱۶ رقمی معتبر وارد کنید', 'error');
      cardInput.focus();
      return;
    }

    const payBtn = document.getElementById('gw-pay-submit');
    const sp = document.getElementById('gw-spinner');
    const txt = document.getElementById('pay-submit-text');
    payBtn.disabled = true;
    sp.hidden = false;
    txt.textContent = 'در حال ارتباط با بانک…';

    setTimeout(async () => {
      const payRes = await R.api.payOrder(currentOrder.tracking_code, card);
      payBtn.disabled = false;
      sp.hidden = true;
      txt.textContent = 'پرداخت و تکمیل خرید';

      close();
      R.cart.clear();

      currentOrder.payment_status = 'paid';
      currentOrder.order_status = 'processing';
      R.UI.openInvoice(currentOrder);
      R.UI.toast('تراکنش با موفقیت در شبکه شاپرک تایید شد.', 'success');
    }, 1400);
  });

  R.UI.openGateway = (order) => {
    currentOrder = order;
    document.getElementById('gw-amount').textContent = R.formatPrice(order.total_amount);
    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
    sampleCardBtn.click();
  };

  overlay.addEventListener('click', close);
  cancelBtn.addEventListener('click', close);
};

/* ============ Official Invoice Modal ============ */
R.UI.initInvoiceModal = () => {
  const modal = document.getElementById('invoice-modal');
  const overlay = document.getElementById('invoice-overlay');
  const closeBtn = document.getElementById('invoice-close');
  if (!modal) return;

  let activeOrder = null;

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  R.UI.openInvoice = (order) => {
    activeOrder = order;
    document.getElementById('inv-tracking-code').textContent = order.tracking_code;
    document.getElementById('inv-date').textContent = order.created_at || new Date().toLocaleDateString('fa-IR');
    document.getElementById('inv-customer-name').textContent = order.customer_name;
    document.getElementById('inv-customer-phone').textContent = order.phone;
    document.getElementById('inv-customer-address').textContent = `${order.province || ''} ${order.city || ''} — ${order.address || ''}`;

    const badge = document.getElementById('inv-payment-badge');
    badge.textContent = order.payment_status === 'paid' ? 'پرداخت موفق شاپرک' : 'پرداخت در محل';
    badge.className = `badge ${order.payment_status === 'paid' ? 'badge--success' : 'badge--gold'}`;

    const tbody = document.getElementById('inv-items-body');
    tbody.innerHTML = (order.items || []).map((it, idx) => {
      const p = R.getProductById(it.id) || it;
      return `
        <tr>
          <td>${R.toPersianDigits(idx + 1)}</td>
          <td><strong>${p.title}</strong></td>
          <td>${R.getCategoryName(p.category)}</td>
          <td>${R.toPersianDigits(it.qty)}</td>
          <td>${R.formatPrice(p.price)}</td>
          <td>${R.formatPrice(p.price * it.qty)}</td>
        </tr>
      `;
    }).join('');

    document.getElementById('inv-subtotal').textContent = R.formatPrice(order.subtotal || order.total_amount);
    const discRow = document.getElementById('inv-disc-row');
    if (order.discount_amount > 0) {
      discRow.hidden = false;
      document.getElementById('inv-discount').textContent = `- ${R.formatPrice(order.discount_amount)}`;
    } else {
      discRow.hidden = true;
    }
    document.getElementById('inv-shipping').textContent = (order.shipping_fee === 0 || !order.shipping_fee) ? 'رایگان' : R.formatPrice(order.shipping_fee);
    document.getElementById('inv-grandtotal').textContent = R.formatPrice(order.total_amount);

    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
  };

  document.getElementById('inv-copy-code')?.addEventListener('click', () => {
    if (activeOrder) {
      navigator.clipboard?.writeText(activeOrder.tracking_code);
      R.UI.toast(`کد رهگیری ${activeOrder.tracking_code} کپی شد`, 'info');
    }
  });

  document.getElementById('inv-print-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('inv-track-btn')?.addEventListener('click', () => {
    if (activeOrder) {
      close();
      R.UI.openTracking(activeOrder.tracking_code);
    }
  });

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
};

/* ============ Order Tracking Modal (5-Step Timeline) ============ */
R.UI.initTrackingModal = () => {
  const modal = document.getElementById('tracking-modal');
  const overlay = document.getElementById('tracking-overlay');
  const closeBtn = document.getElementById('tracking-close');
  if (!modal) return;

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  R.UI.openTracking = async (trackingCode) => {
    const res = await R.api.getOrder(trackingCode);
    if (!res.found) {
      R.UI.toast('سفارشی با این کد رهگیری پیدا نشد', 'error');
      return;
    }

    document.getElementById('tr-code-display').textContent = res.tracking_code;
    document.getElementById('tr-date-display').textContent = `تاریخ ثبت: ${res.created_at || 'امروز'} | تحویل به: ${res.customer_name}`;

    const timelineHost = document.getElementById('tr-timeline');
    const steps = res.status_steps || [
      { id: 'registered', title: 'ثبت سفارش در سامانه', desc: 'سفارش در سیستم روشا ثبت شد', done: true },
      { id: 'verified', title: 'تایید مالی و رزرو کالا', desc: 'پرداخت تایید و کالا رزرو شد', done: true },
      { id: 'processing', title: 'بسته‌بندی ایمن روشا', desc: 'کالا در بسته‌بندی ضدضربه قرار گرفت', done: true },
      { id: 'shipped', title: 'ارسال با پست پیشتاز / پیک', desc: 'مرسوله رهسپار مقصد شد', done: false },
      { id: 'delivered', title: 'تحویل نهایی به خریدار', desc: 'تحویل کالا با امضای گیرنده', done: false },
    ];

    timelineHost.innerHTML = steps.map((st, i) => `
      <div class="timeline-step ${st.done ? 'is-done' : ''} ${!st.done && (i === 0 || steps[i-1].done) ? 'is-current' : ''}">
        <div class="step-circle">${R.icon(st.done ? 'check' : 'package')}</div>
        <div class="step-label">
          <strong>${st.title}</strong>
          <p>${st.desc}</p>
        </div>
      </div>
    `).join('');

    const itemsHost = document.getElementById('tr-items-list');
    itemsHost.innerHTML = (res.items || []).map((it) => {
      const p = R.getProductById(it.id) || it;
      return `<li><span>${p.title}</span><strong>${R.toPersianDigits(it.qty)} عدد</strong></li>`;
    }).join('');

    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
  };

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
};

/* ============ User Auth & Profile Modal ============ */
R.UI.initAuthModal = () => {
  const modal = document.getElementById('auth-modal');
  const overlay = document.getElementById('auth-overlay');
  const closeBtn = document.getElementById('auth-close');
  const triggers = [document.getElementById('user-trigger'), document.getElementById('mobile-user-btn')];
  const loginView = document.getElementById('auth-login-view');
  const profileView = document.getElementById('auth-profile-view');
  const form = document.getElementById('login-form');
  const phoneInput = document.getElementById('auth-phone');
  const otpGroup = document.getElementById('auth-otp-group');
  const submitBtn = document.getElementById('auth-submit-btn');
  const logoutBtn = document.getElementById('prof-logout-btn');
  const activeDot = document.getElementById('user-active-dot');

  if (!modal) return;

  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem('rosha_user_v1'));
    } catch (e) {
      return null;
    }
  };

  const setUser = (user) => {
    if (user) {
      localStorage.setItem('rosha_user_v1', JSON.stringify(user));
      if (activeDot) activeDot.hidden = false;
    } else {
      localStorage.removeItem('rosha_user_v1');
      if (activeDot) activeDot.hidden = true;
    }
  };

  const open = () => {
    const user = getUser();
    if (user) {
      loginView.hidden = true;
      profileView.hidden = false;
      document.getElementById('prof-user-phone').textContent = `کاربر گرامی (${user.phone})`;

      // بارگذاری سفارشات گذشته
      const orders = JSON.parse(localStorage.getItem('rosha_orders_v1') || '[]');
      const ordersList = document.getElementById('prof-orders-list');
      if (orders.length > 0) {
        ordersList.innerHTML = orders.map((o) => `
          <div class="profile-order-card">
            <div>
              <strong data-track="${o.tracking_code}">${o.tracking_code}</strong>
              <small style="display:block;color:var(--muted);">${o.created_at}</small>
            </div>
            <div>
              <span>${R.formatPrice(o.total_amount)}</span>
              <span class="badge ${o.payment_status === 'paid' ? 'badge--success' : 'badge--gold'}">${o.payment_status === 'paid' ? 'پرداخت شده' : 'در انتظار'}</span>
            </div>
          </div>
        `).join('');

        ordersList.querySelectorAll('[data-track]').forEach((el) => {
          el.addEventListener('click', () => {
            close();
            R.UI.openTracking(el.dataset.track);
          });
        });
      } else {
        ordersList.innerHTML = '<p class="text-muted" style="text-align:center;padding:16px;">هنوز خریدی ثبت نکرده‌اید.</p>';
      }
    } else {
      loginView.hidden = false;
      profileView.hidden = true;
      otpGroup.hidden = true;
      submitBtn.textContent = 'ارسال کد تایید';
    }

    modal.classList.add('is-open');
    overlay.classList.add('is-open');
    R.UI.lockBody();
  };

  const close = () => {
    modal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    R.UI.unlockBody();
  };

  let waitingForOtp = false;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = R.toEnglishDigits(phoneInput.value.trim());
    if (!phone || !/^09\d{9}$/.test(phone)) {
      R.UI.toast('لطفاً شماره موبایل معتبر با ۰۹ وارد کنید', 'error');
      phoneInput.focus();
      return;
    }

    if (!waitingForOtp) {
      waitingForOtp = true;
      otpGroup.hidden = false;
      submitBtn.textContent = 'تایید و ورود به حساب';
      document.getElementById('auth-otp').value = '۱۲۳۴';
      R.UI.toast('کد تایید ۱۲۳۴ به شماره شما ارسال شد', 'info');
      return;
    }

    const otp = document.getElementById('auth-otp').value.trim();
    if (otp !== '1234' && otp !== '۱۲۳۴') {
      R.UI.toast('کد تایید اشتباه است (کد تستی: ۱۲۳۴)', 'error');
      return;
    }

    setUser({ phone, loggedInAt: new Date().toISOString() });
    R.UI.toast('با موفقیت وارد حساب کاربری شدید', 'success');
    open();
  });

  logoutBtn.addEventListener('click', () => {
    setUser(null);
    R.UI.toast('از حساب کاربری خارج شدید', 'info');
    open();
  });

  triggers.forEach((btn) => btn?.addEventListener('click', open));
  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);

  // بررسی وضعیت اولیه لاگین
  if (getUser() && activeDot) activeDot.hidden = false;
};

/* ============ Live Search Autocomplete ============ */
R.UI.initLiveSearch = () => {
  const setupInput = (inputId, dropId) => {
    const input = document.getElementById(inputId);
    const drop = document.getElementById(dropId);
    if (!input || !drop) return;

    input.addEventListener('input', () => {
      const term = input.value.trim().toLowerCase();
      if (!term || term.length < 2) {
        drop.hidden = true;
        drop.innerHTML = '';
        return;
      }

      const matches = R.products.filter((p) =>
        p.title.toLowerCase().includes(term) ||
        R.getCategoryName(p.category).toLowerCase().includes(term)
      ).slice(0, 5);

      if (matches.length === 0) {
        drop.innerHTML = '<div class="search-drop-empty">کالایی با این نام یافت نشد.</div>';
        drop.hidden = false;
        return;
      }

      drop.innerHTML = matches.map((p) => `
        <div class="search-drop-item" data-id="${p.id}">
          <div class="search-drop-thumb gem-frame gem-frame--${p.category}">${R.icon(p.category === 'mobile' ? 'phone' : p.category)}</div>
          <div class="search-drop-info">
            <div class="search-drop-title">${p.title}</div>
            <div class="search-drop-meta">
              <span class="search-drop-cat">${R.getCategoryName(p.category)}</span>
              <span class="search-drop-price">${R.formatPrice(p.price)}</span>
            </div>
          </div>
        </div>
      `).join('');
      drop.hidden = false;
    });

    drop.addEventListener('click', (e) => {
      const item = e.target.closest('.search-drop-item');
      if (item) {
        drop.hidden = true;
        R.UI.openQuickView(item.dataset.id);
      }
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !drop.contains(e.target)) {
        drop.hidden = true;
      }
    });
  };

  setupInput('search-input', 'search-dropdown-desktop');
  setupInput('search-input-mobile', 'search-dropdown-mobile');
};

/* ============ FAQ Accordion ============ */
R.UI.initFAQ = () => {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      items.forEach((it) => it.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
};

/* ============ Contact Form ============ */
R.UI.initContact = () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const phone = document.getElementById('c-phone').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const subject = document.getElementById('c-subject').value;
    const message = document.getElementById('c-message').value.trim();

    if (!name || !email || !message) {
      R.UI.toast('لطفاً فیلدهای ستاره‌دار را تکمیل کنید', 'error');
      return;
    }

    const res = await R.api.sendContact({ name, phone, email, subject, message });
    R.UI.toast(res.message, 'success');
    form.reset();
  });
};

/* ============ Testimonial Slider ============ */
R.UI.initTestimonialSlider = () => {
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsHost = document.getElementById('testimonial-dots');
  if (!track) return;

  const slides = Array.from(track.children);
  let index = 0;
  let autoTimer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', `نمایش نظر ${R.toPersianDigits(i + 1)}`);
    dot.addEventListener('click', () => goTo(i));
    dotsHost.appendChild(dot);
  });
  const dots = Array.from(dotsHost.children);

  const update = () => {
    track.style.transform = `translateX(${-index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  };

  const goTo = (i) => {
    index = (i + slides.length) % slides.length;
    update();
    restartAuto();
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const restartAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 6000);
  };

  prevBtn?.addEventListener('click', prev);
  nextBtn?.addEventListener('click', next);
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.parentElement.addEventListener('mouseleave', restartAuto);

  update();
  restartAuto();
};

/* ============ Countdown ============ */
R.UI.initCountdown = () => {
  const box = document.getElementById('countdown');
  if (!box) return;
  const key = 'rosha_offer_deadline';
  const DURATION = 1000 * 60 * 60 * 30; // ۳۰ ساعت

  let deadline = Number(localStorage.getItem(key));
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + DURATION;
    localStorage.setItem(key, String(deadline));
  }

  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-minutes');
  const sEl = document.getElementById('cd-seconds');
  const endedEl = document.getElementById('countdown-ended');

  const pad = (n) => R.toPersianDigits(String(n).padStart(2, '0'));

  const tick = () => {
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      clearInterval(timer);
      box.hidden = true;
      endedEl.hidden = false;
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(minutes);
    sEl.textContent = pad(seconds);
  };

  tick();
  const timer = setInterval(tick, 1000);
};
