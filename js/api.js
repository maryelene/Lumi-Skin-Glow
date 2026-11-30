// js/api.js

const LUMI_PRODUCTS = [
  {
    id: "lumi-01",
    brand: "Focallure",
    name: "Velvet Blur Lip Tint",
    category: "Makeup",
    price: 149,
    badge: "Best Seller",
    description: "Soft matte, non-clumpy finish with all-day natural pink glow.",
    image: "images/focallure-velvet-tint.jpg"
  },
  {
    id: "lumi-02",
    brand: "Luxe Organix",
    name: "Aloe Vera Soothing Gel",
    category: "Skincare",
    price: 199,
    badge: "Hydrating",
    description: "99.85% pure aloe vera soothing moisturizer curated for Filipina skin.",
    image: "images/aloe-gel.jpg"
  },
  {
    id: "lumi-03",
    brand: "Brilliant Skin",
    name: "Rejuvenating Facial Set",
    category: "Skincare",
    price: 300,
    badge: "Glow Kit",
    description: "Complete 4-in-1 facial set for brighter, glass-skin radiance.",
    image: "images/rejuv-set.jpg"
  },
  {
    id: "lumi-04",
    brand: "Luxe Organix",
    name: "Cica Rescue Regimen Set",
    category: "Skincare",
    price: 449,
    badge: "Sensitive Safe",
    description: "Calming Centella Asiatica skincare set to soothe and repair skin barrier.",
    image: "images/cica-rescue-set.jpg"
  },
  {
    id: "lumi-05",
    brand: "Focallure",
    name: "Mirror Dewy Lip Tint",
    category: "Makeup",
    price: 159,
    badge: "Trending",
    description: "High-shine glassy lip stain that keeps lips plump and moisturized.",
    image: "images/focallure-gloss-tint.jpg"
  },
  {
    id: "lumi-06",
    brand: "Focallure",
    name: "Juicy Hydrating Lip Tint",
    category: "Makeup",
    price: 149,
    badge: "Popular",
    description: "Lightweight fruity water-gel tint with buildable rosy payoff.",
    image: "images/focallure-juicy-tint.jpg"
  },
  {
    id: "lumi-07",
    brand: "O.TWO.O",
    name: "Liquid Cover Concealer",
    category: "Makeup",
    price: 179,
    badge: "High Coverage",
    description: "Creamy, crease-proof liquid concealer that brightens dark circles.",
    image: "images/otwoo-concealer.jpg"
  },
  {
    id: "lumi-08",
    brand: "bareMinerals",
    name: "BarePro 24HR Matte Foundation",
    category: "Makeup",
    price: 399,
    badge: "Long-Wear",
    description: "Breathable oil-control liquid foundation suited for humid weather.",
    image: "images/bareminerals-foundation.jpg"
  },
  {
    id: "lumi-09",
    brand: "Sea Makeup",
    name: "Loose Setting Powder",
    category: "Makeup",
    price: 229,
    badge: "Oil Control",
    description: "Micro-fine blurring setting powder for a smooth, poreless finish.",
    image: "images/sea-makeup-powder.jpg"
  },
  {
    id: "lumi-10",
    brand: "Vice Cosmetics",
    name: "Creamy Blush Stick",
    category: "Makeup",
    price: 245,
    badge: "Pinoy Fave",
    description: "Easy-to-blend cream blush stick for a fresh flushed pink cheek.",
    image: "images/vice-blush-stick.jpg"
  }
];

// Global reference para magamit din ng cart.js at chatbot.js
window.LUMI_PRODUCTS = LUMI_PRODUCTS;
window.PRODUCTS = LUMI_PRODUCTS;

async function getStoreProducts() {
  try {
    const gasUrl = (typeof CONFIG !== "undefined") ? (CONFIG.GAS_URL || CONFIG.APPS_SCRIPT_URL) : "";
    if (gasUrl && gasUrl.startsWith("http")) {
      const res = await fetch(`${gasUrl}?action=getProducts`);
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.products;
        if (Array.isArray(list) && list.length > 0) {
          window.PRODUCTS = list;
          return list;
        }
      }
    }
  } catch (err) {
    console.warn("Using built-in Lumi Skin Glow catalog:", err);
  }
  return LUMI_PRODUCTS;
}
