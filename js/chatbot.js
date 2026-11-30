/**
 * Lumi Skin Glow - LumiGlow AI Virtual Beauty & Skincare Assistant
 */
const LumiChatbot = {
  init() {
    const launcher = document.getElementById('aiChatLauncher');
    const win = document.getElementById('aiChatWindow');
    const closeBtn = document.getElementById('closeAiChatBtn');
    const form = document.getElementById('aiChatForm');

    launcher?.addEventListener('click', () => win.classList.toggle('open'));
    closeBtn?.addEventListener('click', () => win.classList.remove('open'));
    form?.addEventListener('submit', e => this.handleSend(e));
  },

  appendMessage(text, sender = 'bot') {
    const box = document.getElementById('aiChatMessages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  },

  generateSmartLocalReply(userText, products) {
    const q = userText.toLowerCase();
    if (q.includes('oily') || q.includes('acne') || q.includes('powder')) {
      return 'For oily or acne-prone skin, I recommend our Cloud Amino Acid Cleanser (₱189), 10% Niacinamide Glow Serum (₱279), Luxe Organix Aloe Vera Soothing Gel (₱129), and Sea Makeup Acne Care Loose Setting Powder (₱249) to lock in a shine-free finish!';
    }
    if (q.includes('dry') || q.includes('hydrat') || q.includes('moisturizer') || q.includes('aloe')) {
      return 'For deep hydration, layer our Rosewater PHA Hydrating Toner (₱199) followed by Luxe Organix 99.85% Aloe Vera Soothing Gel (₱129)—it is alcohol-free and super soothing!';
    }
    if (q.includes('lip') || q.includes('blush') || q.includes('makeup') || q.includes('shade')) {
      return 'Our bestselling everyday pink look pairs the Vice Cosmetics Creamy Blush Stick in Peony (₱225) with the Focallure Velvet Matte Pro-Blur Lip Tint in PK02 (₱149)!';
    }
    if (q.includes('gcash') || q.includes('pay') || q.includes('payment')) {
      return 'We accept automated GCash QR / InstaPay payments! Simply open your Bag, click "Pay with GCash QR", scan the QR code, and enter your 13-digit GCash Reference Number for instant verification.';
    }
    if (q.includes('routine') || q.includes('order') || q.includes('step')) {
      return 'Your ideal 4-step glow routine: 1) Amino Cloud Cleanser -> 2) Rosewater PHA Toner -> 3) Niacinamide Glow Serum -> 4) Luxe Organix Aloe Soothing Gel, topped with Lumi Silk SPF 30 Foundation!';
    }
    return `Hi gorgeous! We have ${products.length} skincare & makeup essentials ready. Ask me about oily/dry skin routines, lip & blush shades, or GCash checkout!`;
  },

  async handleSend(e) {
    e.preventDefault();
    const input = document.getElementById('aiChatInput');
    const text = input.value.trim();
    if (!text) return;

    this.appendMessage(text, 'user');
    input.value = '';

    const products = window.LUMI_PRODUCTS || DEFAULT_PRODUCTS;
    const catalogSummary = products.map(p => `${p.name} (₱${p.price}, ${p.subCategory})`).join('; ');

    try {
      const res = await fetch(STORE_CONFIG.chatEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, catalogSummary })
      });
      const data = await res.json();
      if (data.ok && data.reply) {
        this.appendMessage(data.reply, 'bot');
        return;
      }
    } catch {}

    this.appendMessage(this.generateSmartLocalReply(text, products), 'bot');
  }
};
