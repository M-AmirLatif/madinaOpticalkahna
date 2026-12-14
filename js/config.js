/**
 * Madina Optical - Master Configuration
 * All business details, contact information, categories, and specifications map.
 */

const SHOP_CONFIG = {
  // Business Info
  shopName: "Madina Optical",
  shopNameUrdu: "Madina Optical",
  shopNameEnglish: "Madina Optical",
  ownerName: "Optical Wholesaler & Retailer",
  ownerNameEnglish: "Optical Wholesaler & Retailer",
  tagline: "Optical Wholesaler & Retailer — Premium Eyewear, Sunglasses & Contact Lenses in Kahna Nau, Lahore",
  shortDesc: "Trusted optical wholesaler in Ch. Atta Ellahi Market, Kahna Nau, Lahore for prescription glasses, designer frames, sunglasses, and contact lenses.",

  // Contact & Phones
  primaryPhone: "0321-8834299",
  secondaryPhone: "+92 321 8834299",
  primaryPhoneRaw: "03218834299",
  secondaryPhoneRaw: "+923218834299",
  
  // WhatsApp Number for orders (Country code 92, no leading +)
  whatsappNumber: "923218834299",
  
  // Supabase Configuration (Dedicated Madina Optical Supabase project)
  supabase: {
    url: "https://ddlvxohavraxzpglyorq.supabase.co",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkbHZ4b2hhdnJheHpwZ2x5b3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNDgwOTEsImV4cCI6MjExMjgyNDA5MX0.sZSRc9sWXg68Fr-sELYvQzn8U_SG5lnUsKE0txYxBh0",
    table: "products_en"
  },
  
  // Address & Location
  address: "9998+488 Ch. Atta Ellahi Market, Lahore–Kasur Rd, Kahna Nau, Lahore, Pakistan",
  addressUrdu: "9998+488 Ch. Atta Ellahi Market, Lahore–Kasur Rd, Kahna Nau, Lahore, Pakistan",
  addressEnglish: "9998+488 Ch. Atta Ellahi Market, Lahore–Kasur Rd, Kahna Nau, Lahore, Pakistan",
  city: "Kahna Nau, Lahore",
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=9998%2B488+Ch.+Atta+Ellahi+Market+Lahore+Kasur+Rd+Kahna+Nau+Lahore+Pakistan",
  
  // Store Timings
  timings: {
    days: "Monday to Sunday (Open 7 Days)",
    hours: "Open · Closes 9:00 PM",
    opensAt: "09:00",
    closesAt: "21:00"
  },

  // Social Links
  socialLinks: {
    whatsapp: "https://wa.me/923218834299",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com"
  },

  // Categories Master Definition
  categories: [
    { id: "all", name: "All Products", icon: "✨" },
    { id: "frame", name: "Frames", icon: "👓" },
    { id: "sun", name: "Sunglasses", icon: "🕶️" },
    { id: "lens", name: "Prescription Lenses", icon: "🔍" },
    { id: "contact", name: "Contact Lenses", icon: "👁️" }
  ],

  // Subcategories Chips
  subcategories: {
    frame: [
      { id: "all", name: "All Frames" },
      { id: "Rectangle", name: "Rectangle / Square" },
      { id: "Round", name: "Round" },
      { id: "Cat-Eye", name: "Cat-Eye" },
      { id: "Rimless", name: "Rimless" },
      { id: "Kids", name: "Kids Frames" }
    ],
    sun: [
      { id: "all", name: "All Sunglasses" },
      { id: "UV", name: "100% UV Protection" },
      { id: "Protective", name: "Protective" },
      { id: "Stylish", name: "Stylish" },
      { id: "Branded", name: "Branded (Gucci, Hermes, YSL)" },
      { id: "Wayfarer", name: "Wayfarer" }
    ],
    lens: [
      { id: "all", name: "All Lenses" },
      { id: "Single Vision", name: "Single Vision" },
      { id: "Hard Coat", name: "Hard Coat (Anti-Scratch)" },
      { id: "Blue Cut + Photochromic", name: "Blue Cut + Photochromic" },
      { id: "Photochromic", name: "Photochromic" },
      { id: "Blue Cut", name: "Anti-Blue Light (HMC)" }
    ],
    contact: [
      { id: "all", name: "All Contact Lenses" },
      { id: "Bella", name: "Bella" },
      { id: "Comfort", name: "Comfort" },
      { id: "Toric", name: "Comfort Toric" },
      { id: "Pretty", name: "Comfort By Pretty" },
      { id: "New Bio", name: "New Bio Transparent" },
      { id: "Adore", name: "Adore" },
      { id: "Vision 6", name: "Vision 6" }
    ]
  },

  // Master Field-Label Map per category for card & detail views
  specsFieldOrder: {
    frame: [
      { key: "code", label: "Model Code" },
      { key: "brand", label: "Brand" },
      { key: "color", label: "Frame Color" },
      { key: "gender", label: "Gender" },
      { key: "material", label: "Material" },
      { key: "shape", label: "Shape" },
      { key: "size", label: "Size" },
      { key: "weight", label: "Weight" },
      { key: "flexible", label: "Flexibility" },
      { key: "condition", label: "Condition" },
      { key: "note", label: "Additional Info" }
    ],
    sun: [
      { key: "code", label: "Model Code" },
      { key: "brand", label: "Brand" },
      { key: "color", label: "Frame Color" },
      { key: "gender", label: "Gender" },
      { key: "lensColor", label: "Lens Color" },
      { key: "polarized", label: "Polarized" },
      { key: "uv", label: "UV Protection" },
      { key: "frameMaterial", label: "Frame Material" },
      { key: "shape", label: "Shape" },
      { key: "size", label: "Size" },
      { key: "condition", label: "Condition" },
      { key: "note", label: "Additional Info" }
    ],
    lens: [
      { key: "code", label: "Model Code" },
      { key: "brand", label: "Brand" },
      { key: "lensType", label: "Type" },
      { key: "material", label: "Material" },
      { key: "index", label: "Refractive Index" },
      { key: "coating", label: "Coating" },
      { key: "powerRange", label: "Power Range" },
      { key: "thickness", label: "Thickness" },
      { key: "pairNote", label: "Packaging" },
      { key: "gender", label: "Gender" },
      { key: "condition", label: "Condition" },
      { key: "note", label: "Additional Info" }
    ],
    contact: [
      { key: "code", label: "Model Code" },
      { key: "brand", label: "Brand" },
      { key: "subcat", label: "Collection / Series" },
      { key: "powerRange", label: "Power Range" },
      { key: "waterContent", label: "Water Content (W.C)" },
      { key: "baseCurve", label: "Base Curve (B.C)" },
      { key: "dia", label: "Diameter (Dia)" },
      { key: "cylinderPower", label: "Cylinder Power (Cyl)" },
      { key: "axis", label: "Axis" },
      { key: "material", label: "Material" },
      { key: "schedule", label: "Wear Schedule" },
      { key: "color", label: "Color / Shades" },
      { key: "condition", label: "Condition" },
      { key: "stock", label: "Availability" },
      { key: "note", label: "Additional Details" }
    ]
  },

  // Trust Strip Points
  trustPoints: [
    { icon: "🛡️", title: "100% Authentic & Wholesale Rates", text: "All our frames and lenses come with guaranteed optical precision, durability, and wholesale value." },
    { icon: "👓", title: "Extensive Eyewear Range", text: "From kids to adults, explore modern, lightweight, designer, and rimless frames." },
    { icon: "🩺", title: "Expert Optical Guidance", text: "Professional prescription consultation and precision lens fitting for your visual needs." },
    { icon: "📦", title: "Kahna Nau & Lahore Delivery", text: "Convenient doorstep delivery across Kahna Nau, Lahore, and quick courier shipping across Pakistan." }
  ],

  // How to order - 3 steps
  orderSteps: [
    { step: 1, numUrdu: "1", num: "1", title: "Choose Your Eyewear", text: "Select your preferred frames, sunglasses, or contact lenses from our catalog." },
    { step: 2, numUrdu: "2", num: "2", title: "Enter Your Details", text: "Provide your name, phone number, and delivery address in the order form." },
    { step: 3, numUrdu: "3", num: "3", title: "Send via WhatsApp", text: "Submit your order directly to our WhatsApp with one click for instant confirmation." }
  ],

  // Services
  services: [
    {
      id: "consultation",
      icon: "👁️",
      title: "Prescription & Vision Consultation",
      desc: "Expert guidance in selecting the ideal lens index, anti-reflective coating, and frame fit for your doctor's prescription."
    },
    {
      id: "fitting",
      icon: "🔧",
      title: "Custom Frame Fitting & Adjustment",
      desc: "Glasses slipping or feeling uneven? We offer precision temple alignment, tightening, and custom facial adjustments."
    },
    {
      id: "replacement",
      icon: "✨",
      title: "Lens Replacement & Upgrades",
      desc: "Upgrade your favorite existing frames with new prescription lenses, Anti-Glare, Blue-Cut, or Photochromic optics."
    },
    {
      id: "repair",
      icon: "🛠️",
      title: "Express Eyewear Repairs",
      desc: "Instant repair service for loose screws, replacement nose pads, spring hinge adjustments, and frame realignment."
    }
  ],

  // About the shop & owner
  about: {
    heading: "About Madina Optical",
    ownerTitle: "Optical Wholesaler & Retailer · 4.5 ★ Rated",
    text1: "Located at Ch. Atta Ellahi Market on Lahore–Kasur Rd in Kahna Nau, Lahore, Madina Optical has been proudly serving both wholesale and retail customers with high-quality eyeglasses, designer frames, sunglasses, and precision optical lenses.",
    text2: "Our core mission is ensuring that every customer receives the ideal eyewear suited to their prescription, facial profile, and lifestyle. We pride ourselves on optical accuracy, wholesale value, and enduring customer trust."
  }
};

// Freeze object to prevent unintended mutations and expose on window
if (typeof Object.freeze === 'function') {
  Object.freeze(SHOP_CONFIG);
}
if (typeof window !== 'undefined') {
  window.SHOP_CONFIG = SHOP_CONFIG;
}
