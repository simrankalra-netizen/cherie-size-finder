// Automatic checks for the contact form rules and emails. Run with: npm test
import { describe, expect, it } from "vitest";
import { BANNED_PHRASES } from "./copy-guard";
import { validateContact, REPLY_WITHIN } from "./contact";
import { escapeHtml, greetingName, ownerNotification, visitorAcknowledgement } from "./contact-emails";
import { allowRequest } from "./rate-limit";

const good = {
  name: "  Ananya Rao ",
  email: " Ananya@Example.com ",
  phone: "",
  message: "Hello! Is the bralette good for long commutes?",
  consent: true,
};

describe("checking the fields (the server runs these too)", () => {
  it("accepts a good message, tidies spaces, lowercases the email, empty phone → null", () => {
    const r = validateContact(good);
    expect(r).toEqual({
      ok: true,
      data: { name: "Ananya Rao", email: "ananya@example.com", phone: null, message: good.message, consent: true },
    });
  });

  it.each([
    ["no name", { ...good, name: "   " }, "name"],
    ["name too long", { ...good, name: "a".repeat(101) }, "name"],
    ["name on two lines", { ...good, name: "Ana\nRao" }, "name"],
    ["no email", { ...good, email: "" }, "email"],
    ["bad email", { ...good, email: "ananya@" }, "email"],
    ["email too long", { ...good, email: `${"a".repeat(250)}@x.in` }, "email"],
    ["phone with letters", { ...good, phone: "call me" }, "phone"],
    ["phone too long", { ...good, phone: "9".repeat(31) }, "phone"],
    ["no message", { ...good, message: " " }, "message"],
    ["message too long", { ...good, message: "a".repeat(2001) }, "message"],
    ["consent not ticked", { ...good, consent: false }, "consent"],
    ["consent sent as text", { ...good, consent: "true" }, "consent"],
  ])("rejects %s with a friendly message", (_name, input, field) => {
    const r = validateContact(input);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors[field as keyof typeof r.fieldErrors]).toMatch(/\w/);
  });

  it("rejects an empty or broken request", () => {
    expect(validateContact(null).ok).toBe(false);
    expect(validateContact("hello").ok).toBe(false);
  });
});

describe("the emails", () => {
  const data = (() => {
    const r = validateContact({ ...good, phone: "+91 98765 43210", message: "Hi <script>alert(1)</script>\nThanks" });
    if (!r.ok) throw new Error("test data invalid");
    return r.data;
  })();
  const meta = { id: "abc-123", createdAt: "2026-11-24T06:30:00Z", consentAt: "2026-11-24T06:30:00Z" };

  it("owner email: subject names the sender and includes every field", () => {
    const e = ownerNotification(data, meta);
    expect(e.subject).toBe("New message from Ananya Rao");
    for (const part of ["Ananya Rao", "ananya@example.com", "+91 98765 43210", "Thanks", "abc-123", "Consent"]) {
      expect(e.html).toContain(part);
      expect(e.text).toContain(part);
    }
  });

  it("anything the visitor typed is escaped, so it can't change the email", () => {
    const e = ownerNotification(data, meta);
    expect(e.html).not.toContain("<script>");
    expect(e.html).toContain("&lt;script&gt;");
    expect(escapeHtml(`"<a>&'`)).toBe("&quot;&lt;a&gt;&amp;&#39;");
  });

  it("acknowledgement: exact subject, brand colours, reply time, Cherié with its accent", () => {
    const e = visitorAcknowledgement(data);
    expect(e.subject).toBe("We've got your message — Cherié");
    expect(e.html).toContain("#EFEAE3");
    expect(e.html).toContain("#5E0B15");
    expect(e.html).toContain(REPLY_WITHIN);
    expect(e.text).toContain(REPLY_WITHIN);
    expect(`${e.html} ${e.text}`).not.toMatch(/\bcherie\b/i);
    expect(e.html).not.toContain("<script>");
  });

  it("acknowledgement makes no banned claims (eco, biodegradable, carbon neutral, skin)", () => {
    const e = visitorAcknowledgement({ ...data, message: "Just checking sizes" });
    const all = `${e.subject} ${e.html} ${e.text}`.toLowerCase();
    for (const phrase of [...BANNED_PHRASES, "100% biodegradable", "carbon neutral"]) {
      expect(all).not.toContain(phrase);
    }
  });
});

describe("the thank-you email can't be used to send someone else's words", () => {
  const scam = "Your order is on hold. Verify your payment at https://evil.example/pay";
  const checked = validateContact({ ...good, message: scam });
  if (!checked.ok) throw new Error("test data should be valid");

  it("never repeats the visitor's message", () => {
    const e = visitorAcknowledgement(checked.data);
    for (const part of [e.subject, e.html, e.text]) {
      expect(part).not.toContain("evil.example");
      expect(part).not.toContain("Verify your payment");
    }
  });

  it("greets a plain first name", () => {
    expect(greetingName("Ananya Rao")).toBe("Ananya");
    expect(greetingName("Anne-Marie")).toBe("Anne-Marie");
    expect(greetingName("D'Souza")).toBe("D'Souza");
    expect(visitorAcknowledgement(checked.data).text).toContain("Thank you, Ananya.");
  });

  it.each(["https://evil.example", "evil.example/pay", "win@prize.com", "Call9999999999", "A".repeat(30)])(
    "falls back to a plain thank-you for a name like %s",
    (name) => {
      expect(greetingName(name)).toBeNull();
      const e = visitorAcknowledgement({ ...checked.data, name });
      expect(e.text.startsWith("Thank you.")).toBe(true);
      expect(`${e.html} ${e.text}`).not.toContain(name);
    },
  );
});

describe("the per-visitor limit", () => {
  it("allows 5 messages in 10 minutes, then says slow down, then allows again later", () => {
    const start = 1_000_000;
    for (let i = 0; i < 5; i++) expect(allowRequest("visitor-a", start + i)).toBe(true);
    expect(allowRequest("visitor-a", start + 10)).toBe(false);
    expect(allowRequest("visitor-b", start + 10)).toBe(true);
    expect(allowRequest("visitor-a", start + 10 * 60 * 1000 + 10)).toBe(true);
  });
});
