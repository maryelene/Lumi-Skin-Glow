// js/main.js — Renders Products, Smart Image Fallbacks, Branded Art & Cart

let storeProducts = [];
let currentCategory = "All";
let currentSearch = "";

async function initStore() {
  if (typeof getStoreProducts === "function") {
    storeProducts = await getStoreProducts();
  } else if (window.LUMI_PRODUCTS) {
    storeProducts = window.LUMI_PRODUCTS;
  }
  renderAllProductSections();
  syncBagBadge();
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createBrandedArtUri(product) {
  const brand = escapeXml((product.brand || "LUMI SKIN GLOW").toUpperCase());
  const rawName = product.name || "Beauty Essential";
  const line1 = escapeXml(rawName.length > 24 ? rawName.slice(0, 24) : rawName);
  const line2 = escapeXml(rawName.length > 24 ? rawName.slice(24, 48) : product.category || "Skincare & Makeup");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0f6"/>
          <stop offset="100%" stop-color="#ffd6e7"/>
        </linearGradient>
      </defs>
      <rect width="500" height="500" fill="url(#bg)"/>
      <circle cx="250" cy="195" r="95" fill="#ffffff" opacity="0.85"/>
      <rect x="225" y="130" width="50" height="26" rx="6" fill="#d61f69"/>
      <rect x="218" y="156" width="64" height="102" rx="14" fill="#f472b6"/>
      <rect x="228" y="176" width="44" height="56" rx="6" fill="#ffffff" opacity="0.9"/>
      <text x="250" y="330" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" letter-spacing="2" fill="#d61f69">${brand}</text>
      <text x="250" y="362" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#1f1627">${line1}</text>
      <text x="250" y="388" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="500" fill="#6b6175">${line2}</text>
      <text x="250" y="445" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#be185d">LUMI SKIN GLOW • AUTHENTIC</text>
    </svg>
  `.trim();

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
    imgEl.src = product
      ? createBrandedArtUri(product)
      : "https://placehold.co/500x500/fce7f3/d61f69?text=Lumi+Skin+Glow";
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

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid #fdf2f8;gap:8px;">
        <span style="font-size:18px;font-weight:800;color:#1f1627;">
          ₱${Number(product.price).toLocaleString()}
        </span>
        <button 
          type="button"
          onclick="handleAddProduct('${product.id}')"
          style="background:#d61f69;color:#ffffff;border:none;padding:9px 15px;border-radius:999px;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;">
          + Add to Bag
        </button>
      </div>
    </div>
  `;
}

function renderAllProductSections() {
  const productsGrid = document.getElementById("products-grid") || document.getElementById("product-list");
  if (productsGrid) {
    const filtered = storeProducts.filter((item) => {
      const matchCat = currentCategory === "All" || item.category.toLowerCase() === currentCategory.toLowerCase();
      const q = currentSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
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
    featuredGrid.innerHTML = storeProducts.slice(0, 4).map(buildProductCard).join("");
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

function handleAddProduct(productId) {
  const item = storeProducts.find((p) => p.id === productId);
  if (!item) return;

  if (typeof addToCart === "function") {
    addToCart(item);
    syncBagBadge();
    return;
  }

  const cart = JSON.parse(localStorage.getItem("lumi_cart") || "[]");
  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  localStorage.setItem("lumi_cart", JSON.stringify(cart));
  syncBagBadge();
  alert(`Added ${item.brand} - ${item.name} (₱${Number(item.price).toLocaleString()}) to your bag!`);
}

function syncBagBadge() {
  const cart = JSON.parse(localStorage.getItem("lumi_cart") || "[]");
  const total = cart.reduce((sum, i) => sum + (i.qty || 1), 0);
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
