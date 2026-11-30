/**
 * Lumi Skin Glow - Shopping Cart Manager
 */
const CartManager = {
  STORAGE_KEY: 'lumi_shopping_cart',
  items: [],
  discountRate: 0,
  appliedCode: '',

  init() {
    try {
      this.items = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
    } catch {
      this.items = [];
    }
    this.updateBadge();
  },

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items));
    this.updateBadge();
    this.renderDrawer();
  },

  addItem(product, shade = '') {
    const selectedShade = shade || (product.shades && product.shades[0]) || 'Standard';
    const existing = this.items.find(i => i.id === product.id && i.shade === selectedShade);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        shade: selectedShade,
        qty: 1
      });
    }
    this.save();
    showToast(`Added ${product.name} to your bag!`);
  },

  updateQty(index, delta) {
    if (!this.items[index]) return;
    this.items[index].qty += delta;
    if (this.items[index].qty <= 0) {
      this.items.splice(index, 1);
    }
    this.save();
  },

  clear() {
    this.items = [];
    this.discountRate = 0;
    this.appliedCode = '';
    this.save();
  },

  applyPromo(code) {
    const clean = (code || '').trim().toUpperCase();
    if (STORE_CONFIG.promoCodes[clean]) {
      this.discountRate = STORE_CONFIG.promoCodes[clean];
      this.appliedCode = clean;
      this.renderDrawer();
      return { ok: true, message: `Promo ${clean} applied (${this.discountRate * 100}% OFF)!` };
    }
    return { ok: false, message: 'Invalid promo code. Try GLOW10.' };
  },

  getTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = Math.round(subtotal * this.discountRate);
    const afterDiscount = Math.max(0, subtotal - discount);
    const shippingFee = afterDiscount === 0 || afterDiscount >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardShippingFee;
    const total = afterDiscount + shippingFee;
    return { subtotal, discount, shippingFee, total };
  },

  updateBadge() {
    const count = this.items.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = count;
  },

  renderDrawer() {
    const listEl = document.getElementById('cartItemsList');
    const summaryEl = document.getElementById('cartSummaryBox');
    if (!listEl || !summaryEl) return;

    if (this.items.length === 0) {
      listEl.innerHTML = `<p class="empty-cart-msg">Your pink beauty bag is currently empty. Explore our skincare &amp; makeup collection!</p>`;
      summaryEl.innerHTML = '';
      return;
    }

    listEl.innerHTML = this.items.map((item, idx) => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <div style="font-size:0.78rem;color:#593547;">Variant: ${item.shade} &bull; ₱${item.price}</div>
          <div class="qty-controls">
            <button class="qty-btn" data-cart-action="dec" data-index="${idx}">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-cart-action="inc" data-index="${idx}">+</button>
          </div>
        </div>
        <strong>₱${item.price * item.qty}</strong>
      </div>
    `).join('');

    const { subtotal, discount, shippingFee, total } = this.getTotals();
    summaryEl.innerHTML = `
      <div class="promo-row">
        <input type="text" id="promoCodeInput" placeholder="Promo code (GLOW10)" value="${this.appliedCode}" />
        <button type="button" class="btn btn-outline" id="applyPromoBtn">Apply</button>
      </div>
      <div class="summary-line"><span>Subtotal</span><span>₱${subtotal.toFixed(2)}</span></div>
      ${discount > 0 ? `<div class="summary-line"><span>Discount (${this.appliedCode})</span><span>-₱${discount.toFixed(2)}</span></div>` : ''}
      <div class="summary-line"><span>Shipping ${shippingFee === 0 ? '(FREE)' : ''}</span><span>₱${shippingFee.toFixed(2)}</span></div>
      <div class="summary-line summary-total"><span>Total Payable</span><span>₱${total.toFixed(2)}</span></div>
      <button type="button" class="btn btn-gcash btn-block" id="proceedGcashBtn">Pay with GCash QR (Auto-Verify)</button>
    `;
  }
};
