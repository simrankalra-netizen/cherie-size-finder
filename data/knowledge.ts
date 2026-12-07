// Fabric facts, care and FAQ answers, in one place. The fabric page, the home
// page FAQ and the chat assistant all read from here, so they always agree.
//
// Copy rule: general facts about seaweed-based cellulose fibre and how it feels.
// NO skin, health, vitamin or mineral claims, and no "eco-friendly",
// "sustainable", "biodegradable", "plastic-free", "non-toxic" or "carbon
// neutral". ⚠️ Fill in Cherié's real blend in COMPOSITION once the supplier
// confirms it (and say which named fibre it is, if any).

import { EDITORIAL } from "./products";

export type Faq = { q: string; a: string };

export const STEPS = [
  {
    title: "Seaweed",
    text: "Seaweed is gathered, dried and ground into a very fine powder.",
    image: EDITORIAL.kelpForest,
  },
  {
    title: "Fibre",
    text: "Plant cellulose from wood pulp is dissolved and spun into fibre, with the seaweed powder added along the way, so it sits inside every strand rather than on the surface.",
    image: EDITORIAL.seaweedStill,
  },
  {
    title: "Fabric",
    text: "That seaweed fibre is blended with plain cellulose fibre and a little stretch, then knitted into a soft fabric and sewn into each piece.",
    image: EDITORIAL.sky,
  },
];

export const FEEL = [
  { title: "Soft and smooth", text: "A fine, silky knit that feels gentle next to you, with no scratchy finish." },
  { title: "Light", text: "Thin and light enough for a wire-free bralette you forget you're wearing." },
  {
    title: "Breathable",
    text: "Cellulose fibres like lyocell are known for letting air through and handling moisture well, which helps on warm days.",
  },
  { title: "A gentle hold", text: "A soft, second-skin stretch rather than a firm, shaping one." },
];

export const KNOWN = [
  "It's a plant-based cellulose fibre, with seaweed spun into each strand.",
  "It feels soft, smooth and light.",
  "Cellulose fibres like this are known for being breathable and good with moisture.",
];

export const NOT_CLAIMED = [
  "That the fabric passes vitamins or minerals from seaweed into your skin. Seaweed contains them, but a garment delivering them hasn't been shown.",
  "That it heals, soothes or treats skin in any way.",
  "That a whole piece breaks down naturally. Most stretch lingerie includes a little elastane, and ours will list it.",
];

// ⚠️ Replace "To be confirmed" with the real numbers from the supplier.
export const COMPOSITION = [
  { part: "Main fabric", fibres: "Seaweed-based cellulose fibre, plain cellulose fibre", share: "To be confirmed" },
  { part: "Stretch", fibres: "Elastane", share: "To be confirmed" },
  { part: "Elastic, lace and trims", fibres: "Listed on each product", share: "To be confirmed" },
];

export const CARE = [
  "Wash cool, by hand or on a delicate cycle, inside a wash bag.",
  "Use a mild detergent, and skip bleach and fabric softener.",
  "Don't wring it. Gently press out the water and lay it flat to dry, out of strong sun.",
  "No tumble dryer, and no ironing over elastic or lace.",
];

export const FABRIC_FAQS: Faq[] = [
  {
    q: "Is it 100% seaweed?",
    a: "No fabric is. Seaweed fabric is made from plant cellulose with seaweed spun into it, and it's usually blended with plain cellulose fibre and a little elastane for stretch. We'll list the exact blend of every piece.",
  },
  {
    q: "Is it the same as lyocell?",
    a: "It's a kind of lyocell: a cellulose fibre with seaweed added while it's spun. You may also see it sold under brand names such as SeaCell™.",
  },
  {
    q: "Will it put vitamins into my skin?",
    a: "We don't claim that. Seaweed is rich in minerals, but there isn't good evidence that a fabric passes them on to the person wearing it. We chose this fabric for how it feels.",
  },
  {
    q: "Is it plastic-free?",
    a: "The main fibre is plant-based, but most stretch lingerie contains some elastane, and lace and elastic can too. We'll show every material on each product, so you can decide for yourself.",
  },
  {
    q: "How do I look after it?",
    a: "Wash cool on a delicate cycle or by hand, in a wash bag, and lay it flat to dry. The full care guide is above.",
  },
];

// The home page FAQ.
export const STORE_FAQS: Faq[] = [
  {
    q: "What does seaweed-based fibre mean?",
    a: "It's a soft plant cellulose fibre (a kind of lyocell) with finely ground seaweed spun into every strand. It's blended with plain cellulose fibre and a little stretch, then knitted into fabric. We'll list the exact blend of every piece before the first drop goes on sale.",
  },
  {
    q: "Does the seaweed do anything for my skin?",
    a: "We don't claim that it does. We chose seaweed fabric because it feels soft, smooth and light, not for any skin-care promise.",
  },
  {
    q: "Which sizes are in the first drop?",
    a: "S, M, L and XL. You can see the exact measurements for each size in the size chart above.",
  },
  {
    q: "What if I'm between two sizes?",
    a: "The size finder asks two quick questions about how your bras usually fit, and uses your answers to choose between the two sizes. It always shows you which way it went.",
  },
  { q: "Do the bras have wires?", a: "No. Every bra in the first drop is soft and wire-free." },
  {
    q: "When can I buy?",
    a: "The waitlist is open now. Join it from any product page and we'll write to you first when the drop goes on sale.",
  },
];
