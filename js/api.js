/**
 * Lumi Skin Glow - Backend API Client (Vercel Serverless -> Google Apps Script -> Google Drive JSON)
 * Includes automatic LocalStorage synchronization fallback so the store works offline or pre-deployment.
 */
const StoreAPI = {
  LOCAL_KEYS: {
    products: 'lumi_db_products',
    reviews: 'lumi_db_reviews',
    orders: 'lumi_db_orders',
    messages: 'lumi_db_messages'
  },

  getLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  setLocal(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage quota warning:', e);
    }
  },

  async initStoreData() {
    try {
      const res = await fetch(`${STORE_CONFIG.apiEndpoint}?action=init`);
      const data = await res.json();
      if (data.ok) {
        let products = data.products && data.products.length ? data.products : DEFAULT_PRODUCTS;
        if (!data.products || data.products.length === 0) {
          // Seed Google Drive products.json on first run
          fetch(STORE_CONFIG.apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'seed_products', products: DEFAULT_PRODUCTS })
          }).catch(() => {});
        }
        const reviews = data.reviews && data.reviews.length ? data.reviews : DEFAULT_REVIEWS;
        this.setLocal(this.LOCAL_KEYS.products, products);
        this.setLocal(this.LOCAL_KEYS.reviews, reviews);
        return { products, reviews, source: 'gdrive' };
      }
    } catch (err) {
      console.info('Using local cached database:', err.message);
    }

    const products = this.getLocal(this.LOCAL_KEYS.products, DEFAULT_PRODUCTS);
    const reviews = this.getLocal(this.LOCAL_KEYS.reviews, DEFAULT_REVIEWS);
    return { products, reviews, source: 'local' };
  },

  async createOrder(orderPayload) {
    // Save locally first for instant resilience
    const localOrders = this.getLocal(this.LOCAL_KEYS.orders, []);
    if (localOrders.some(o => o.gcashRef === orderPayload.gcashRef)) {
      return { ok: false, error: 'Duplicate GCash Reference Number detected.' };
    }

    try {
      const res = await fetch(STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create_order', order: orderPayload })
      });
      const data = await res.json();
      if (data.ok && data.order) {
        localOrders.unshift(data.order);
        this.setLocal(this.LOCAL_KEYS.orders, localOrders);
        return data;
      }
      if (data.error && !data.fallback) {
        return data;
      }
    } catch (err) {
      console.info('Saving order to local fallback:', err.message);
    }

    const offlineOrder = {
      ...orderPayload,
      receiptBase64: undefined,
      paymentStatus: 'Pending Auto-Verification',
      orderStatus: 'Order Placed',
      createdAt: new Date().toISOString()
    };
    localOrders.unshift(offlineOrder);
    this.setLocal(this.LOCAL_KEYS.orders, localOrders);
    return { ok: true, order: offlineOrder, offlineMode: true };
  },

  async trackOrder(query) {
    const clean = query.trim().toUpperCase();
    try {
      const res = await fetch(`${STORE_CONFIG.apiEndpoint}?action=track_order&query=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (data.ok) return data;
    } catch {}

    const localOrders = this.getLocal(this.LOCAL_KEYS.orders, []);
    const found = localOrders.find(
      o => o.orderId.toUpperCase() === clean || (o.gcashRef && o.gcashRef.toUpperCase() === clean)
    );
    return found
      ? { ok: true, order: found }
      : { ok: false, error: 'No order found matching that Order ID or 13-digit GCash Ref.' };
  },

  async addReview(reviewPayload) {
    const localReviews = this.getLocal(this.LOCAL_KEYS.reviews, DEFAULT_REVIEWS);
    try {
      const res = await fetch(STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add_review', review: reviewPayload })
      });
      const data = await res.json();
      if (data.ok && data.review) {
        localReviews.unshift(data.review);
        this.setLocal(this.LOCAL_KEYS.reviews, localReviews);
        return data;
      }
    } catch {}

    const newRev = {
      id: 'REV-' + Date.now(),
      ...reviewPayload,
      verified: true,
      date: new Date().toISOString().split('T')[0]
    };
    localReviews.unshift(newRev);
    this.setLocal(this.LOCAL_KEYS.reviews, localReviews);
    return { ok: true, review: newRev };
  },

  async sendContactMessage(msgPayload) {
    try {
      const res = await fetch(STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'contact_message', message: msgPayload })
      });
      const data = await res.json();
      if (data.ok) return data;
    } catch {}

    const localMsgs = this.getLocal(this.LOCAL_KEYS.messages, []);
    const ticket = {
      ticketId: 'TKT-' + Math.floor(100000 + Math.random() * 900000),
      ...msgPayload,
      status: 'Open',
      createdAt: new Date().toISOString()
    };
    localMsgs.unshift(ticket);
    this.setLocal(this.LOCAL_KEYS.messages, localMsgs);
    return { ok: true, ticket };
  },

  async getAdminData() {
    try {
      const res = await fetch(`${STORE_CONFIG.apiEndpoint}?action=admin_orders`);
      const data = await res.json();
      if (data.ok) return data;
    } catch {}

    return {
      ok: true,
      orders: this.getLocal(this.LOCAL_KEYS.orders, []),
      messages: this.getLocal(this.LOCAL_KEYS.messages, [])
    };
  },

  async updateOrderStatus(orderId, paymentStatus, orderStatus) {
    try {
      const res = await fetch(STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_order_status', orderId, paymentStatus, orderStatus })
      });
      const data = await res.json();
      if (data.ok) return data;
    } catch {}

    const localOrders = this.getLocal(this.LOCAL_KEYS.orders, []);
    const idx = localOrders.findIndex(o => o.orderId === orderId);
    if (idx !== -1) {
      localOrders[idx].paymentStatus = paymentStatus;
      localOrders[idx].orderStatus = orderStatus;
      this.setLocal(this.LOCAL_KEYS.orders, localOrders);
      return { ok: true, order: localOrders[idx] };
    }
    return { ok: false, error: 'Order not found' };
  }
};
