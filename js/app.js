/**
 * app.js
 * راه‌اندازی کامل فروشگاه دیجیتال روشا، فیلترها، رهگیری سفارش، ارتباط با API و تفویض رویدادها
 */
(() => {
  const R = window.Rosha;

  /* ---------- ساخت HTML یک کارت محصول ---------- */
  const productCard = (p, { rank } = {}) => {
    const discount = R.calcDiscount(p.price, p.oldPrice);
    const wished = R.cart.isWished(p.id);
    const imgSrc = R.getProductImage(p);
    return `
      <article class="product-card reveal" data-id="${p.id}" data-category="${p.category}">
        ${rank ? `<span class="rank-badge">${R.toPersianDigits(rank)}</span>` : ''}
        <div class="product-card__media-wrap">
          <a href="product-detail.html?id=${p.id}" class="product-card__media" aria-label="مشاهده ${p.title}">
            <img src="${imgSrc}" alt="${p.title}" class="product-card__thumb" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'">
            <div class="product-card__fallback gem-frame gem-frame--${p.category}" style="display:none;width:100%;height:100%;">
              ${R.icon(p.category === 'mobile' ? 'phone' : p.category)}
            </div>
          </a>
          ${p.badge && !rank ? `<span class="badge badge--tag">${p.badge}</span>` : ''}
          ${discount ? `<span class="badge badge--danger badge--corner">٪${R.toPersianDigits(discount)}-</span>` : ''}
          <div class="product-card__actions">
            <button type="button" class="icon-btn quickview-btn" data-action="quickview" aria-label="مشاهده سریع ${p.title}">
              ${R.icon('eye')}
            </button>
            <button type="button" class="icon-btn wishlist-btn ${wished ? 'is-active' : ''}" data-action="wishlist" aria-pressed="${wished}" aria-label="افزودن ${p.title} به علاقه‌مندی‌ها">
              ${R.icon('heart')}
            </button>
          </div>
        </div>
        <div class="product-card__body">
          <span class="eyebrow">${R.getCategoryName(p.category)}</span>
          <h3 class="product-card__title">
            <a href="product-detail.html?id=${p.id}" class="link-reset">${p.title}</a>
          </h3>
          <p class="product-card__desc">${p.description}</p>
          <div class="product-rating">
            <span class="stars">${R.renderStars(p.rating)}</span>
            <span class="rating-count">(${R.toPersianDigits(p.reviews)})</span>
            ${p.sales ? `<span class="sales-count">${R.toPersianDigits(p.sales)} فروش</span>` : ''}
          </div>
          <div class="price-row">
            ${discount ? `<span class="price-old">${R.formatPrice(p.oldPrice)}</span>` : ''}
            <span class="price-current">${R.formatPrice(p.price)}</span>
          </div>
          <button type="button" class="btn btn--primary btn--block" data-action="add">
            ${R.icon('cart')} افزودن به سبد
          </button>
        </div>
      </article>
    `;
  };
  R.productCard = productCard;

  /* ---------- تفویض رویداد روی گرید محصولات ---------- */
  const bindGridEvents = (grid) => {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if (!card) return;
      const id = card.dataset.id;
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      if (actionEl.dataset.action === 'quickview') {
        R.UI.openQuickView(id);
      } else if (actionEl.dataset.action === 'add') {
        R.cart.add(id, 1);
        R.UI.toast('محصول با موفقیت به سبد خرید اضافه شد', 'success');
      } else if (actionEl.dataset.action === 'wishlist') {
        const added = R.cart.toggleWishlist(id);
        actionEl.classList.toggle('is-active', added);
        actionEl.setAttribute('aria-pressed', String(added));
        R.UI.toast(added ? 'محصول به علاقه‌مندی‌ها اضافه شد' : 'محصول از علاقه‌مندی‌ها حذف شد', 'info');
      }
    });
  };
  R.bindGridEvents = bindGridEvents;

  /* ---------- دسته‌بندی‌ها ---------- */
  const renderCategories = () => {
    const host = document.getElementById('categories-track');
    if (!host) return;
    host.innerHTML = R.categories.map((c) => `
      <li>
        <button type="button" class="category-card reveal" data-filter-category="${c.id}">
          <span class="category-card__icon gem-frame gem-frame--${c.id}">${R.icon(c.icon)}</span>
          <span class="category-card__name">${c.name}</span>
          <span class="category-card__count">${R.toPersianDigits(c.count)} کالا</span>
        </button>
      </li>
    `).join('');

    host.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter-category]');
      if (!btn) return;
      const catSelect = document.getElementById('filter-category');
      if (catSelect) {
        catSelect.value = btn.dataset.filterCategory;
        applyFilters();
        document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.location.href = `products.html?category=${btn.dataset.filterCategory}`;
      }
    });
  };

  /* ---------- محصولات ویژه + جستجو/فیلتر ---------- */
  let currentList = [...R.products];

  const renderFeatured = (list) => {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('products-empty');
    if (!grid) return;
    grid.innerHTML = list.map((p) => productCard(p)).join('');
    emptyState.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    R.UI.initScrollReveal();
  };

  const applyFilters = () => {
    const searchTerm = (document.getElementById('search-input')?.value || '').trim();
    const mobileSearchTerm = (document.getElementById('search-input-mobile')?.value || '').trim();
    const term = (searchTerm || mobileSearchTerm).toLowerCase();
    const category = document.getElementById('filter-category')?.value || 'all';
    const priceRange = document.getElementById('filter-price')?.value || 'all';
    const sort = document.getElementById('filter-sort')?.value || 'popularity';

    let list = R.products.filter((p) => {
      const matchesTerm = !term
        || p.title.toLowerCase().includes(term)
        || R.getCategoryName(p.category).toLowerCase().includes(term)
        || (p.description && p.description.toLowerCase().includes(term));
      const matchesCategory = category === 'all' || p.category === category;
      let matchesPrice = true;
      if (priceRange === 'under2') matchesPrice = p.price < 2000000;
      if (priceRange === '2to10') matchesPrice = p.price >= 2000000 && p.price <= 10000000;
      if (priceRange === '10to30') matchesPrice = p.price > 10000000 && p.price <= 30000000;
      if (priceRange === 'over30') matchesPrice = p.price > 30000000;
      return matchesTerm && matchesCategory && matchesPrice;
    });

    switch (sort) {
      case 'newest': list.sort((a, b) => Number(b.isNew) - Number(a.isNew)); break;
      case 'cheapest': list.sort((a, b) => a.price - b.price); break;
      case 'expensive': list.sort((a, b) => b.price - a.price); break;
      default: list.sort((a, b) => (b.sales || 0) - (a.sales || 0));
    }

    currentList = list;
    renderFeatured(list);
  };

  /* ---------- پرفروش‌ترین‌ها ---------- */
  const renderBestSellers = () => {
    const host = document.getElementById('bestsellers-grid');
    if (!host) return;
    const top = [...R.products].sort((a, b) => (b.sales || 0) - (a.sales || 0)).slice(0, 4);
    host.innerHTML = top.map((p, i) => productCard(p, { rank: i + 1 })).join('');
    R.UI.initScrollReveal();
  };

  /* ---------- جستجوی موبایل (باز/بسته شدن) ---------- */
  const initMobileSearch = () => {
    const trigger = document.getElementById('search-toggle-mobile');
    const bar = document.getElementById('mobile-search-bar');
    if (!trigger || !bar) return;
    trigger.addEventListener('click', () => {
      bar.classList.toggle('is-open');
      if (bar.classList.contains('is-open')) {
        bar.querySelector('input')?.focus();
      }
    });
  };

  /* ---------- اتصال دکمه‌های پیگیری سفارش ---------- */
  const initTrackingTriggers = () => {
    const quickForm = document.getElementById('quick-track-form');
    quickForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('quick-track-input').value.trim();
      if (!code) {
        R.UI.toast('لطفاً کد رهگیری را وارد کنید', 'error');
        return;
      }
      R.UI.openTracking(code);
    });

    const openTrackModal = (e) => {
      e?.preventDefault();
      const code = prompt('لطفاً کد رهگیری سفارش خود را وارد کنید (مثال: RSH-12345):');
      if (code) {
        R.UI.openTracking(code.trim());
      }
    };

    document.getElementById('nav-tracking-link')?.addEventListener('click', (e) => {
      document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('announce-track-btn')?.addEventListener('click', () => {
      document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.querySelectorAll('.open-tracking-trigger').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  /* ---------- خبرنامه ---------- */
  const initNewsletter = () => {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const value = input.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!isValid) {
        R.UI.toast('لطفاً یک ایمیل معتبر وارد کنید', 'error');
        input.focus();
        return;
      }
      const res = await R.api.subscribeNewsletter(value);
      R.UI.toast(res.message, 'success');
      form.reset();
    });
  };

  /* ---------- سال جاری در فوتر ---------- */
  const setYear = () => {
    const el = document.getElementById('current-year');
    if (el) el.textContent = R.toPersianDigits(new Date().getFullYear());
  };

  /* ---------- به‌روزرسانی اولیه داده‌ها از سرور در صورت دسترسی ---------- */
  const syncWithServer = async () => {
    try {
      const serverProducts = await R.api.request('/api/products');
      if (Array.isArray(serverProducts) && serverProducts.length > 0) {
        R.products = serverProducts;
        currentList = [...R.products];
        renderFeatured(currentList);
        renderBestSellers();
      }
    } catch (e) {
      console.log('Rosha: Using local data products.');
    }
  };

  /* ---------- راه‌اندازی کلی ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderFeatured(currentList);
    renderBestSellers();
    setYear();

    document.getElementById('products-grid') && bindGridEvents(document.getElementById('products-grid'));
    document.getElementById('bestsellers-grid') && bindGridEvents(document.getElementById('bestsellers-grid'));

    ['search-input', 'search-input-mobile', 'filter-category', 'filter-price', 'filter-sort']
      .forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', applyFilters);
      });

    document.getElementById('reset-filters')?.addEventListener('click', () => {
      document.getElementById('filter-category').value = 'all';
      document.getElementById('filter-price').value = 'all';
      document.getElementById('filter-sort').value = 'popularity';
      document.getElementById('search-input').value = '';
      document.getElementById('search-input-mobile').value = '';
      applyFilters();
    });

    initMobileSearch();
    initNewsletter();
    initTrackingTriggers();

    R.UI.initHeaderScroll();
    R.UI.initMobileNav();
    R.UI.initTheme();
    R.UI.initModal();
    R.UI.initCartDrawer();
    R.UI.initWishlistDrawer();
    R.UI.initCheckoutModal();
    R.UI.initGatewayModal();
    R.UI.initInvoiceModal();
    R.UI.initTrackingModal();
    R.UI.initAuthModal();
    R.UI.initLiveSearch();
    R.UI.initFAQ();
    R.UI.initContact();
    R.UI.initTestimonialSlider();
    R.UI.initCountdown();
    R.UI.initScrollReveal();

    // همگام‌سازی محصولات با دیتابیس بک‌اند
    syncWithServer();

    // گوش دادن به تغییرات زنده کاتالوگ و پنل ادمین
    window.addEventListener('rosha:products-synced', (e) => {
      if (Array.isArray(e.detail) && e.detail.length > 0) {
        R.products = e.detail;
        currentList = [...R.products];
        applyFilters();
        renderBestSellers();
      }
    });

    window.addEventListener('rosha:settings-loaded', (e) => {
      if (e.detail && e.detail.settings) {
        R.applySettingsDOM(e.detail.settings, e.detail.active_coupons);
      }
    });

    // به‌روزرسانی شمارنده سبد و حالت علاقه‌مندی‌ها هنگام بارگذاری اولیه
    document.dispatchEvent(new CustomEvent('rosha:cart-updated'));
    document.dispatchEvent(new CustomEvent('rosha:wishlist-updated'));
  });
})();
