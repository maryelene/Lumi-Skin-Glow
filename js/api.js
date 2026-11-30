// js/api.js — Lumi Skin Glow Complete Product Catalog & API Loader

const LUMI_PRODUCTS = [
  {
    id: "lumi-01",
    brand: "Focallure",
    name: "Velvet Matte Pro-Blur Lip Tint",
    category: "Makeup",
    price: 149,
    badge: "Best Seller",
    description: "Soft matte, non-clumpy lip tint with long-wear velvet blur finish.",
    image: "images/focallure-velvet-tint.jpg"
  },
  {
    id: "lumi-02",
    brand: "Brilliant Skin Essentials",
    name: "Brilliant Rejuv Set (Facial Set)",
    category: "Skincare",
    price: 300,
    badge: "Glow Kit",
    description: "Complete 4-in-1 rejuvenating set with Kojic Soap, Toner, Sunscreen SPF 30, and Night Cream.",
    image: "images/rejuv-set.jpg"
  },
  {
    id: "lumi-03",
    brand: "Luxe Organix",
    name: "Aloe Vera 99.85% Soothing Gel (100mL)",
    category: "Skincare",
    price: 129,
    badge: "Daily Essential",
    description: "Alcohol-free & paraben-free hydrating soothing gel made in Korea for all skin types.",
    image: "images/aloe-gel.jpg"
  },
  {
    id: "lumi-04",
    brand: "Luxe Organix",
    name: "Cica Rescue Complete Skincare Set",
    category: "Skincare",
    price: 899,
    badge: "Sensitive Safe",
    description: "Full Centella Asiatica regimen: Cleanser, Toner, Serum, Calming Cream, Moisturizer & Tinted SPF 30.",
    image: "images/cica-rescue-set.jpg"
  },
  {
    id: "lumi-05",
    brand: "Focallure",
    name: "Glossy Dewy Mirror Lip Tint",
    category: "Makeup",
    price: 159,
    badge: "Trending",
    description: "High-shine glassy lip stain that leaves lips plump, juicy, and moisturized.",
    image: "images/focallure-gloss-tint.jpg"
  },
  {
    id: "lumi-06",
    brand: "Focallure",
    name: "Juicy Hydrating Lip Tint (2g)",
    category: "Makeup",
    price: 149,
    badge: "Popular",
    description: "Lightweight water-gel lip tint with buildable rosy payoff for everyday wear.",
    image: "images/focallure-juicy-tint.jpg"
  },
  {
    id: "lumi-07",
    brand: "O.TWO.O",
    name: "Liquid Cover Full-Coverage Concealer",
    category: "Makeup",
    price: 179,
    badge: "High Coverage",
    description: "Creamy, crease-proof liquid concealer that brightens under-eyes and covers blemishes.",
    image: "images/otwoo-concealer.jpg"
  },
  {
    id: "lumi-08",
    brand: "bareMinerals",
    name: "BAREPRO 24 HR Wear Matte Liquid Foundation",
    category: "Makeup",
    price: 1850,
    badge: "SPF 20",
    description: "Skin-perfecting breathable matte liquid foundation with 24-hour wear and mineral sunscreen.",
    image: "images/bareminerals-foundation.jpg"
  },
  {
    id: "lumi-09",
    brand: "Sea Makeup",
    name: "Acne Care Micro Translucent Loose Setting Powder",
    category: "Makeup",
    price: 249,
    badge: "Oil Control",
    description: "Weightless blurring loose powder that sets makeup and controls shine all day.",
    image: "images/sea-makeup-powder.jpg"
  },
  {
    id: "lumi-10",
    brand: "Vice Cosmetics",
    name: "One & Done Creamy Multistick Blush (8.5g)",
    category: "Makeup",
    price: 245,
    badge: "Pinoy Fave",
    description: "Smooth, blendable, and long-lasting cream blush stick for a natural flushed pink glow.",
    image: "images/vice-blush-stick.jpg"
  }
];

window.LUMI_PRODUCTS = LUMI_PRODUCTS;
window.PRODUCTS = LUMI_PRODUCTS;

async function getStoreProducts() {
  try {
    const gasUrl = typeof CONFIG !== "undefined" ? (CONFIG.GAS_URL || CONFIG.APPS_SCRIPT_URL) : "";
    if (gasUrl && gasUrl.startsWith("http")) {
      const response = await fetch(`${gasUrl}?action=getProducts`);
      if (response.ok) {
        const data = await response.json();
        const remoteProducts = Array.isArray(data) ? data : data.products;
        if (Array.isArray(remoteProducts) && remoteProducts.length > 0) {
          window.PRODUCTS = remoteProducts;
          return remoteProducts;
        }
      }
    }
  } catch (err) {
    console.warn("Loaded local Lumi Skin Glow catalog:", err);
  }
  return LUMI_PRODUCTS;
}
