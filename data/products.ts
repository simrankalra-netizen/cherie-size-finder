// ⚠️ DEMO CATALOGUE. Product names, prices, colours and photos are placeholders
// for the website design. Replace them with Cherié's real pieces before launch.
//
// Photos are free-licence stock from Unsplash (https://unsplash.com/license) and
// show other garments, not Cherié pieces. The hero video is from Pexels.
// Keep copy honest: talk about fit, softness and the seaweed-based fibre only.
// No "eco-friendly", "sustainable", "biodegradable", "carbon neutral" or skin claims.

export type Category = "bras" | "briefs" | "sets" | "lounge";

export type Product = {
  slug: string;
  name: string; // the French sea name, written with its accents
  type: string; // what it is, in plain words
  category: Category;
  price: number; // ₹
  colours: { name: string; hex: string }[];
  images: [string, string]; // Unsplash photo ids: main, then the one shown on hover
  isNew?: boolean;
  usesSizeFinder?: boolean; // bras can use the size finder
  description: string;
};

export const CATEGORIES: { id: Category; label: string; image: string }[] = [
  { id: "bras", label: "Bras", image: "photo-1593010318465-908b25273f16" },
  { id: "briefs", label: "Briefs", image: "photo-1634846382801-219c261d38a9" },
  { id: "sets", label: "Sets", image: "photo-1599836641623-a596a2c44abc" },
  { id: "lounge", label: "Lounge", image: "photo-1759229874709-a8d0de083b91" },
];

const SAND = { name: "Sand", hex: "#d9bfa5" };
const CREAM = { name: "Cream", hex: "#efe6da" };
const CHERRY = { name: "Cherry", hex: "#630805" };
const INK = { name: "Ink", hex: "#2b2326" };
const KELP = { name: "Kelp", hex: "#5b5a3c" };
const BLUSH = { name: "Blush", hex: "#e8b7c2" };

export const PRODUCTS: Product[] = [
  {
    slug: "maree-soft-bralette",
    name: "Marée",
    type: "Soft wire-free bralette",
    category: "bras",
    price: 1499,
    colours: [SAND, CREAM, CHERRY],
    images: ["photo-1660070607601-f7d0234665c4", "photo-1593010318465-908b25273f16"],
    isNew: true,
    usesSizeFinder: true,
    description:
      "Our first piece. A soft, wire-free bralette with a smooth band and adjustable straps, made to stay comfortable from morning to evening.",
  },
  {
    slug: "lagune-lace-bralette",
    name: "Lagune",
    type: "Lace bralette",
    category: "bras",
    price: 1799,
    colours: [CREAM, INK],
    images: ["photo-1660070605791-e5146f71ceb2", "photo-1786130946074-a38c6f2e2dde"],
    isNew: true,
    usesSizeFinder: true,
    description: "Soft lace over a smooth lining, with no wires and a wide, gentle band.",
  },
  {
    slug: "varech-triangle-bralette",
    name: "Varech",
    type: "Triangle bralette",
    category: "bras",
    price: 1399,
    colours: [SAND, INK, KELP],
    images: ["photo-1626781248322-6521bed6632b", "photo-1546464750-77d1763f6401"],
    usesSizeFinder: true,
    description: "A light triangle shape for easy days. Unlined, wire-free and simple to layer.",
  },
  {
    slug: "dune-everyday-bralette",
    name: "Dune",
    type: "Everyday bralette",
    category: "bras",
    price: 1599,
    colours: [CREAM, BLUSH],
    images: ["photo-1758003697325-83a15375aaa1", "photo-1709422709754-1dafd324f30b"],
    usesSizeFinder: true,
    description: "A softly scooped bralette with a deeper band for a steady, gentle hold.",
  },
  {
    slug: "ecume-high-rise-brief",
    name: "Écume",
    type: "High-rise brief",
    category: "briefs",
    price: 699,
    colours: [SAND, CREAM, INK],
    images: ["photo-1634846382801-219c261d38a9", "photo-1651671685354-8ef9110ea28e"],
    isNew: true,
    description: "A smooth high-rise brief with soft edges that sit flat under clothes.",
  },
  {
    slug: "rivage-lace-brief",
    name: "Rivage",
    type: "Lace brief",
    category: "briefs",
    price: 649,
    colours: [CREAM, BLUSH],
    images: ["photo-1651671685354-8ef9110ea28e", "photo-1651671488026-7a14be2e03c2"],
    description: "A light lace brief with a soft, wide waistband.",
  },
  {
    slug: "algue-everyday-set",
    name: "Algue",
    type: "Bralette and brief set",
    category: "sets",
    price: 1999,
    colours: [SAND, CREAM],
    images: ["photo-1637876325879-002bd1276943", "photo-1769610942436-0f6d84030b85"],
    isNew: true,
    usesSizeFinder: true,
    description: "The Marée bralette with its matching brief, for an easy everyday pair.",
  },
  {
    slug: "perle-lace-set",
    name: "Perle",
    type: "Lace set",
    category: "sets",
    price: 2399,
    colours: [INK, CHERRY],
    images: ["photo-1599836641623-a596a2c44abc", "photo-1561375958-669d8413fa06"],
    usesSizeFinder: true,
    description: "A lace bralette and brief, softly lined and made without wires.",
  },
  {
    slug: "sable-lounge-set",
    name: "Sable",
    type: "Lounge set",
    category: "lounge",
    price: 2499,
    colours: [SAND, CREAM],
    images: ["photo-1759229874709-a8d0de083b91", "photo-1766056278792-d5b15656b7e8"],
    isNew: true,
    description: "A relaxed top and wide trousers for slow mornings and long evenings.",
  },
  {
    slug: "brise-lounge-co-ord",
    name: "Brise",
    type: "Lounge co-ord",
    category: "lounge",
    price: 2299,
    colours: [BLUSH, INK],
    images: ["photo-1759229874681-39fb36b01e32", "photo-1779400203775-3baef1c33090"],
    description: "A soft sweatshirt and easy trousers, cut to move with you.",
  },
  {
    slug: "nacre-satin-cami",
    name: "Nacre",
    type: "Satin cami",
    category: "lounge",
    price: 1299,
    colours: [BLUSH, CREAM],
    images: ["photo-1594631770635-f2915410b410", "photo-1640442099672-4315920d01bc"],
    description: "A light cami with fine straps, for sleeping in or layering under a shirt.",
  },
];

export const findProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

/** An Unsplash photo url at a given width (Unsplash serves the resized copy). */
export const photo = (id: string, width = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

/** A matching srcSet so phones download smaller copies. */
export const photoSet = (id: string, widths = [400, 700, 1000, 1400]) =>
  widths.map((w) => `${photo(id, w)} ${w}w`).join(", ");

// Editorial photos used around the site.
export const EDITORIAL = {
  kelpGold: "photo-1515459124814-3a5360175128",
  seaweedStill: "photo-1637715924989-4b56c9884c9f",
  kelpForest: "photo-1745917784526-fbad88531db1",
  sunlitSea: "photo-1596024463892-f5677f28e6d3",
  shirt: "photo-1546464750-77d1763f6401",
  robe: "photo-1709422709754-1dafd324f30b",
  window: "photo-1651671488026-7a14be2e03c2",
  sky: "photo-1660070605791-e5146f71ceb2",
};

export const HERO_VIDEO = {
  src: "https://videos.pexels.com/video-files/36328618/15407151_1280_720_24fps.mp4",
  poster: photo("photo-1596024463892-f5677f28e6d3", 1600),
  credit: "Dominik Gryzbon on Pexels",
};
