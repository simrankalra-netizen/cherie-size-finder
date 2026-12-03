// The two emails sent after a message is saved. Plain code, no AI.
// Everything the visitor typed is escaped before it goes into HTML, so a
// message containing <tags> shows as text and can't change the email.

import { REPLY_WITHIN, type ContactData } from "./contact";

const CREAM = "#EFEAE3";
const CHERRY = "#5E0B15";
const PAPER = "#F7F2EC";
const INK = "#3A2A2C";
const LINE = "#E6D5BD";

export type Email = { subject: string; html: string; text: string };

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();
const firstName = (name: string) => oneLine(name).split(/\s+/)[0] || oneLine(name);
const multiline = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/** Email 1: tells the website owner about the new message. */
export function ownerNotification(data: ContactData, meta: { id: string; createdAt: string; consentAt: string }): Email {
  const rows: [string, string][] = [
    ["Name", escapeHtml(data.name)],
    ["Email", `<a href="mailto:${escapeHtml(data.email)}" style="color:${CHERRY}">${escapeHtml(data.email)}</a>`],
    ["Phone", data.phone ? escapeHtml(data.phone) : "Not given"],
    ["Message", multiline(data.message)],
    ["Consent", `Yes, given ${escapeHtml(formatTime(meta.consentAt))} IST`],
    ["Received", `${escapeHtml(formatTime(meta.createdAt))} IST`],
    ["Submission ID", escapeHtml(meta.id)],
  ];

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:${CREAM};font-family:Arial,Helvetica,sans-serif;color:${INK}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:${PAPER};border:1px solid ${LINE};border-radius:6px">
    <tr><td style="padding:28px 28px 8px">
      <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${CHERRY}">Cherié website · contact form</p>
      <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-size:24px;color:${CHERRY}">New message from ${escapeHtml(oneLine(data.name))}</h1>
    </td></tr>
    <tr><td style="padding:16px 28px 28px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
        ${rows
          .map(
            ([label, value]) => `<tr>
          <td style="padding:10px 12px 10px 0;border-top:1px solid ${LINE};vertical-align:top;width:120px;color:${CHERRY};font-weight:bold">${label}</td>
          <td style="padding:10px 0;border-top:1px solid ${LINE};vertical-align:top">${value}</td>
        </tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 0;font-size:13px;color:#6F5F60">Reply to this email to answer ${escapeHtml(firstName(data.name))} directly.</p>
    </td></tr>
  </table>
</body></html>`;

  const text = [
    `New message from ${oneLine(data.name)} (Cherié website contact form)`,
    "",
    `Name: ${oneLine(data.name)}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone ?? "Not given"}`,
    `Consent: Yes, given ${formatTime(meta.consentAt)} IST`,
    `Received: ${formatTime(meta.createdAt)} IST`,
    `Submission ID: ${meta.id}`,
    "",
    "Message:",
    data.message,
    "",
    `Reply to this email to answer ${firstName(data.name)} directly.`,
  ].join("\n");

  return { subject: `New message from ${oneLine(data.name)}`, html, text };
}

/** Email 2: a warm, short acknowledgement to the person who wrote to us. */
export function visitorAcknowledgement(data: ContactData): Email {
  const name = escapeHtml(firstName(data.name));

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:${CREAM};font-family:Arial,Helvetica,sans-serif;color:${INK}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto">
    <tr><td style="padding:8px 0 20px;text-align:center">
      <span style="font-family:Georgia,serif;font-style:italic;font-size:30px;color:${CHERRY}">Cherié</span>
    </td></tr>
    <tr><td style="background:${PAPER};border:1px solid ${LINE};border-radius:6px;padding:32px 28px">
      <h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:26px;font-weight:normal;color:${CHERRY}">Thank you, ${name}.</h1>
      <p style="margin:0 0 14px;font-size:16px;line-height:1.6">We've got your message, and it's safely with us.</p>
      <p style="margin:0 0 14px;font-size:16px;line-height:1.6">Someone from Cherié will reply within ${REPLY_WITHIN}. There's nothing else you need to do in the meantime.</p>
      <p style="margin:24px 0 6px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${CHERRY}">Your message</p>
      <p style="margin:0;padding:14px 16px;background:${CREAM};border-left:2px solid ${CHERRY};font-size:15px;line-height:1.6">${multiline(data.message)}</p>
      <p style="margin:24px 0 0;font-size:16px;line-height:1.6">Warmly,<br><span style="font-family:Georgia,serif;font-style:italic;color:${CHERRY}">Cherié</span></p>
    </td></tr>
    <tr><td style="padding:18px 8px 0;text-align:center;font-size:12px;line-height:1.5;color:#6F5F60">
      You're receiving this because you wrote to us through the Cherié website.
    </td></tr>
  </table>
</body></html>`;

  const text = [
    `Thank you, ${firstName(data.name)}.`,
    "",
    "We've got your message, and it's safely with us.",
    `Someone from Cherié will reply within ${REPLY_WITHIN}. There's nothing else you need to do in the meantime.`,
    "",
    "Your message:",
    data.message,
    "",
    "Warmly,",
    "Cherié",
    "",
    "You're receiving this because you wrote to us through the Cherié website.",
  ].join("\n");

  return { subject: "We've got your message — Cherié", html, text };
}
