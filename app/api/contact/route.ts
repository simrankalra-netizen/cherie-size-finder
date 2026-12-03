// The contact form's server route. It runs only on the server, so the
// Supabase secret key and the Resend key never reach the visitor's browser.
//
// Order of steps:
//   1. Read the request.  2. Spam trap.  3. Per-visitor limit.
//   4. Check every field.  5. Per-email limit.  6. SAVE the row.
//   7. Only after a successful save: send both emails.
// The visitor sees success ONLY if step 6 worked. If an email fails, the
// visitor still sees success (their message is saved), and we log the error.

import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { HONEYPOT_FIELD, MESSAGES, validateContact, type ContactResponse } from "../../../lib/contact";
import { ownerNotification, visitorAcknowledgement } from "../../../lib/contact-emails";
import { allowRequest, EMAIL_LIMIT } from "../../../lib/rate-limit";

export const runtime = "nodejs";

const TABLE = "contact_submissions";

function reply(body: ContactResponse, status: number): Response {
  return Response.json(body, { status });
}

function visitorKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request): Promise<Response> {
  // 1. Read the request.
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    body = typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return reply({ ok: false, message: MESSAGES.generic }, 400);
  }

  // 2. Spam trap: a real person never sees or fills in this field.
  const trap = body[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    console.warn("[contact] Spam trap filled in; message not saved.");
    return reply({ ok: false, message: MESSAGES.generic }, 400);
  }

  // 3. Per-visitor limit (basic, in this server's memory).
  if (!allowRequest(visitorKey(request))) {
    return reply({ ok: false, message: MESSAGES.tooMany }, 429);
  }

  // 4. Check every field again on the server.
  const checked = validateContact(body);
  if (!checked.ok) {
    return reply({ ok: false, message: MESSAGES.checkFields, fieldErrors: checked.fieldErrors }, 400);
  }
  const data = checked.data;

  // Settings from .env.local (or Vercel). Never NEXT_PUBLIC_, so they stay on the server.
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecret = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !supabaseSecret) {
    console.error("[contact] SUPABASE_URL or SUPABASE_SECRET_KEY is missing, so the message can't be saved.");
    return reply({ ok: false, message: MESSAGES.saveFailed }, 500);
  }

  const supabase = createClient(supabaseUrl, supabaseSecret, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  // 5. Per-email limit, checked in the database so it works on every server copy.
  const since = new Date(Date.now() - EMAIL_LIMIT.windowMinutes * 60 * 1000).toISOString();
  const { count, error: countError } = await supabase
    .from(TABLE)
    .select("id", { count: "exact", head: true })
    .eq("email", data.email)
    .gte("created_at", since);
  if (countError) {
    console.error("[contact] Couldn't check recent messages for this email:", countError.message);
  } else if ((count ?? 0) >= EMAIL_LIMIT.max) {
    return reply({ ok: false, message: MESSAGES.tooMany }, 429);
  }

  // 6. Save the row. If this fails, the visitor must NOT see success.
  const consentAt = new Date().toISOString();
  const { data: saved, error: saveError } = await supabase
    .from(TABLE)
    .insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
      consent_given: true,
      consent_at: consentAt,
    })
    .select("id, created_at")
    .single();

  if (saveError || !saved) {
    console.error("[contact] Saving to Supabase failed:", saveError?.message ?? "no row returned");
    return reply({ ok: false, message: MESSAGES.saveFailed }, 500);
  }

  // 7. The message is saved. Now the emails; a failure here is logged, not shown.
  await sendEmails(data, { id: saved.id as string, createdAt: saved.created_at as string, consentAt });

  return reply({ ok: true }, 200);
}

async function sendEmails(
  data: Parameters<typeof ownerNotification>[0],
  meta: Parameters<typeof ownerNotification>[1],
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const owner = process.env.CONTACT_OWNER_EMAIL;
  if (!apiKey || !from || !owner) {
    console.error(
      `[contact] Saved submission ${meta.id}, but emails weren't sent: RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_OWNER_EMAIL is missing.`,
    );
    return;
  }

  const resend = new Resend(apiKey);
  const toOwner = ownerNotification(data, meta);
  const toVisitor = visitorAcknowledgement(data);

  const results = await Promise.allSettled([
    resend.emails.send({ from, to: owner, replyTo: data.email, ...toOwner }),
    resend.emails.send({ from, to: data.email, ...toVisitor }),
  ]);

  results.forEach((result, i) => {
    const which = i === 0 ? "owner notification" : "visitor acknowledgement";
    if (result.status === "rejected") {
      console.error(`[contact] Saved submission ${meta.id}, but the ${which} email failed:`, result.reason);
    } else if (result.value.error) {
      console.error(`[contact] Saved submission ${meta.id}, but the ${which} email failed:`, result.value.error);
    }
  });
}
