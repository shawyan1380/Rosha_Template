/**
 * cart.js
 * مدیریت سبد خرید، علاقه‌مندی‌ها، کدهای تخفیف، روش‌های ارسال و ذخیره‌سازی در localStorage
 */
const RoshaStore = window.Rosha;

RoshaStore.Cart = class Cart {
  constructor() {
    this.storageKey = 'rosha_cart_v1';
    this.wishKey = 'rosha_wishlist_v1';
    this.couponKey = 'rosha_coupon_v1';
    this.shippingKey = 'rosha_shipping_v1';

    this.items = this._load(this.storageKey, []);
    this.wishlist = this._load(this.wishKey, []);
    this.coupon = this._load(this.couponKey, null);
    this.shippingMethod = this._load(this.shippingKey, 'express');
  }

  _load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      console.warn('Rosha: خطا در خواندن حافظه محلی', err);
      return fallback;
    }
  }

  _save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
      localStorage.setItem(this.wishKey, JSON.stringify(this.wishlist));
      localStorage.setItem(this.couponKey, JSON.stringify(this.coupon));
      localStorage.setItem(this.shippingKey, JSON.stringify(this.shippingMethod));
    } catch (err) {
      console.warn('Rosha: خطا در ذخیره‌سازی حافظه محلی', err);
    }
    this._emit();
  }

  _emit() {
    document.dispatchEvent(new CustomEvent('rosha:cart-updated', {
      detail: {
        items: this.items,
        count: this.getCount(),
        subtotal: this.getTotal(),
        discount: this.getDiscount(),
        shipping: this.getShippingFee(),
        grandTotal: this.getGrandTotal(),
        coupon: this.coupon,
        shippingMethod: this.shippingMethod,
      },
    }));
    document.dispatchEvent(new CustomEvent('rosha:wishlist-updated', {
      detail: {
        wishlist: this.wishlist,
        count: this.wishlist.length,
      },
    }));
  }

  add(productId, qty = 1) {
    const existing = this.items.find((it) => it.id === productId);
    if (existing) existing.qty += qty;
    else this.items.push({ id: productId, qty: Math.max(1, qty) });
    this._save();
  }

  remove(productId) {
    this.items = this.items.filter((it) => it.id !== productId);
    this._save();
  }

  setQty(productId, qty) {
    const item = this.items.find((it) => it.id === productId);
    if (!item) return;
    if (qty <= 0) {
      this.remove(productId);
      return;
    }
    item.qty = qty;
    this._save();
  }

  clear() {
    this.items = [];
    this.coupon = null;
    this._save();
  }

  getCount() {
    return this.items.reduce((sum, it) => sum + it.qty, 0);
  }

  getTotal() {
    return this.items.reduce((sum, it) => {
      const product = RoshaStore.getProductById(it.id);
      return product ? sum + (product.price * it.qty) : sum;
    }, 0);
  }

  setCoupon(couponData) {
    this.coupon = couponData;
    this._save();
  }

  removeCoupon() {
    this.coupon = null;
    this._save();
  }

  getDiscount() {
    if (!this.coupon) return 0;
    const subtotal = this.getTotal();
    if (this.coupon.discount) {
      return Math.min(this.coupon.discount, subtotal);
    }
    if (this.coupon.percent) {
      const raw = Math.floor(subtotal * (this.coupon.percent / 100));
      return Math.min(raw, this.coupon.max || raw);
    }
    return 0;
  }

  setShippingMethod(method) {
    this.shippingMethod = method;
    this._save();
  }

  getShippingFee() {
    const subtotal = this.getTotal();
    if (subtotal === 0) return 0;
    const minFree = RoshaStore.freeShippingMin || 2000000;
    let fee = subtotal >= minFree ? 0 : 65000;
    if (this.shippingMethod === 'tipax') fee += 25000;
    if (this.shippingMethod === 'vip') fee += 45000;
    return fee;
  }

  getGrandTotal() {
    const subtotal = this.getTotal();
    if (subtotal === 0) return 0;
    const discount = this.getDiscount();
    const shipping = this.getShippingFee();
    return Math.max(0, subtotal - discount + shipping);
  }

  toggleWishlist(productId) {
    const idx = this.wishlist.indexOf(productId);
    const added = idx === -1;
    if (added) this.wishlist.push(productId);
    else this.wishlist.splice(idx, 1);
    this._save();
    return added;
  }

  isWished(productId) {
    return this.wishlist.includes(productId);
  }

  moveToCart(productId) {
    this.add(productId, 1);
    this.toggleWishlist(productId);
  }

  getItems() {
    return this.items.map(it => ({ id: it.id, qty: it.qty, quantity: it.qty }));
  }

  getSubtotal() {
    return this.getTotal();
  }

  getCoupon() {
    return this.coupon;
  }

  getWishlist() {
    return [...this.wishlist];
  }

  updateQuantity(productId, qty) {
    this.setQty(productId, qty);
  }

  applyCoupon(code) {
    const clean = (code || '').trim().toUpperCase();
    const found = RoshaStore.coupons ? RoshaStore.coupons.find(c => c.code.toUpperCase() === clean) : null;
    if (found) {
      this.setCoupon(found);
      return { valid: true, percent: found.percent, discount: found.discount };
    }
    // کوپن‌های شناخته‌شده عمومی
    if (clean === 'ROSHA40') {
      const c = { code: 'ROSHA40', percent: 40 };
      this.setCoupon(c);
      return { valid: true, percent: 40 };
    }
    if (clean === 'DIGITAL') {
      const c = { code: 'DIGITAL', percent: 15 };
      this.setCoupon(c);
      return { valid: true, percent: 15 };
    }
    if (clean === 'FIRST') {
      const c = { code: 'FIRST', percent: 10 };
      this.setCoupon(c);
      return { valid: true, percent: 10 };
    }
    return { valid: false };
  }
};

RoshaStore.cart = new RoshaStore.Cart();
