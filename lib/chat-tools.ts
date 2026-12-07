// The chat assistant's tools: plain code the AI can ask to run. They only READ
// Cherié's own data (products, fabric facts, size chart). None of them saves
// anything: joining the waitlist only asks the chat window to show a small form,
// which the shopper fills in and ticks the consent box on themselves.

import { CATEGORIES, PRODUCTS, findProduct, formatPrice, type Category, type Product } from "../data/products";
import { CARE, COMPOSITION, FABRIC_FAQS, FEEL, KNOWN, NOT_CLAIMED, STEPS, STORE_FAQS } from "../data/knowledge";
import { SIZE_CHART } from "../data/size-chart";
import { findSize, type Answer, type Unit } from "./sizing";

/** What the chat window needs to draw a small product card. */
export type ProductSummary = {
  slug: string;
  name: string;
  type: string;
  price: string;
  image: string; // Unsplash photo id
};

/** Things the chat window can show under a reply, besides text. */
export type ChatAction = "waitlist-form" | "size-finder-link";

export type ToolOutcome = {
  result: Record<string, unknown>; // sent back to the AI
  products?: ProductSummary[]; // shown as cards
  action?: ChatAction;
};

const summary = (p: Product): ProductSummary => ({
  slug: p.slug,
  name: p.name,
  type: p.type,
  price: formatPrice(p.price),
  image: p.images[0],
});

const forAi = (p: Product) => ({
  slug: p.slug,
  name: p.name,
  type: p.type,
  category: p.category,
  price: formatPrice(p.price),
  colours: p.colours.map((c) => c.name),
  isNew: Boolean(p.isNew),
  usesSizeFinder: Boolean(p.usesSizeFinder),
  description: p.description,
  page: `/shop/${p.slug}`,
});

const CATEGORY_IDS = CATEGORIES.map((c) => c.id);
const MAX_RESULTS = 4;

/** Finds products by category, words, colour and top price. All filters are optional. */
export function searchProducts(args: Record<string, unknown>): ToolOutcome {
  const category = CATEGORY_IDS.includes(args.category as Category) ? (args.category as Category) : null;
  const words = typeof args.query === "string" ? args.query.toLowerCase().split(/\W+/).filter((w) => w.length > 2) : [];
  const colour = typeof args.colour === "string" ? args.colour.toLowerCase().trim() : "";
  const maxPrice = typeof args.maxPrice === "number" && args.maxPrice > 0 ? args.maxPrice : null;
  const newOnly = args.newOnly === true;

  let found = PRODUCTS.filter(
    (p) =>
      (!category || p.category === category) &&
      (!colour || p.colours.some((c) => c.name.toLowerCase() === colour)) &&
      (maxPrice === null || p.price <= maxPrice) &&
      (!newOnly || p.isNew),
  );

  // Rank by how many of the shopper's words appear; keep everything if no word matches.
  if (words.length) {
    const score = (p: Product) => {
      const text = `${p.name} ${p.type} ${p.category} ${p.description}`.toLowerCase();
      return words.filter((w) => text.includes(w)).length;
    };
    const scored = found.map((p) => ({ p, s: score(p) })).filter((x) => x.s > 0);
    if (scored.length) found = scored.sort((a, b) => b.s - a.s).map((x) => x.p);
  }

  const shown = found.slice(0, MAX_RESULTS);
  return {
    result: { count: found.length, products: shown.map(forAi) },
    products: shown.map(summary),
  };
}

export function getProduct(args: Record<string, unknown>): ToolOutcome {
  const product = typeof args.slug === "string" ? findProduct(args.slug) : undefined;
  if (!product) return { result: { error: "No product with that slug. Use search_products to find one." } };
  return { result: { product: forAi(product) }, products: [summary(product)] };
}

const ANSWERS: Answer[] = ["yes", "sometimes", "no"];

/** Runs the same size rule as the size finder page. The AI never picks the size itself. */
export function recommendSize(args: Record<string, unknown>): ToolOutcome {
  const unit: Unit = args.unit === "in" ? "in" : "cm";
  const answer = (v: unknown): Answer | "" => (ANSWERS.includes(v as Answer) ? (v as Answer) : "");
  const sized = findSize({
    unit,
    underbust: args.underbust === undefined ? "" : String(args.underbust),
    bust: args.bust === undefined ? "" : String(args.bust),
    bandRidesUp: answer(args.bandRidesUp),
    strapsDigIn: answer(args.strapsDigIn),
  });
  if (!sized.ok) {
    return { result: { ok: false, message: sized.message }, action: "size-finder-link" };
  }
  return {
    result: {
      ok: true,
      size: sized.size,
      between: sized.between
        ? `Between ${sized.between.sizes.join(" and ")}; went ${sized.between.went} because of the fit answers.`
        : null,
      note: "This size comes from the Cherié size chart and is final. Say it exactly; never suggest a different size.",
    },
    action: "size-finder-link",
  };
}

const FABRIC_TOPICS = ["what-it-is", "feel", "claims", "composition", "care", "faq"] as const;

export function fabricFacts(args: Record<string, unknown>): ToolOutcome {
  const topic = FABRIC_TOPICS.includes(args.topic as (typeof FABRIC_TOPICS)[number]) ? args.topic : "all";
  const all = {
    "what-it-is": STEPS.map((s) => `${s.title}: ${s.text}`),
    feel: FEEL.map((f) => `${f.title}: ${f.text}`),
    claims: { whatIsKnown: KNOWN, whatWeDoNotClaim: NOT_CLAIMED },
    composition: {
      rows: COMPOSITION,
      note: "The exact percentages are not confirmed yet. They will be published before the first drop goes on sale.",
    },
    care: CARE,
    faq: FABRIC_FAQS,
  } as const;
  return {
    result: topic === "all" ? all : { [topic as string]: all[topic as keyof typeof all], page: "/fabric" },
  };
}

export function storeInfo(): ToolOutcome {
  return {
    result: {
      faq: STORE_FAQS,
      sizes: SIZE_CHART.map((r) => ({
        size: r.size,
        underbustCm: `${r.underbust.from}–${r.underbust.to}`,
        bustCm: `${r.bust.from}–${r.bust.to}`,
      })),
      facts: [
        "This is a demo store: product names, prices and photos are placeholders until launch.",
        "Nothing can be bought yet. There is no checkout, delivery, returns or order tracking yet.",
        "The waitlist is open. People who join hear first when the first drop goes on sale.",
        "Pages: /shop, /size-finder, /fabric, /contact, /privacy.",
      ],
    },
  };
}

export function showWaitlistForm(): ToolOutcome {
  return {
    result: {
      shown: true,
      note: "A small form is now showing under your reply. The shopper fills it in and ticks the consent box themselves. Do not ask for their email in the chat.",
    },
    action: "waitlist-form",
  };
}

/** Runs one tool by name. Unknown names get an error back, never an exception. */
export function runTool(name: string | undefined, args: Record<string, unknown> = {}): ToolOutcome {
  switch (name) {
    case "search_products":
      return searchProducts(args);
    case "get_product":
      return getProduct(args);
    case "recommend_size":
      return recommendSize(args);
    case "fabric_facts":
      return fabricFacts(args);
    case "store_info":
      return storeInfo();
    case "show_waitlist_form":
      return showWaitlistForm();
    default:
      return { result: { error: `Unknown tool: ${name ?? "(none)"}` } };
  }
}

/** The tool descriptions the AI reads, in JSON Schema form. */
export const TOOL_DECLARATIONS = [
  {
    name: "search_products",
    description:
      "Search the Cherié catalogue. Use it whenever the shopper asks what to buy, what's available, prices or colours. All filters are optional.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: CATEGORY_IDS, description: "bras, briefs, sets or lounge" },
        query: { type: "string", description: "Words describing what they want, e.g. 'lace bralette'" },
        colour: { type: "string", description: "A colour name, e.g. Sand, Cream, Cherry, Ink, Kelp, Blush" },
        maxPrice: { type: "number", description: "Highest price in rupees" },
        newOnly: { type: "boolean", description: "Only pieces marked new" },
      },
    },
  },
  {
    name: "get_product",
    description: "Get the full details of one product by its slug (from search_products).",
    parametersJsonSchema: {
      type: "object",
      properties: { slug: { type: "string" } },
      required: ["slug"],
    },
  },
  {
    name: "recommend_size",
    description:
      "Work out the shopper's Cherié size (S, M, L or XL) from the size chart. Needs both measurements and both fit answers; ask for any that are missing first. Never guess a size yourself.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        unit: { type: "string", enum: ["cm", "in"] },
        underbust: { type: "number", description: "Measured snugly around the ribcage, just under the bust" },
        bust: { type: "number", description: "Measured loosely around the fullest part of the bust" },
        bandRidesUp: { type: "string", enum: ANSWERS, description: "Does her bra band ride up at the back?" },
        strapsDigIn: { type: "string", enum: ANSWERS, description: "Do her straps dig in by evening?" },
      },
      required: ["unit", "underbust", "bust", "bandRidesUp", "strapsDigIn"],
    },
  },
  {
    name: "fabric_facts",
    description:
      "Cherié's approved facts about the seaweed-based fabric: how it's made, how it feels, what we do and don't claim, composition, and care. Use it for ANY fabric, material or washing question.",
    parametersJsonSchema: {
      type: "object",
      properties: { topic: { type: "string", enum: [...FABRIC_TOPICS, "all"] } },
    },
  },
  {
    name: "store_info",
    description:
      "General store facts: FAQ, the size chart in cm, whether you can buy yet, delivery and returns, and the site's pages.",
    parametersJsonSchema: { type: "object", properties: {} },
  },
  {
    name: "show_waitlist_form",
    description:
      "Show a small waitlist sign-up form in the chat. Use it when the shopper wants to buy, be told about the launch, or join the waitlist.",
    parametersJsonSchema: { type: "object", properties: {} },
  },
];
