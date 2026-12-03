// Plain code shared by the contact form (browser) and the server route.
// The server ALWAYS runs these checks again: the browser checks are only a
// convenience, because anyone can send a request without using the form.

import { z } from "zod";

/** How soon we promise to reply. Change it here and it changes everywhere. */
export const REPLY_WITHIN = "2 working days";

export const LIMITS = { name: 100, email: 254, phone: 30, message: 2000 } as const;

/** The hidden spam-trap field. People never see it; bots tend to fill it in. */
export const HONEYPOT_FIELD = "company_website";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{6,30}$/;

export const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell us your name.")
    .max(LIMITS.name, `Please keep your name under ${LIMITS.name} characters.`)
    .refine((v) => !/[\r\n]/.test(v), "Please write your name on one line."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please add your email, so we can reply.")
    .max(LIMITS.email, "That email address is too long. Could you check it?")
    .refine((v) => EMAIL_RE.test(v), "That email doesn't look quite right. Could you check it?"),
  phone: z
    .string()
    .trim()
    .max(LIMITS.phone, "That phone number is too long. Could you check it?")
    .refine((v) => v === "" || PHONE_RE.test(v), "That phone number doesn't look quite right. Numbers only, please.")
    .transform((v) => (v === "" ? null : v)),
  message: z
    .string()
    .trim()
    .min(2, "Please write us a short message.")
    .max(LIMITS.message, `Please keep your message under ${LIMITS.message} characters.`),
  consent: z.boolean().refine((v) => v === true, "Please tick the box so we can store your details and reply."),
});

export type ContactInput = z.input<typeof ContactSchema>;
export type ContactData = z.output<typeof ContactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

/** Checks a submission. Returns clean data, or one friendly message per field. */
export function validateContact(
  input: unknown,
): { ok: true; data: ContactData } | { ok: false; fieldErrors: FieldErrors } {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const shaped = {
    name: typeof raw.name === "string" ? raw.name : "",
    email: typeof raw.email === "string" ? raw.email : "",
    phone: typeof raw.phone === "string" ? raw.phone : "",
    message: typeof raw.message === "string" ? raw.message : "",
    consent: raw.consent === true,
  };
  const parsed = ContactSchema.safeParse(shaped);
  if (parsed.success) return { ok: true, data: parsed.data };

  const fieldErrors: FieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as ContactField;
    if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return { ok: false, fieldErrors };
}

/** What the server sends back to the form. */
export type ContactResponse = { ok: true } | { ok: false; message: string; fieldErrors?: FieldErrors };

export const MESSAGES = {
  checkFields: "Please check the highlighted fields.",
  saveFailed:
    "Sorry, we couldn't save your message just now, so it hasn't been sent. Please try again in a few minutes.",
  generic: "Sorry, something went wrong and your message wasn't sent. Please try again in a moment.",
  tooMany: "You've sent a few messages in a short time. Please wait a few minutes before sending another.",
  network: "We couldn't reach our server, so your message wasn't sent. Please check your connection and try again.",
} as const;
