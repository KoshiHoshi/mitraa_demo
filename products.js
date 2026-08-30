/* Mitraa Café & Couture — product catalog */
function pexels(id, w) { return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w || 1200}`; }

const PRODUCTS = [
  {
    id: 1,
    name: "Heritage Denim Jacket",
    category: "Men",
    price: 4999,
    compareAt: 5999,
    images: [pexels(2815417), pexels(2344601)],
    colors: ["Indigo", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A wardrobe staple cut from mid-weight rigid denim that softens with every wear. Boxy silhouette, dropped shoulders and antique brass hardware give it an easy, worn-in character from day one.",
    details: ["100% cotton denim", "Button front with brass hardware", "Chest and hand pockets", "Relaxed, boxy fit", "Machine wash cold"]
  },
  {
    id: 2,
    name: "Ribbed Half-Zip Sweater",
    category: "Men",
    price: 3499,
    compareAt: null,
    images: [pexels(20433634), pexels(15047544)],
    colors: ["Charcoal", "Oatmeal"],
    sizes: ["S", "M", "L", "XL"],
    description: "A fine-gauge ribbed knit with a half-zip collar that layers cleanly under a jacket or stands alone. Soft-touch wool blend keeps it breathable through every season.",
    details: ["70% wool, 30% acrylic blend", "Half-zip stand collar", "Ribbed cuffs and hem", "Regular fit", "Hand wash cold"]
  },
  {
    id: 3,
    name: "Striped Cotton Polo",
    category: "Men",
    price: 1799,
    compareAt: 2199,
    images: [pexels(6748636), pexels(19086958)],
    colors: ["Navy Stripe", "Red Stripe"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A breathable pique cotton polo with a fine horizontal stripe and a clean ribbed collar — built for warm afternoons and easy weekends.",
    details: ["100% pique cotton", "Two-button placket", "Ribbed collar and cuffs", "Regular fit", "Machine wash cold"]
  },
  {
    id: 4,
    name: "Leah Cashmere Zip Sweater",
    category: "Women",
    price: 5499,
    compareAt: null,
    images: [pexels(3765547), pexels(3685338)],
    colors: ["Ash Heather", "Charcoal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A chunky knit rib in a soft cashmere blend, cut close through the body with a full front zip and a stand collar. Effortlessly dressed up or down.",
    details: ["80% cashmere, 20% wool", "Full front zip", "Fitted, cropped silhouette", "Ribbed throughout", "Dry clean only"]
  },
  {
    id: 5,
    name: "Sofia Lightweight Turtleneck",
    category: "Women",
    price: 1999,
    compareAt: 2499,
    images: [pexels(9894727), pexels(885580)],
    colors: ["Black", "Ivory"],
    sizes: ["XS", "S", "M", "L"],
    description: "A second-skin turtleneck in a lightweight, semi-sheer knit. Designed to layer under everything or stand on its own tucked into denim.",
    details: ["95% modal, 5% elastane", "Fitted turtleneck", "Scalloped hem", "Semi-sheer finish", "Hand wash cold"]
  },
  {
    id: 6,
    name: "Pleated Midi Skirt",
    category: "Women",
    price: 2799,
    compareAt: null,
    images: [pexels(14997427), pexels(19141809)],
    colors: ["Black", "Taupe"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A fluid pleated midi that moves with every step. High-waisted with a concealed side zip, it pairs equally well with knits or tailored shirting.",
    details: ["100% recycled polyester", "High-rise waistband", "Concealed side zip", "Fully pleated", "Machine wash cold"]
  },
  {
    id: 7,
    name: "Ace Leather Sneakers",
    category: "Shoes",
    price: 4499,
    compareAt: 4999,
    images: [pexels(2529148), pexels(20298288)],
    colors: ["White", "White/Black"],
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    description: "Minimal court sneakers crafted in smooth leather with a cupsole base. Clean lines, low profile, built to go from studio to street.",
    details: ["Genuine leather upper", "Cupsole rubber outsole", "Cushioned footbed", "Round lace closure", "Wipe clean"]
  },
  {
    id: 8,
    name: "Mira Block Heel Sandals",
    category: "Shoes",
    price: 3299,
    compareAt: null,
    images: [pexels(15669736), pexels(18212364)],
    colors: ["Tan", "Black"],
    sizes: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"],
    description: "An easy block heel sandal in supple leather with a cushioned strap. Stable enough for all-day wear, polished enough for evening.",
    details: ["Leather upper and lining", "45mm block heel", "Cushioned insole", "Buckle ankle strap", "Wipe clean"]
  },
  {
    id: 9,
    name: "Structured Canvas Tote",
    category: "Accessories",
    price: 2999,
    compareAt: 3499,
    images: [pexels(1214212), pexels(6787035)],
    colors: ["Natural", "Black"],
    sizes: ["One Size"],
    description: "A heavyweight canvas tote with a structured base that holds its shape whether it's carrying a laptop or the day's groceries. Interior pocket for the essentials.",
    details: ["16oz heavyweight canvas", "Leather handles", "Interior zip pocket", "Structured base", "Spot clean"]
  },
  {
    id: 10,
    name: "Classic Aviator Sunglasses",
    category: "Accessories",
    price: 1499,
    compareAt: null,
    images: [pexels(25096378), pexels(2761038)],
    colors: ["Gold/Green", "Black/Grey"],
    sizes: ["One Size"],
    description: "The classic teardrop silhouette in a lightweight metal frame with polarised lenses and UV400 protection. A permanent fixture, every season.",
    details: ["Metal alloy frame", "Polarised UV400 lenses", "Adjustable nose pads", "Includes protective pouch", "One size"]
  }
];

const HERO_IMAGE = pexels(20417830, 1600);

function formatINR(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function relatedProducts(product, count) {
  const sameCat = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  const others = PRODUCTS.filter(p => p.category !== product.category && p.id !== product.id);
  return [...sameCat, ...others].slice(0, count || 4);
}
