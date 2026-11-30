/**
 * Lumi Skin Glow - Global Store Configuration & Seed Data
 * Uses your uploaded product photos + built-in SVG vectors for additional skincare/makeup items.
 */
function makePinkSvgArt(title, subtitle) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffe4ee"/>
        <stop offset="100%" stop-color="#ffc4da"/>
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <circle cx="200" cy="175" r="85" fill="#ffffff" opacity="0.85"/>
    <text x="200" y="172" font-family="sans-serif" font-size="19" font-weight="bold" fill="#c2185b" text-anchor="middle">${title}</text>
    <text x="200" y="198" font-family="sans-serif" font-size="13" fill="#593547" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const STORE_CONFIG = {
  storeName: 'Lumi Skin Glow',
  apiEndpoint: '/api/store',
  chatEndpoint: '/api/chat',
  freeShippingThreshold: 599,
  standardShippingFee: 65,
  adminPin: '052109', // Default PIN for Store Admin Order Manager
  gcash: {
    qrImage: 'images/gcash-qr.jpg',
    accountName: 'ADOLFO EMERSON DIONIO.',
    mobileMasked: '+63 952 637 4549',
    userIdMasked: '•••••••••••639NJ9'
  },
  promoCodes: {
    GLOW10: 0.10,
    PINK20: 0.20
  }
};

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-lip-01',
    name: 'Focallure Velvet Matte Pro-Blur Lip Tint',
    category: 'makeup',
    subCategory: 'Lippies',
    price: 149,
    rating: 4.9,
    reviewsCount: 54,
    badge: 'Best Seller',
    image: 'images/foccallure-velvet-tint.jpg',
    shades: ['PK02 Rose Pink', 'NU01 Warm Nude'],
    description: 'Soft-focus velvet matte lip tint with lightweight, non-clumpy long wear.'
  },
  {
    id: 'prod-skin-01',
    name: 'Luxe Organix 99.85% Aloe Vera Soothing Gel',
    category: 'skincare',
    subCategory: 'Moisturizer',
    price: 129,
    rating: 5.0,
    reviewsCount: 68,
    badge: 'Hydrating Hero',
    image: 'images/aloe-gel.jpg',
    shades: ['100mL Pouch'],
    description: 'Paraben-free, alcohol-free Korean soothing gel moisturizer for all skin types.'
  },
  {
    id: 'prod-make-02',
    name: 'O.TWO.O Full Coverage Liquid Concealer',
    category: 'makeup',
    subCategory: 'Concealer',
    price: 179,
    rating: 4.8,
    reviewsCount: 41,
    badge: 'Crease-Free',
    image: 'images/otwoo-concealer.jpg',
    shades: ['01 Ivory', '02 Natural Beige', '03 Warm Sand'],
    description: 'High-coverage creamy liquid concealer that brightens under-eyes and blurs blemishes.'
  },
  {
    id: 'prod-make-03',
    name: 'Sea Makeup Acne Care Loose Setting Powder',
    category: 'makeup',
    subCategory: 'Powder',
    price: 249,
    rating: 4.9,
    reviewsCount: 39,
    badge: 'Oil Control',
    image: 'images/sea-makeup-powder.jpg',
    shades: ['Translucent Soft Pink', 'Natural Velvet'],
    description: 'Ultra-fine oil-blotting loose setting powder formulated for acne-prone skin.'
  },
  {
    id: 'prod-make-04',
    name: 'Vice Cosmetics One & Done Creamy Blush Stick',
    category: 'makeup',
    subCategory: 'Blush',
    price: 225,
    rating: 4.9,
    reviewsCount: 47,
    badge: 'Viral Blush',
    image: 'images/vice-blush-stick.jpg',
    shades: ['Flutter', 'Rosette', 'Peony', 'Sunkissed'],
    description: 'Smooth, blendable multi-stick blush for cheeks and lips with all-day flush.'
  },
  {
    id: 'prod-make-05',
    name: 'Lumi Silk Dewy Liquid Foundation SPF 30',
    category: 'makeup',
    subCategory: 'Foundation',
    price: 329,
    rating: 4.8,
    reviewsCount: 29,
    badge: 'Breathable Base',
    image: makePinkSvgArt('Lumi Silk Foundation', 'SPF 30 • Medium-to-Full Glow'),
    shades: ['Light Neutral', 'Medium Warm', 'Morena Honey'],
    description: 'Skin-like radiant liquid foundation enriched with hyaluronic acid for 12-hour wear.'
  },
  {
    id: 'prod-skin-02',
    name: 'Lumi 10% Niacinamide + Rosehip Glow Serum',
    category: 'skincare',
    subCategory: 'Serum',
    price: 279,
    rating: 4.9,
    reviewsCount: 36,
    badge: 'Glass Skin',
    image: makePinkSvgArt('Niacinamide Glow Serum', '10% Niacinamide + Zinc PCA'),
    shades: ['30mL Dropper'],
    description: 'Minimizes pores, fades dark spots, and boosts natural glass-skin luminosity.'
  },
  {
    id: 'prod-skin-03',
    name: 'Lumi Rosewater PHA Gentle Hydrating Toner',
    category: 'skincare',
    subCategory: 'Toner',
    price: 199,
    rating: 4.8,
    reviewsCount: 24,
    badge: 'pH Balancing',
    image: makePinkSvgArt('Rosewater PHA Toner', 'Alcohol-Free Gentle Exfoliation'),
    shades: ['150mL Bottle'],
    description: 'Calms redness and sweeps away dead skin cells without stripping moisture.'
  },
  {
    id: 'prod-skin-04',
    name: 'Lumi Cloud Amino Acid Whipped Cleanser',
    category: 'skincare',
    subCategory: 'Cleanser',
    price: 189,
    rating: 4.9,
    reviewsCount: 33,
    badge: 'Gentle Wash',
    image: makePinkSvgArt('Amino Cloud Cleanser', 'Low-pH Barrier Safe Wash'),
    shades: ['120mL Tube'],
    description: 'Creamy low-pH facial cleanser that removes sunscreen and makeup residue cleanly.'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'REV-101',
    productName: 'Focallure Velvet Matte Lip Tint',
    author: 'Angelica R.',
    rating: 5,
    comment: 'Shade PK02 looks so natural and blurs lip lines! Super fast GCash verification too.',
    verified: true,
    date: '2026-11-18'
  },
  {
    id: 'REV-102',
    productName: 'Luxe Organix 99.85% Aloe Vera Soothing Gel',
    author: 'Bianca S.',
    rating: 5,
    comment: 'My daily moisturizer before sunscreen and makeup. Cooling and zero stickiness.',
    verified: true,
    date: '2026-11-21'
  },
  {
    id: 'REV-103',
    productName: 'Vice Cosmetics One & Done Creamy Blush Stick',
    author: ' Camille D.',
    rating: 5,
    comment: 'Peony blends effortlessly with fingers and stays pigmented even after PE class!',
    verified: true,
    date: '2026-11-25'
  }
];
