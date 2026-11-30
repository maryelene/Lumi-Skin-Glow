/**
 * Lumi Skin Glow - Automated GCash QR Payment & Order Verification Module
 */
const GCashPayment = {
  openCheckout() {
    if (CartManager.items.length === 0) {
      showToast('Add products to your bag first!');
      return;
    }
    const { total } = CartManager.getTotals();
    const amountEl = document.getElementById('gcashPayableAmount');
    if (amountEl) amountEl.textContent = `₱${total.toFixed(2)}`;

    document.getElementById('cartDrawerBackdrop')?.classList.remove('open');
    document.getElementById('gcashModalBackdrop')?.classList.add('open');
  },

  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve('');
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = err => reject(err);
      reader.readAsDataURL(file);
    });
  },

  async handleOrderSubmit(e) {
    e.preventDefault();
    const statusEl = document.getElementById('gcashCheckoutFeedback');
    const submitBtn = document.getElementById('submitGcashOrderBtn');

    const customerName = document.getElementById('chkName').value.trim();
    const customerEmail = document.getElementById('chkEmail').value.trim();
    const customerPhone = document.getElementById('chkPhone').value.trim();
    const shippingAddress = document.getElementById('chkAddress').value.trim();
    const gcashRef = document.getElementById('chkGcashRef').value.trim();
    const receiptFile = document.getElementById('chkReceiptFile').files[0];

    if (!/^\d{13}$/.test(gcashRef)) {
      statusEl.textContent = 'Please enter the exact 13-digit GCash Reference Number from your receipt.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Verifying & Saving to Cloud...';
    statusEl.textContent = 'Uploading order & receipt to Google Drive database...';

    try {
      const receiptBase64 = await this.fileToBase64(receiptFile);
      const { subtotal, shippingFee, total } = CartManager.getTotals();
      const orderId = 'LUMI-' + Math.floor(100000 + Math.random() * 900000);

      const res = await StoreAPI.createOrder({
        orderId,
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        items: CartManager.items,
        subtotal,
        shippingFee,
        total,
        gcashRef,
        receiptBase64
      });

      if (!res.ok) {
        statusEl.textContent = res.error || 'Unable to submit order.';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirm GCash Payment';
        return;
      }

      CartManager.clear();
      document.getElementById('gcashCheckoutForm').reset();
      statusEl.innerHTML = `
        <strong>Order Confirmed! ID: ${orderId}</strong><br/>
        GCash Ref: <code>${gcashRef}</code> &bull; Status: <em>${res.order.paymentStatus}</em><br/>
        Save your Order ID to track delivery anytime!
      `;
      showToast(`Order ${orderId} placed! Automated GCash verification active.`);
    } catch (err) {
      statusEl.textContent = 'Error: ' + err.message;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm GCash Payment';
    }
  }
};
