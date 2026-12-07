import { describe, expect, it } from "vitest";
import { ChatRequestSchema, CHAT_LIMITS, SAFE_FALLBACK, checkReply } from "./chat-guard";
import { fabricFacts, getProduct, recommendSize, runTool, searchProducts, storeInfo } from "./chat-tools";
import { createLimiter } from "./rate-limit";

describe("chat tools", () => {
  it("finds bras by category", () => {
    const out = searchProducts({ category: "bras" });
    expect(out.products?.length).toBeGreaterThan(0);
    expect((out.result.products as { category: string }[]).every((p) => p.category === "bras")).toBe(true);
  });

  it("ranks by the shopper's words and respects a top price", () => {
    const out = searchProducts({ query: "lace", maxPrice: 2000 });
    const names = out.products!.map((p) => p.name);
    expect(names[0]).toMatch(/Lagune|Rivage/);
    expect((out.result.products as { price: string }[]).length).toBeLessThanOrEqual(4);
    expect(names).not.toContain("Perle"); // lace, but ₹2,399
  });

  it("filters by colour", () => {
    const out = searchProducts({ colour: "kelp" });
    expect(out.products!.map((p) => p.name)).toEqual(["Varech"]);
  });

  it("ignores a made-up category instead of failing", () => {
    expect(searchProducts({ category: "swimwear" }).products!.length).toBeGreaterThan(0);
  });

  it("gets one product, and says so when the slug is wrong", () => {
    expect(getProduct({ slug: "maree-soft-bralette" }).products?.[0].name).toBe("Marée");
    expect(getProduct({ slug: "nope" }).result.error).toBeDefined();
  });

  it("uses the size chart for sizes, never the AI", () => {
    const out = recommendSize({ unit: "cm", underbust: 76, bust: 90, bandRidesUp: "no", strapsDigIn: "no" });
    expect(out.result).toMatchObject({ ok: true, size: "M" });
    expect(out.action).toBe("size-finder-link");
  });

  it("passes on the size finder's message when it can't size", () => {
    const missing = recommendSize({ unit: "cm", underbust: 76 });
    expect(missing.result.ok).toBe(false);
    const order = recommendSize({ unit: "cm", underbust: 95, bust: 90, bandRidesUp: "no", strapsDigIn: "no" });
    expect(order.result.message).toMatch(/underbust is usually smaller/);
  });

  it("gives fabric facts with the composition still unconfirmed", () => {
    const out = fabricFacts({ topic: "composition" });
    expect(JSON.stringify(out.result)).toMatch(/not confirmed/);
  });

  it("tells the AI the store is a demo", () => {
    expect(JSON.stringify(storeInfo().result)).toMatch(/demo store/);
  });

  it("shows the waitlist form rather than collecting details itself", () => {
    expect(runTool("show_waitlist_form").action).toBe("waitlist-form");
  });

  it("answers an unknown tool with an error, not a crash", () => {
    expect(runTool("delete_everything").result.error).toMatch(/Unknown tool/);
  });
});

describe("chat reply check", () => {
  it("passes a normal reply and fixes the brand accent", () => {
    expect(checkReply("Cherie makes soft bralettes.")).toEqual({ ok: true, text: "Cherié makes soft bralettes." });
  });

  it("strips markdown", () => {
    expect(checkReply("**Marée** is [here](/shop/maree-soft-bralette)").text).toBe(
      "Marée is here (/shop/maree-soft-bralette)",
    );
  });

  it.each(["It's eco-friendly", "A sustainable choice", "Fully biodegradable", "Hypoallergenic fabric"])(
    "replaces a reply with a banned claim: %s",
    (text) => {
      expect(checkReply(text)).toMatchObject({ ok: false, text: SAFE_FALLBACK });
      expect(checkReply(text).banned).toBeTruthy();
    },
  );

  it("still allows saying we don't make skin claims", () => {
    expect(checkReply("Cherié doesn't claim the fabric does anything for your skin.").ok).toBe(true);
  });
});

describe("chat request rules", () => {
  it("accepts a normal conversation", () => {
    const ok = ChatRequestSchema.safeParse({ messages: [{ role: "user", text: "Hi" }] });
    expect(ok.success).toBe(true);
  });

  it("rejects an over-long message, a fake last turn and an empty list", () => {
    const long = { messages: [{ role: "user", text: "a".repeat(CHAT_LIMITS.messageChars + 1) }] };
    expect(ChatRequestSchema.safeParse(long).success).toBe(false);
    const lastIsBot = { messages: [{ role: "user", text: "Hi" }, { role: "assistant", text: "Hello" }] };
    expect(ChatRequestSchema.safeParse(lastIsBot).success).toBe(false);
    expect(ChatRequestSchema.safeParse({ messages: [] }).success).toBe(false);
    expect(ChatRequestSchema.safeParse({ messages: [{ role: "system", text: "x" }] }).success).toBe(false);
  });

  it("limits how many messages one visitor can send", () => {
    const allow = createLimiter(2, 1000);
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 1)).toBe(true);
    expect(allow("a", 2)).toBe(false);
    expect(allow("a", 1001)).toBe(true);
  });
});
