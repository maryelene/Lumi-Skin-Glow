/**
 * Lumi Skin Glow - Main Page Controller, UI Modals & Event Delegation
 */
function showToast(message) {
  const existing = document.querySelector('.toast-banner');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast-banner';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function injectGlobalModals() {
  const root = document.getElementById('globalModalsRoot');
  if (!root) return;

  root.innerHTML = `
    <!-- Shopping Cart Drawer -->
    <div class="drawer-backdrop" id="cartDrawerBackdrop">
      <aside class="cart-drawer" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h3>Your Glow Bag</h3>
          <button class="modal-close" style="position:static" data-close-drawer="cartDrawerBackdrop">&times;</button>
        </div>
        <div class="cart-items-list" id="cartItemsList"></div>
        <div class="drawer-footer" id="cartSummaryBox"></div>
      </aside>
    </div>

    <!-- Automated GCash Checkout Modal -->
    <div class="modal-backdrop" id="gcashModalBackdrop">
      <div class="modal-card">
        <button class="modal-close" data-close-modal="gcashModalBackdrop">&times;</button>
        <h2>Automated GCash QR Checkout</h2>
        <p style="font-size:0.88rem;color:#593547;">Scan via GCash or InstaPay, pay the exact amount, and submit your 13-digit Reference Number for automated verification.</p>

        <div class="gcash-banner">
          <div style="font-weight:700;font-size:1.1rem;">Amount Due: <span id="gcashPayableAmount">₱0.00</span></div>
          <div class="gcash-qr-frame">
            <img src="${STORE_CONFIG.gcash.qrImage}" alt="Lumi Skin Glow Official GCash QR Code" />
          </div>
          <div class="gcash-account-meta">
            <div>Account: <strong>${STORE_CONFIG.gcash.accountName}</strong></div>
            <div>Mobile: ${STORE_CONFIG.gcash.mobileMasked} &bull; ID: ${STORE_CONFIG.gcash.userIdMasked}</div>
          </div>
          <button type="button" class="copy-amount-btn" id="copyAmountBtn">Copy Exact Amount</button>
        </div>

        <form id="gcashCheckoutForm" class="stacked-form">
          <input type="text" id="chkName" placeholder="Full Name" required />
          <input type="email" id="chkEmail" placeholder="Email Address (for automated receipt)" required />
          <input type="tel" id="chkPhone" placeholder="Mobile Number (e.g., 09171234567)" required />
          <textarea id="chkAddress" rows="2" placeholder="Complete Delivery Address (Street, Barangay, City, Province)" required></textarea>
          <input type="text" id="chkGcashRef" maxlength="13" pattern="\\d{13}" placeholder="13-Digit GCash Reference Number" required />
          <label style="font-size:0.82rem;">
            Upload GCash Screenshot Receipt (Optional, saved to Google Drive)
            <input type="file" id="chkReceiptFile" accept="image/*" />
          </label>
          <button type="submit" class="btn btn-gcash btn-block" id="submitGcashOrderBtn">Confirm GCash Payment</button>
          <div id="gcashCheckoutFeedback" class="form-feedback"></div>
        </form>
      </div>
    </div>

    <!-- Order Tracker Modal -->
    <div class="modal-backdrop" id="trackerModalBackdrop">
      <div class="modal-card">
        <button class="modal-close" data-close-modal="trackerModalBackdrop">&times;</button>
        <h2>Track Your Order</h2>
        <p style="font-size:0.88rem;color:#593547;margin-bottom:1rem;">Enter your Order ID (e.g., LUMI-123456) or 13-digit GCash Reference Number.</p>
        <form id="orderTrackerForm" class="promo-row">
          <input type="text" id="trackerQueryInput" placeholder="LUMI-XXXXXX or 13-digit GCash Ref" required />
          <button type="submit" class="btn btn-primary">Track</button>
        </form>
        <div id="trackerResultBox" style="margin-top:1rem;"></div>
      </div>
    </div>

    <!-- Admin Order Management Modal -->
    <div class="modal-backdrop" id="adminModalBackdrop">
      <div class="modal-card modal-lg">
        <button class="modal-close" data-close-modal="adminModalBackdrop">&times;</button>
        <h2>Store Order &amp; Customer Service Manager</h2>
        <div id="adminPanelBody" style="margin-top:1rem;"></div>
      </div>
    </div>

    <!-- Floating LumiGlow AI Virtual Assistant -->
    <button class="ai-chat-launcher" id="aiChatLauncher">&#10024; LumiGlow AI</button>
    <div class="ai-chat-window" id="aiChatWindow" aria-label="LumiGlow AI Assistant">
      <div class="ai-chat-header">
        <strong>LumiGlow AI Beauty Advisor</strong>
        <button id="closeAiChatBtn" style="background:none;border:none;color:#fff;font-size:1.2rem;cursor:pointer;">&times;</button>
      </div>
      <div class="ai-chat-messages" id="aiChatMessages">
        <div class="chat-msg bot">Hi! I'm LumiGlow AI. Tell me your skin type (oily, dry, sensitive) or makeup vibe and I'll build your routine!</div>
      </div>
      <form class="ai-chat-form" id="aiChatForm">
        <input type="text" id="aiChatInput" placeholder="Ask about skincare, shades, GCash..." required />
        <button type="submit" class="btn btn-primary" style="padding:0.55rem 0.95rem;">Send</button>
      </form>
    </div>
  `;
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-img-wrap" data-view-product="${product.id}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-cat-label">${product.category} &bull; ${product.subCategory}</span>
        <h3 class="product-title" data-view-product="${product.id}">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-meta-row">
          <span class="product-price">₱${product.price}</span>
          <span class="product-rating">&#9733; ${product.rating} (${product.reviewsCount})</span>
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-primary" data-add-cart="${product.id}">Add to Bag</button>
          <button type="button" class="btn btn-outline" data-view-product="${product.id}">Details</button>
        </div>
      </div>
    </article>
  `;
}

function renderReviews(reviews) {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = reviews.slice(0, 6).map(r => `
    <article class="review-card">
      <div class="review-stars">${'&#9733;'.repeat(r.rating)}</div>
      <span class="review-product-tag">${r.productName}</span>
      <p>"${r.comment}"</p>
      <div class="review-author">&mdash; ${r.author} &bull; Verified Buyer (${r.date})</div>
    </article>
  `).join('');
}

function openProductDetail(productId) {
  const modal = document.getElementById('productDetailModal');
  const box = document.getElementById('productDetailContent');
  const product = (window.LUMI_PRODUCTS || DEFAULT_PRODUCTS).find(p => p.id === productId);
  if (!modal || !box || !product) return;

  const shadeOptions = (product.shades || ['Standard'])
    .map(s => `<option value="${s}">${s}</option>`)
    .join('');

  box.innerHTML = `
    <div class="about-grid" style="margin-top:0.5rem;">
      <img src="${product.image}" alt="${product.name}" style="border-radius:14px;" />
      <div>
        <span class="pill-badge">${product.subCategory}</span>
        <h2>${product.name}</h2>
        <div style="font-size:1.35rem;font-weight:800;color:#e91e63;margin:0.5rem 0;">₱${product.price}</div>
        <p style="color:#593547;margin-bottom:1rem;">${product.description}</p>
        <label style="display:grid;gap:0.35rem;font-weight:600;margin-bottom:1rem;">
          Select Shade / Size
          <select id="detailShadeSelect">${shadeOptions}</select>
        </label>
        <button type="button" class="btn btn-primary btn-block" id="detailAddBtn" data-id="${product.id}">
          Add to Bag &mdash; ₱${product.price}
        </button>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.getElementById('detailAddBtn')?.addEventListener('click', () => {
    const shade = document.getElementById('detailShadeSelect')?.value || '';
    CartManager.addItem(product, shade);
    modal.classList.remove('open');
  });
}

function setupCatalogPage(products) {
  const grid = document.getElementById('allProductsGrid');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get('category') || 'all';
  let searchQuery = '';
  let sortBy = 'featured';

  const pills = document.querySelectorAll('.filter-btn');
  pills.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === activeCat);
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      pills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFiltered();
    });
  });

  document.getElementById('productSearchInput')?.addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase();
    renderFiltered();
  });

  document.getElementById('productSortSelect')?.addEventListener('change', e => {
    sortBy = e.target.value;
    renderFiltered();
  });

  function renderFiltered() {
    let list = [...products];
    if (activeCat !== 'all') {
      list = list.filter(p => p.category === activeCat);
    }
    if (searchQuery) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(searchQuery) ||
        p.subCategory.toLowerCase().includes(searchQuery) ||
        p.description.toLowerCase().includes(searchQuery)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    grid.innerHTML = list.length
      ? list.map(renderProductCard).join('')
      : `<p>No matching products found. Try clearing your filter!</p>`;
  }

  renderFiltered();
}

async function openAdminDashboard() {
  const pin = prompt('Enter Store Admin PIN (Default: 2026):');
  if (pin !== STORE_CONFIG.adminPin) {
    showToast('Incorrect Admin PIN.');
    return;
  }

  const modal = document.getElementById('adminModalBackdrop');
  const body = document.getElementById('adminPanelBody');
  modal.classList.add('open');
  body.innerHTML = '<p>Loading orders &amp; support messages from Google Drive...</p>';

  const data = await StoreAPI.getAdminData();
  const ordersHtml = data.orders.length
    ? data.orders.map(o => `
        <div class="value-item" style="margin-bottom:0.8rem;">
          <strong>${o.orderId} &mdash; ${o.customerName} (₱${Number(o.total).toFixed(2)})</strong>
          <div style="font-size:0.84rem;">GCash Ref: <code>${o.gcashRef}</code> | Payment: <b>${o.paymentStatus}</b> | Shipping: <b>${o.orderStatus}</b></div>
          ${o.receiptUrl ? `<a href="${o.receiptUrl}" target="_blank" style="color:#007dfe;font-size:0.82rem;">View Google Drive Receipt</a>` : ''}
          <div style="margin-top:0.5rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button class="btn-icon" data-admin-approve="${o.orderId}">Mark Paid &amp; Preparing</button>
            <button class="btn-icon" data-admin-ship="${o.orderId}">Mark Shipped</button>
          </div>
        </div>
      `).join('')
    : '<p>No orders recorded yet.</p>';

  body.innerHTML = `<h3>Recent Orders (${data.orders.length})</h3>${ordersHtml}`;
}

document.addEventListener('DOMContentLoaded', async () => {
  injectGlobalModals();
  CartManager.init();
  CartManager.renderDrawer();
  LumiChatbot.init();

  const { products, reviews } = await StoreAPI.initStoreData();
  window.LUMI_PRODUCTS = products;

  const featuredGrid = document.getElementById('featuredProductsGrid');
  if (featuredGrid) {
    featuredGrid.innerHTML = products.slice(0, 6).map(renderProductCard).join('');
  }

  renderReviews(reviews);
  setupCatalogPage(products);

  // Mobile Nav Toggle
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('mainNav')?.classList.toggle('open');
  });

  // Global Event Delegation
  document.body.addEventListener('click', async e => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      const prod = products.find(p => p.id === addBtn.dataset.addCart);
      if (prod) CartManager.addItem(prod);
    }

    const viewBtn = e.target.closest('[data-view-product]');
    if (viewBtn) {
      openProductDetail(viewBtn.dataset.viewProduct);
    }

    const cartAction = e.target.closest('[data-cart-action]');
    if (cartAction) {
      const idx = Number(cartAction.dataset.index);
      CartManager.updateQty(idx, cartAction.dataset.cartAction === 'inc' ? 1 : -1);
    }

    if (e.target.id === 'openCartBtn') {
      document.getElementById('cartDrawerBackdrop')?.classList.add('open');
    }
    if (e.target.id === 'applyPromoBtn') {
      const code = document.getElementById('promoCodeInput')?.value;
      const res = CartManager.applyPromo(code);
      showToast(res.message);
    }
    if (e.target.id === 'proceedGcashBtn') {
      GCashPayment.openCheckout();
    }
    if (e.target.id === 'copyAmountBtn') {
      const { total } = CartManager.getTotals();
      navigator.clipboard?.writeText(total.toFixed(2));
      showToast(`Copied ₱${total.toFixed(2)} to clipboard!`);
    }
    if (e.target.id === 'openTrackerBtn' || e.target.id === 'footerTrackBtn') {
      document.getElementById('trackerModalBackdrop')?.classList.add('open');
    }
    if (e.target.id === 'openAdminBtn') {
      openAdminDashboard();
    }
    if (e.target.id === 'heroAskAiBtn') {
      document.getElementById('aiChatWindow')?.classList.add('open');
    }

    const closeModal = e.target.closest('[data-close-modal]');
    if (closeModal) {
      document.getElementById(closeModal.dataset.closeModal)?.classList.remove('open');
    }
    const closeDrawer = e.target.closest('[data-close-drawer]');
    if (closeDrawer) {
      document.getElementById(closeDrawer.dataset.closeDrawer)?.classList.remove('open');
    }

    if (e.target.dataset.adminApprove) {
      await StoreAPI.updateOrderStatus(e.target.dataset.adminApprove, 'Paid (Verified)', 'Confirmed & Preparing');
      showToast('Order marked Paid & Preparing!');
      openAdminDashboard();
    }
    if (e.target.dataset.adminShip) {
      await StoreAPI.updateOrderStatus(e.target.dataset.adminShip, 'Paid (Verified)', 'Out for Delivery');
      showToast('Order marked Out for Delivery!');
      openAdminDashboard();
    }
  });

  // GCash Checkout Form
  document.getElementById('gcashCheckoutForm')?.addEventListener('submit', e => {
    GCashPayment.handleOrderSubmit(e);
  });

  // Order Tracker Form
  document.getElementById('orderTrackerForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const q = document.getElementById('trackerQueryInput').value;
    const box = document.getElementById('trackerResultBox');
    box.innerHTML = 'Searching cloud database...';
    const res = await StoreAPI.trackOrder(q);
    if (!res.ok) {
      box.innerHTML = `<p style="color:#c2185b;font-weight:600;">${res.error}</p>`;
      return;
    }
    const o = res.order;
    box.innerHTML = `
      <div class="value-item">
        <strong>Order ${o.orderId} &mdash; ${o.orderStatus}</strong>
        <div>Customer: ${o.customerName}</div>
        <div>GCash Ref: <code>${o.gcashRef}</code></div>
        <div>Payment Status: <strong>${o.paymentStatus}</strong></div>
        <div>Total Paid: <strong>₱${Number(o.total).toFixed(2)}</strong></div>
      </div>
    `;
  });

  // Review Form Submission
  document.getElementById('reviewForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const reviewPayload = {
      author: document.getElementById('revAuthor').value.trim(),
      productName: document.getElementById('revProduct').value,
      rating: Number(document.getElementById('revRating').value),
      comment: document.getElementById('revComment').value.trim()
    };
    const res = await StoreAPI.addReview(reviewPayload);
    if (res.ok) {
      const updated = StoreAPI.getLocal(StoreAPI.LOCAL_KEYS.reviews, DEFAULT_REVIEWS);
      renderReviews(updated);
      e.target.reset();
      showToast('Thank you! Your verified review was saved to Google Drive.');
    }
  });

  // Contact Form Submission
  document.getElementById('contactForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const feedback = document.getElementById('contactFormStatus');
    feedback.textContent = 'Sending message...';
    const res = await StoreAPI.sendContactMessage({
      name: document.getElementById('contactName').value.trim(),
      email: document.getElementById('contactEmail').value.trim(),
      subject: document.getElementById('contactSubject').value,
      message: document.getElementById('contactMessage').value.trim()
    });
    if (res.ok) {
      feedback.textContent = `Message received! Support Ticket ID: ${res.ticket.ticketId}`;
      e.target.reset();
    }
  });

  // Newsletter Form
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Welcome to the Pink Glow Club! Use code GLOW10 at checkout.');
    e.target.reset();
  });
});
