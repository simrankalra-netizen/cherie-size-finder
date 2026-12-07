// Plain code that checks every chat reply before the shopper sees it, plus the
// rules for what the browser may send. Kept apart from the route so it can be tested.

import { z } from "zod";
import type { ChatAction, ProductSummary } from "./chat-tools";

// Words Cherié never uses, even in passing. Lowercase; matched anywhere.
// (Words like "skin" or "vitamins" are allowed here, because the assistant has
// to be able to say "we don't claim that" when someone asks.)
export const CHAT_BANNED = [
  "eco-friendly",
  "eco friendly",
  "sustainab", // sustainable, sustainably, sustainability
  "biodegradable",
  "compostable",
  "carbon neutral",
  "carbon-neutral",
  "plastic-free",
  "plastic free",
  "non-toxic",
  "hypoallergenic",
  "antibacterial",
  "anti-bacterial",
  "nourish",
  "detox",
];

export const SAFE_FALLBACK =
  "I'd rather not answer that one loosely. Everything we can say about the fabric is on the fabric page: /fabric";

export const UNAVAILABLE =
  "Sorry, I can't answer just now. You can browse /shop, find your size at /size-finder, or write to us at /contact.";

/** Tidies a reply and returns it, or the safe fallback if it breaks a copy rule. */
export function checkReply(text: string): { ok: boolean; text: string; banned?: string } {
  const tidy = text
    .replace(/\*\*(.+?)\*\*/g, "$1") // no markdown bold
    .replace(/^#+\s*/gm, "") // no markdown headings
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1 ($2)") // markdown links → "text (/path)"
    .replace(/\bCherie\b/g, "Cherié") // the brand name always carries its accent
    .replace(/\bCHERIE\b/g, "CHERIÉ")
    .trim();
  if (!tidy) return { ok: false, text: UNAVAILABLE };
  const lower = tidy.toLowerCase();
  const banned = CHAT_BANNED.find((w) => lower.includes(w));
  if (banned) return { ok: false, text: SAFE_FALLBACK, banned };
  return { ok: true, text: tidy };
}

export const CHAT_LIMITS = { messageChars: 600, messages: 24 } as const;

/** What the browser sends: the conversation so far, ending with the shopper's new message. */
export const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(CHAT_LIMITS.messages)
    .refine((m) => m.at(-1)?.role === "user", "The last message must be the shopper's.")
    .refine(
      (m) => m.filter((x) => x.role === "user").every((x) => x.text.length <= CHAT_LIMITS.messageChars),
      "Message too long.",
    ),
});

export type ChatMessage = z.infer<typeof ChatRequestSchema>["messages"][number];

/** What the server sends back for each message. */
export type ChatResponse = {
  reply: string;
  products: ProductSummary[];
  actions: ChatAction[];
};
