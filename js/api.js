// js/api.js — Lumi Skin Glow Complete Product Catalog (No QR Fallback)

const LUMI_PRODUCTS = [
  {
    id: "lumi-01",
    brand: "Focallure",
    name: "Velvet Matte Pro-Blur Lip Tint",
    category: "Makeup",
    price: 149,
    badge: "Best Seller",
    description: "Soft matte, non-clumpy lip tint with long-wear velvet blur finish.",
    image: "images/focallure-velvet-tint.jpg",
    keywords: ["velvet", "blur", "pro-blur", "pk02", "nu01", "focallure-velvet"],
    fallbacks: [
      "images/focallure-velvet-tint.JPG",
      "images/focallure-velvet-tint.png",
      "images/focallure-velvet-tint.jpeg",
      "images/focallure-velvet-tint.webp",
      "images/focallure-velvet-lip-tint.jpg",
      "images/velvet-lip-tint.jpg",
      "images/velvet-tint.jpg"
    ]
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
    keywords: ["rejuv", "brilliant", "kojic", "rejuvenating", "facial-set"],
    fallbacks: [
      "images/rejuv-set.JPG",
      "images/rejuv-set.png",
      "images/rejuv-set.jpeg",
      "images/rejuv-set.webp",
      "images/brilliant-rejuv-set.jpg",
      "images/brilliant-skin-rejuv-set.jpg",
      "images/brilliant-rejuv.jpg"
    ]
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
    keywords: ["aloe", "soothing"],
    fallbacks: [
      "images/aloe-gel.JPG",
      "images/aloe-gel.png",
      "images/aloe-vera-gel.jpg"
    ]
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
    keywords: ["cica", "rescue", "centella", "regimen", "calming"],
    fallbacks: [
      "images/cica-rescue-set.JPG",
      "images/cica-rescue-set.png",
      "images/cica-rescue-set.jpeg",
      "images/cica-rescue-set.webp",
      "images/cica-rescue.jpg",
      "images/luxe-organix-cica-rescue.jpg",
      "images/cica-set.jpg"
    ]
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
    keywords: ["gloss", "mirror", "dewy", "glossy"],
    fallbacks: [
      "images/focallure-gloss-tint.JPG",
      "images/focallure-gloss-tint.png",
      "images/focallure-gloss-tint.jpeg",
      "images/focallure-gloss-tint.webp",
      "images/focallure-mirror-tint.jpg",
      "images/focallure-dewy-tint.jpg",
      "images/glossy-lip-tint.jpg"
    ]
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
    keywords: ["juicy", "hydrating", "water"],
    fallbacks: [
      "images/focallure-juicy-tint.JPG",
      "images/focallure-juicy-tint.png",
      "images/focallure-juicy-tint.jpeg",
      "images/focallure-juicy-tint.webp",
      "images/focallure-juicy-lip-tint.jpg",
      "images/juicy-lip-tint.jpg"
    ]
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
    keywords: ["otwoo", "o.two.o", "concealer"],
    fallbacks: [
      "images/otwoo-concealer.JPG",
      "images/otwoo-concealer.png"
    ]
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
    keywords: ["bareminerals", "barepro", "mineral", "foundation", "24hr"],
    fallbacks: [
      "images/bareminerals-foundation.JPG",
      "images/bareminerals-foundation.png",
      "images/bareminerals-foundation.jpeg",
      "images/bareminerals-foundation.webp",
      "images/barepro-foundation.jpg",
      "images/bare-minerals-foundation.jpg",
      "images/foundation.jpg"
    ]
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
    keywords: ["sea", "powder", "setting"],
    fallbacks: [
      "images/sea-makeup-powder.JPG",
      "images/sea-makeup-powder.png"
    ]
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
    keywords: ["vice", "blush", "multistick"],
    fallbacks: [
      "images/vice-blush-stick.JPG",
      "images/vice-blush-stick.png"
    ]
  }
];

window.LUMI_PRODUCTS = LUMI_PRODUCTS;
window.PRODUCTS = LUMI_PRODUCTS;

// Hahanapin lang ang eksaktong product image sa GitHub images/ folder (STRICTLY blocks qr/gcash files)
async function enrichWithGitHubImages(products) {
  try {
    const cachedFiles = sessionStorage.getItem("lumi_repo_images_v2");
    let imageFiles = cachedFiles ? JSON.parse(cachedFiles) : null;

    if (!imageFiles) {
      const reposRes = await fetch("https://api.github.com/users/maryelene/repos?per_page=30");
      if (!reposRes.ok) return products;
      const repos = await reposRes.json();

      for (const repo of repos) {
        if (!repo.name || repo.name.toLowerCase().includes("ecovision")) continue;
        const imgRes = await fetch(`https://api.github.com/repos/maryelene/${repo.name}/contents/images`);
        if (imgRes.ok) {
          const files = await imgRes.json();
          if (Array.isArray(files)) {
            imageFiles = files
              .filter((f) => {
                const lower = f.name.toLowerCase();
                const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(lower);
                const isPaymentOrNonProduct =
                  lower.includes("qr") ||
                  lower.includes("gcash") ||
                  lower.includes("paymongo") ||
                  lower.includes("logo") ||
                  lower.includes("banner");
                return f.type === "file" && isImage && !isPaymentOrNonProduct;
              })
              .map((f) => ({
                name: f.name,
                path: `images/${f.name}`,
                download_url: f.download_url
              }));
            sessionStorage.setItem("lumi_repo_images_v2", JSON.stringify(imageFiles));
            break;
          }
        }
      }
    }

    if (!Array.isArray(imageFiles) || imageFiles.length === 0) return products;

    const usedPaths = new Set();

    return products.map((prod) => {
      const exactMatch = imageFiles.find((f) => f.path.toLowerCase() === prod.image.toLowerCase());
      if (exactMatch) {
        usedPaths.add(exactMatch.path);
        return { ...prod, image: exactMatch.path };
      }

      const keywordMatch = imageFiles.find((f) => {
        const lower = f.name.toLowerCase();
        return !usedPaths.has(f.path) && prod.keywords.some((kw) => lower.includes(kw));
      });

      if (keywordMatch) {
        usedPaths.add(keywordMatch.path);
        return {
          ...prod,
          image: keywordMatch.path,
          fallbacks: [keywordMatch.download_url, ...(prod.fallbacks || [])]
        };
      }

      return prod;
    });
  } catch (e) {
    return products;
  }
}

async function getStoreProducts() {
  let baseList = [...LUMI_PRODUCTS];
  try {
    const gasUrl = typeof CONFIG !== "undefined" ? (CONFIG.GAS_URL || CONFIG.APPS_SCRIPT_URL) : "";
    if (gasUrl && gasUrl.startsWith("http")) {
      const response = await fetch(`${gasUrl}?action=getProducts`);
      if (response.ok) {
        const data = await response.json();
        const remoteProducts = Array.isArray(data) ? data : data.products;
        if (Array.isArray(remoteProducts) && remoteProducts.length > 0) {
          baseList = remoteProducts;
        }
      }
    }
  } catch (err) {
    console.warn("Using local Lumi Skin Glow catalog:", err);
  }

  const resolvedList = await enrichWithGitHubImages(baseList);
  window.PRODUCTS = resolvedList;
  return resolvedList;
}
