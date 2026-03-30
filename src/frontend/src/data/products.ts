export interface FrontendProduct {
  id: number;
  name: string;
  price: number; // in paise
  originalPrice: number;
  description: string;
  image: string;
  badge: "trending" | "bestseller" | "limited" | "new" | "";
  category: string;
  sizes: string[];
  tags: string[];
  rating: number; // e.g. 4.5
  reviewCount: number;
}

export const MOCK_PRODUCTS: FrontendProduct[] = [
  {
    id: 1,
    name: "CHAOS MODE",
    price: 79900,
    originalPrice: 129900,
    description:
      "Oversized drop-shoulder tee for the ones who live life on full volume. Street-ready, vibe-certified.",
    image: "/assets/generated/tshirt-hero.dim_800x900.jpg",
    badge: "trending",
    category: "oversized",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    tags: ["oversized", "streetwear", "graphic"],
    rating: 4.8,
    reviewCount: 342,
  },
  {
    id: 2,
    name: "STREETCODE",
    price: 69900,
    originalPrice: 99900,
    description:
      "Black graphic tee with coded art. Wear it like a language only the real ones speak.",
    image: "/assets/generated/tshirt-black-graphic.dim_600x700.jpg",
    badge: "bestseller",
    category: "graphic",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["graphic", "black", "streetwear"],
    rating: 4.7,
    reviewCount: 589,
  },
  {
    id: 3,
    name: "NEON SPLASH",
    price: 89900,
    originalPrice: 139900,
    description:
      "Art-meets-fashion. Every tee is a canvas. Limited run, unlimited drip.",
    image: "/assets/generated/tshirt-white-splatter.dim_600x700.jpg",
    badge: "limited",
    category: "art",
    sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["art", "limited", "white"],
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: 4,
    name: "TOKYO NIGHTS",
    price: 74900,
    originalPrice: 109900,
    description:
      "Inspired by neon-lit alleyways and anime dreams. Typography-forward, vibe-heavy.",
    image: "/assets/generated/tshirt-navy-tokyo.dim_600x700.jpg",
    badge: "new",
    category: "typography",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["navy", "typography", "japanese"],
    rating: 4.6,
    reviewCount: 67,
  },
  {
    id: 5,
    name: "ACID WAVE",
    price: 84900,
    originalPrice: 119900,
    description:
      "Oversized and unapologetic. Acid-dyed finish that hits different IRL.",
    image: "/assets/generated/tshirt-green-acid.dim_600x700.jpg",
    badge: "trending",
    category: "oversized",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["oversized", "acid", "green"],
    rating: 4.7,
    reviewCount: 213,
  },
  {
    id: 6,
    name: "RETRO RIOT",
    price: 64900,
    originalPrice: 89900,
    description:
      "Vintage wash, modern cut. Nostalgia hits hard when you look this good.",
    image: "/assets/generated/tshirt-red-vintage.dim_600x700.jpg",
    badge: "bestseller",
    category: "vintage",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    tags: ["vintage", "red", "retro"],
    rating: 4.8,
    reviewCount: 445,
  },
  {
    id: 7,
    name: "PINK NOISE",
    price: 59900,
    originalPrice: 89900,
    description:
      "Crop tee energy. For the girlies who don't ask for permission.",
    image: "/assets/generated/tshirt-pink-crop.dim_600x700.jpg",
    badge: "limited",
    category: "crop",
    sizes: ["XS", "S", "M", "L"],
    tags: ["crop", "pink", "limited"],
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: 8,
    name: "GHOST FREQUENCY",
    price: 99900,
    originalPrice: 149900,
    description:
      "Move silent, look loud. Premium heavyweight fabric with a minimal ghost graphic.",
    image: "/assets/generated/tshirt-hero.dim_800x900.jpg",
    badge: "trending",
    category: "oversized",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["oversized", "premium", "minimal"],
    rating: 4.6,
    reviewCount: 189,
  },
  {
    id: 9,
    name: "URBAN CIPHER",
    price: 72900,
    originalPrice: 99900,
    description:
      "Black-on-black detail work. Read the room — then leave it speechless.",
    image: "/assets/generated/tshirt-black-graphic.dim_600x700.jpg",
    badge: "bestseller",
    category: "graphic",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["black", "graphic", "urban"],
    rating: 4.5,
    reviewCount: 302,
  },
  {
    id: 10,
    name: "STATIC BLUR",
    price: 84900,
    originalPrice: 129900,
    description:
      "White-out art collection drop. Static never looked this clean.",
    image: "/assets/generated/tshirt-white-splatter.dim_600x700.jpg",
    badge: "limited",
    category: "art",
    sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["white", "art", "limited"],
    rating: 4.7,
    reviewCount: 94,
  },
  {
    id: 11,
    name: "METRO VIBES",
    price: 69900,
    originalPrice: 99900,
    description:
      "Commute in style. Navy tee with city-grid-inspired type treatment.",
    image: "/assets/generated/tshirt-navy-tokyo.dim_600x700.jpg",
    badge: "new",
    category: "typography",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["navy", "city", "typography"],
    rating: 4.5,
    reviewCount: 43,
  },
  {
    id: 12,
    name: "JUNGLE CODE",
    price: 79900,
    originalPrice: 119900,
    description:
      "Nature's color, chaos's energy. Oversized fit with acid-green wash.",
    image: "/assets/generated/tshirt-green-acid.dim_600x700.jpg",
    badge: "trending",
    category: "oversized",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["oversized", "green", "acid"],
    rating: 4.6,
    reviewCount: 178,
  },
];

export const formatPrice = (paise: number): string => {
  return `₹${(paise / 100).toFixed(0)}`;
};

export const CATEGORIES = [
  "All",
  "oversized",
  "graphic",
  "art",
  "typography",
  "vintage",
  "crop",
];

export const FAKE_REVIEWS = [
  {
    name: "Riya S.",
    rating: 5,
    date: "March 2026",
    comment:
      "Literally obsessed. The fabric quality is insane and it fits like a dream. Already ordered two more.",
    avatar: "R",
  },
  {
    name: "Arjun K.",
    rating: 5,
    date: "February 2026",
    comment:
      "My most complimented tee no cap 💯 The print doesn't fade after washing either. 10/10.",
    avatar: "A",
  },
  {
    name: "Priya M.",
    rating: 4,
    date: "February 2026",
    comment:
      "Super comfy, delivered fast. Size up if you like that oversized look. Will buy again fr.",
    avatar: "P",
  },
  {
    name: "Dev T.",
    rating: 5,
    date: "January 2026",
    comment:
      "Finally a brand that gets Gen-Z aesthetics. The drip is real, the quality is real.",
    avatar: "D",
  },
  {
    name: "Zara N.",
    rating: 5,
    date: "January 2026",
    comment:
      "Wore it to college and got 5 people asking where it's from. DRIP gang forever.",
    avatar: "Z",
  },
];
