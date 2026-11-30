// js/main.js — Instant Product Render, Fly-to-Cart Animation, Buy Button & Cart Sync

const FALLBACK_LUMI_PRODUCTS = [
  {
    id: "lumi-01",
    brand: "Focallure",
    name: "Velvet Matte Pro-Blur Lip Tint",
    category: "Makeup",
    price: 149,
    badge: "Best Seller",
    description: "Soft matte, non-clumpy lip tint with long-wear velvet blur finish.",
    image: "images/focallure-velvet-tint.jpg",
    fallbacks: ["images/focallure-velvet-tint.JPG", "images/focallure-velvet-tint.png"]
  },
  {
    id: "lumi-02",
    brand: "Brilliant Skin Essentials",
    name: "Brilliant Rejuv Set (Facial Set)",
    category: "Skincare",
    price: 300,
    badge: "Glow Kit",
    description: "Complete 4-in-1 rejuvenating set with Kojic Soap, Toner, Sunscreen SPF 30, and Night Cream.",
    image: "images/rejuv-set.jpg",
    fallbacks: ["images/rejuv-set.JPG", "images/rejuv-set.png"]
  },
  {
    id: "lumi-03",
    brand: "Luxe Organix",
    name: "Aloe Vera 99.85% Soothing Gel (100mL)",
    category: "Skincare",
    price: 129,
    badge: "Daily Essential",
    description: "Alcohol-free & paraben-free hydrating soothing gel made in Korea for all skin types.",
    image: "images/aloe-gel.jpg",
    fallbacks: ["images/aloe-gel.JPG", "images/aloe-gel.png"]
  },
  {
    id: "lumi-04",
    brand: "Luxe Organix",
    name: "Cica Rescue Complete Skincare Set",
    category: "Skincare",
    price: 899,
    badge: "Sensitive Safe",
    description: "Full Centella Asiatica regimen: Cleanser, Toner, Serum, Calming Cream, Moisturizer & Tinted SPF 30.",
    image: "images/cica-rescue-set.jpg",
    fallbacks: ["images/cica-rescue-set.JPG", "images/cica-rescue-set.png"]
  },
  {
    id: "lumi-05",
    brand: "Focallure",
    name: "Glossy Dewy Mirror Lip Tint",
    category: "Makeup",
    price: 159,
    badge: "Trending",
    description: "High-shine glassy lip stain that leaves lips plump, juicy, and moisturized.",
    image: "images/focallure-gloss-tint.jpg",
    fallbacks: ["images/focallure-gloss-tint.JPG", "images/focallure-gloss-tint.png"]
  },
  {
    id: "lumi-06",
    brand: "Focallure",
    name: "Juicy Hydrating Lip Tint (2g)",
    category: "Makeup",
    price: 149,
    badge: "Popular",
    description: "Lightweight water-gel lip tint with buildable rosy payoff for everyday wear.",
    image: "images/focallure-juicy-tint.jpg",
    fallbacks: ["images/focallure-juicy-tint.JPG", "images/focallure-juicy-tint.png"]
  },
  {
    id: "lumi-07",
    brand: "O.TWO.O",
    name: "Liquid Cover Full-Coverage Concealer",
    category: "Makeup",
    price: 179,
    badge: "High Coverage",
    description: "Creamy, crease-proof liquid concealer that brightens under-eyes and covers blemishes.",
    image: "images/otwoo-concealer.jpg",
    fallbacks: ["images/otwoo-concealer.JPG", "images/otwoo-concealer.png"]
  },
  {
    id: "lumi-08",
    brand: "bareMinerals",
    name: "BAREPRO 24 HR Wear Matte Liquid Foundation",
    category: "Makeup",
    price: 1850,
    badge: "SPF 20",
    description: "Skin-perfecting breathable matte liquid foundation with 24-hour wear and mineral sunscreen.",
    image: "images/bareminerals-foundation.jpg",
    fallbacks: ["images/bareminerals-foundation.JPG", "images/bareminerals-foundation.png"]
  },
  {
    id: "lumi-09",
    brand: "Sea Makeup",
    name: "Acne Care Micro Translucent Loose Setting Powder",
    category: "Makeup",
    price: 249,
    badge: "Oil Control",
    description: "Weightless blurring loose powder that sets makeup and controls shine all day.",
    image: "images/sea-makeup-powder.jpg",
    fallbacks: ["images/sea-makeup-powder.JPG", "images/sea-makeup-powder.png"]
  },
  {
    id: "lumi-10",
    brand: "Vice Cosmetics",
    name: "One & Done Creamy Multistick Blush (8.5g)",
    category: "Makeup",
    price: 245,
    badge: "Pinoy Fave",
    description: "Smooth, blendable, and long-lasting cream blush stick for a natural flushed pink glow.",
    image: "images/vice-blush-stick.jpg",
    fallbacks: ["images/vice-blush-stick.JPG", "images/vice-blush-stick.png"]
  }
];

let storeProducts =
  Array.isArray(window.LUMI_PRODUCTS) && window.LUMI_PRODUCTS.length > 0
    ? [...window.LUMI_PRODUCTS]
    : [...FALLBACK_LUMI_PRODUCTS];

let currentCategory = "All";
let currentSearch = "";

async function initStore() {
  // 1. Render agad-agad nang walang hinihintay para hindi mawala ang products
  renderAllProductSections();
  syncBagBadge();

  // 2. I-check sa background kung may updated image paths mula sa api.js
  try {
    if (typeof getStoreProducts === "function") {
      const updated = await getStoreProducts();
      if (Array.isArray(updated) && updated.length > 0) {
        storeProducts = updated;
        renderAllProductSections();
      }
    }
  } catch (err) {
    console.warn("Background product sync skipped:", err);
  }
}

function getAccurateProductSvg(product) {
  const id = product ? product.id : "";
  let svg = "";

  if (id === "lumi-02") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#fff5f9"/>
      <ellipse cx="250" cy="405" rx="175" ry="18" fill="#fbcfe8" opacity="0.6"/>
      <rect x="175" y="135" width="190" height="245" rx="14" fill="#ffffff" stroke="#f472b6" stroke-width="3"/>
      <rect x="175" y="135" width="190" height="42" rx="12" fill="#db2777"/>
      <rect x="175" y="335" width="190" height="45" rx="12" fill="#db2777"/>
      <text x="270" y="215" text-anchor="middle" font-family="serif" font-size="22" font-weight="700" fill="#db2777">Brilliant Skin</text>
      <text x="270" y="242" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#4b5563">ESSENTIALS</text>
      <circle cx="270" cy="288" r="28" fill="#fce7f3"/>
      <text x="270" y="363" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="800" fill="#ffffff">BRILLIANT REJUV SET</text>
      <rect x="115" y="215" width="48" height="165" rx="12" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
      <rect x="123" y="185" width="32" height="32" rx="8" fill="#be185d"/>
      <rect x="117" y="265" width="44" height="55" fill="#fbcfe8"/>
      <polygon points="62,250 104,250 96,355 70,355" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
      <rect x="70" y="355" width="26" height="25" rx="4" fill="#db2777"/>
      <text x="83" y="305" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#be185d">SPF 30</text>
      <rect x="372" y="315" width="66" height="65" rx="14" fill="#ffffff" stroke="#f472b6" stroke-width="2.5"/>
      <rect x="372" y="315" width="66" height="18" rx="8" fill="#db2777"/>
      <text x="250" y="76" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="800" letter-spacing="2" fill="#be185d">BRILLIANT SKIN ESSENTIALS</text>
      <text x="250" y="102" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#6b7280">4-in-1 Facial Rejuvenating Set</text>
    </svg>`;
  } else if (id === "lumi-04") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#f0fdf9"/>
      <ellipse cx="250" cy="405" rx="185" ry="18" fill="#a7f3d0" opacity="0.65"/>
      <rect x="75" y="165" width="66" height="190" rx="14" fill="#ffffff" stroke="#6ee7b7" stroke-width="2.5"/>
      <rect x="85" y="355" width="46" height="25" rx="6" fill="#10b981"/>
      <text x="108" y="235" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#059669">CICA</text>
      <rect x="158" y="210" width="62" height="170" rx="16" fill="#34d399"/>
      <rect x="174" y="175" width="30" height="35" rx="6" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
      <text x="189" y="280" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#ffffff">CICA</text>
      <rect x="236" y="140" width="68" height="240" rx="16" fill="#10b981"/>
      <rect x="242" y="115" width="56" height="30" rx="8" fill="#059669"/>
      <text x="270" y="255" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#ffffff">CICA</text>
      <text x="270" y="274" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#ecfdf5">TONER</text>
      <rect x="322" y="195" width="52" height="110" rx="14" fill="#059669"/>
      <rect x="338" y="155" width="20" height="40" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="2"/>
      <rect x="320" y="320" width="105" height="60" rx="14" fill="#10b981"/>
      <text x="372" y="355" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#ffffff">CICA CREAM</text>
      <text x="250" y="68" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" letter-spacing="2" fill="#047857">LUXE ORGANIX</text>
      <text x="250" y="92" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#10b981">Cica Rescue Complete Regimen</text>
    </svg>`;
  } else if (id === "lumi-05") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#faf5ff"/>
      <ellipse cx="250" cy="410" rx="140" ry="18" fill="#e9d5ff" opacity="0.7"/>
      <g transform="rotate(-14 215 265)">
        <rect x="165" y="150" width="96" height="145" rx="22" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>
        <rect x="168" y="285" width="90" height="82" rx="24" fill="#f43f5e" opacity="0.88"/>
        <text x="213" y="335" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" letter-spacing="1.5" fill="#ffffff">FOCALLURE</text>
      </g>
      <g transform="rotate(14 335 245)">
        <rect x="331" y="155" width="8" height="145" rx="4" fill="#e5e7eb"/>
        <ellipse cx="335" cy="145" rx="11" ry="22" fill="#e11d48"/>
        <rect x="305" y="295" width="60" height="72" rx="14" fill="#d1d5db" stroke="#9ca3af" stroke-width="2"/>
      </g>
      <text x="250" y="68" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" letter-spacing="2.5" fill="#be185d">FOCALLURE</text>
      <text x="250" y="94" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#6b7280">Glossy Dewy Mirror Lip Tint</text>
    </svg>`;
  } else if (id === "lumi-06") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#fff1f5"/>
      <ellipse cx="250" cy="408" rx="170" ry="16" fill="#fecdd3" opacity="0.7"/>
      <rect x="105" y="145" width="54" height="235" rx="12" fill="#fda4af" stroke="#fb7185" stroke-width="2"/>
      <rect x="105" y="145" width="54" height="58" rx="10" fill="#ffe4e6" opacity="0.85"/>
      <rect x="175" y="145" width="54" height="235" rx="12" fill="#f43f5e" opacity="0.82" stroke="#e11d48" stroke-width="2"/>
      <rect x="175" y="145" width="54" height="58" rx="10" fill="#ffe4e6" opacity="0.85"/>
      <rect x="245" y="145" width="54" height="235" rx="12" fill="#fb7185" stroke="#f43f5e" stroke-width="2"/>
      <rect x="245" y="145" width="54" height="58" rx="10" fill="#ffe4e6" opacity="0.85"/>
      <rect x="338" y="210" width="8" height="115" rx="4" fill="#e5e7eb"/>
      <ellipse cx="342" cy="198" rx="10" ry="20" fill="#be123c"/>
      <rect x="315" y="322" width="54" height="58" rx="10" fill="#e11d48"/>
      <text x="250" y="68" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" letter-spacing="2.5" fill="#be123c">FOCALLURE</text>
      <text x="250" y="94" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#6b7280">Juicy Hydrating Lip Tint (2g)</text>
    </svg>`;
  } else if (id === "lumi-08") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#fdf8f4"/>
      <path d="M135,345 Q220,175 355,145 Q380,175 280,295 Q215,375 135,345 Z" fill="#e7c3a5" opacity="0.7"/>
      <rect x="208" y="105" width="84" height="82" rx="10" fill="#1f2937"/>
      <rect x="204" y="185" width="92" height="205" rx="16" fill="#dfb391" stroke="#c89a78" stroke-width="2"/>
      <rect x="204" y="355" width="92" height="35" rx="12" fill="#f3e8df" opacity="0.8"/>
      <text x="250" y="232" text-anchor="middle" font-family="serif" font-size="15" font-weight="700" fill="#1f2937">bareMinerals</text>
      <line x1="222" y1="242" x2="278" y2="242" stroke="#1f2937" stroke-width="1.2"/>
      <text x="250" y="262" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" letter-spacing="1" fill="#1f2937">BAREPRO</text>
      <text x="250" y="278" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#374151">24 HR WEAR</text>
      <text x="250" y="332" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#374151">MATTE LIQUID FOUNDATION</text>
      <text x="250" y="438" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#785a46">BROAD SPECTRUM SPF 20</text>
    </svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#fff0f6"/>
      <circle cx="250" cy="220" r="105" fill="#ffffff"/>
      <text x="250" y="220" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#d61f69">LUMI SKIN GLOW</text>
      <text x="250" y="250" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" fill="#4b4254">Authentic Beauty</text>
    </svg>`;
  }

  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function handleImgError(imgEl, productId) {
  const product = storeProducts.find((p) => p.id === productId);
  const step = Number(imgEl.dataset.retry || "0");
  const candidates = product && Array.isArray(product.fallbacks) ? product.fallbacks : [];

  if (step < candidates.length) {
    imgEl.dataset.retry = String(step + 1);
    imgEl.src = candidates[step];
  } else {
    imgEl.onerror = null;
    imgEl.src = getAccurateProductSvg(product);
  }
}

function buildProductCard(product) {
  return `
    <div class="lumi-card" style="background:#ffffff;border:1px solid #fce7f3;border-radius:20px;padding:16px;box-shadow:0 10px 25px rgba(214,31,105,0.07);display:flex;flex-direction:column;justify-content:space-between;transition:transform 0.2s ease;">
      <div>
        <div style="position:relative;border-radius:14px;overflow:hidden;background:#fff5f8;aspect-ratio:1/1;margin-bottom:14px;">
          ${product.badge ? `<span style="position:absolute;top:10px;left:10px;background:#d61f69;color:#ffffff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;z-index:2;">${product.badge}</span>` : ""}
          <img 
            src="${product.image}" 
            alt="${product.brand} ${product.name}"
            onerror="handleImgError(this, '${product.id}')"
            style="width:100%;height:100%;object-fit:cover;display:block;"
          />
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
          <span style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#d61f69;">
            ${product.brand || "Lumi Skin Glow"}
          </span>
          <span style="font-size:11px;color:#8b7e96;font-weight:600;">
            ${product.category}
          </span>
        </div>

        <h3 style="font-size:16px;font-weight:700;color:#1f1627;margin:2px 0 6px;line-height:1.35;">
          ${product.name}
        </h3>

        <p style="font-size:12.5px;color:#5c5266;line-height:1.45;margin:0 0 14px;">
          ${product.description || ""}
        </p>
      </div>

      <div style="padding-top:12px;border-top:1px solid #fdf2f8;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span style="font-size:18px;font-weight:800;color:#1f1627;">
            ₱${Number(product.price).toLocaleString()}
          </span>
          <span style="font-size:11px;color:#10b981;font-weight:700;">● In Stock</span>
        </div>

        <div style="display:flex;gap:8px;align-items:center;">
          <button 
            type="button"
            onclick="handleAddProduct('${product.id}', this)"
            style="flex:1;background:#fff0f6;color:#d61f69;border:1.5px solid #f9a8d4;padding:9px 10px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">
            + Add to Bag
          </button>
          <button 
            type="button"
            onclick="handleBuyNow('${product.id}')"
            style="flex:0.8;background:#d61f69;color:#ffffff;border:none;padding:9px 14px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 4px 12px rgba(214,31,105,0.25);">
            Buy
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderAllProductSections() {
  const listToRender =
    Array.isArray(storeProducts) && storeProducts.length > 0
      ? storeProducts
      : FALLBACK_LUMI_PRODUCTS;

  const productsGrid = document.getElementById("products-grid") || document.getElementById("product-list");
  if (productsGrid) {
    const filtered = listToRender.filter((item) => {
      const matchCat =
        currentCategory === "All" ||
        (item.category && item.category.toLowerCase() === currentCategory.toLowerCase());
      const q = currentSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        (item.name && item.name.toLowerCase().includes(q)) ||
        (item.brand && item.brand.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    productsGrid.innerHTML = filtered.length
      ? filtered.map(buildProductCard).join("")
      : `<p style="grid-column:1/-1;text-align:center;color:#5c5266;padding:40px 0;">Walang nahanap na product para sa "${currentSearch}".</p>`;
  }

  const featuredGrid = document.getElementById("featured-products");
  if (featuredGrid) {
    featuredGrid.innerHTML = listToRender.slice(0, 4).map(buildProductCard).join("");
  }
}

function filterCategory(category, btn) {
  currentCategory = category;
  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.style.background = "#ffffff";
    b.style.color = "#1f1627";
    b.style.borderColor = "#fbcfe8";
  });
  if (btn) {
    btn.style.background = "#d61f69";
    btn.style.color = "#ffffff";
    btn.style.borderColor = "#d61f69";
  }
  renderAllProductSections();
}

function handleSearch(text) {
  currentSearch = text || "";
  renderAllProductSections();
}

function saveItemToBag(item) {
  const beforeCart = JSON.parse(localStorage.getItem("lumi_cart") || "[]");
  const beforeCount = beforeCart.reduce((s, i) => s + (Number(i.qty) || 1), 0);

  if (typeof addToCart === "function") {
    try {
      addToCart(item);
    } catch (e) {
      console.warn("cart.js addToCart fallback:", e);
    }
  }

  const afterCart = JSON.parse(localStorage.getItem("lumi_cart") || "[]");
  const afterCount = afterCart.reduce((s, i) => s + (Number(i.qty) || 1), 0);

  if (afterCount === beforeCount) {
    const existing = afterCart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + 1;
    } else {
      afterCart.push({ ...item, qty: 1 });
    }
    localStorage.setItem("lumi_cart", JSON.stringify(afterCart));
  }
}

function animateFloatToCart(btnEl, onComplete) {
  const bagTarget = document.querySelector(".btn-bag") || document.getElementById("bag-count");
  const card = btnEl ? btnEl.closest(".lumi-card") : null;
  const sourceImg = card ? card.querySelector("img") : null;

  if (!sourceImg || !bagTarget) {
    if (typeof onComplete === "function") onComplete();
    return;
  }

  const startRect = sourceImg.getBoundingClientRect();
  const endRect = bagTarget.getBoundingClientRect();

  const flyer = sourceImg.cloneNode(true);
  flyer.style.position = "fixed";
  flyer.style.left = startRect.left + "px";
  flyer.style.top = startRect.top + "px";
  flyer.style.width = startRect.width + "px";
  flyer.style.height = startRect.height + "px";
  flyer.style.borderRadius = "16px";
  flyer.style.objectFit = "cover";
  flyer.style.zIndex = "9999";
  flyer.style.pointerEvents = "none";
  flyer.style.boxShadow = "0 16px 32px rgba(214, 31, 105, 0.35)";
  flyer.style.transition = "all 0.7s cubic-bezier(0.22, 1, 0.36, 1)";

  document.body.appendChild(flyer);
  flyer.getBoundingClientRect();

  requestAnimationFrame(() => {
    flyer.style.left = endRect.left + endRect.width / 2 - 18 + "px";
    flyer.style.top = endRect.top + endRect.height / 2 - 18 + "px";
    flyer.style.width = "36px";
    flyer.style.height = "36px";
    flyer.style.borderRadius = "50%";
    flyer.style.opacity = "0.25";
    flyer.style.transform = "scale(0.5) rotate(12deg)";
  });

  setTimeout(() => {
    flyer.remove();
    if (typeof onComplete === "function") onComplete();

    bagTarget.style.transition = "transform 0.22s ease";
    bagTarget.style.transform = "scale(1.18)";
    setTimeout(() => {
      bagTarget.style.transform = "scale(1)";
    }, 220);
  }, 710);
}

// + Add to Bag: Floating animation papunta sa cart, walang alert popup
function handleAddProduct(productId, btnEl) {
  const list = storeProducts.length ? storeProducts : FALLBACK_LUMI_PRODUCTS;
  const item = list.find((p) => p.id === productId);
  if (!item) return;

  animateFloatToCart(btnEl, () => {
    saveItemToBag(item);
    syncBagBadge();
  });
}

// Buy button: Idadagdag sa bag at bubuksan agad ang checkout modal
function handleBuyNow(productId) {
  const list = storeProducts.length ? storeProducts : FALLBACK_LUMI_PRODUCTS;
  const item = list.find((p) => p.id === productId);
  if (!item) return;

  saveItemToBag(item);
  syncBagBadge();

  if (typeof openCartDrawer === "function") {
    openCartDrawer();
  }
}

function syncBagBadge() {
  const cart = JSON.parse(localStorage.getItem("lumi_cart") || "[]");
  const total = cart.reduce((sum, i) => sum + (Number(i.qty) || 1), 0);
  const badge = document.getElementById("bag-count");
  if (badge) {
    badge.textContent = total;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStore);
} else {
  initStore();
}
