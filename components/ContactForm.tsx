"use client";

// The contact form. It checks the fields here for convenience, then sends them
// to /api/contact, where the server checks everything again and saves it.
// Success is shown ONLY when the server says the message was saved.

import { useState, type FormEvent } from "react";
import Link from "next/link";
import CherieCharacter from "./CherieCharacter";
import {
  HONEYPOT_FIELD,
  LIMITS,
  MESSAGES,
  REPLY_WITHIN,
  validateContact,
  type ContactField,
  type ContactResponse,
  type FieldErrors,
} from "../lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", email: "", phone: "", message: "", consent: false };

export default function ContactForm({ initialMessage = "" }: { initialMessage?: string }) {
  const [fields, setFields] = useState({ ...EMPTY, message: initialMessage.slice(0, LIMITS.message) });
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState("");
  const [sentName, setSentName] = useState("");

  const set = (field: ContactField, value: string | boolean) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setProblem("");

    const checked = validateContact(fields);
    if (!checked.ok) {
      setErrors(checked.fieldErrors);
      setProblem(MESSAGES.checkFields);
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrors({});
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, [HONEYPOT_FIELD]: trap }),
      });
      const result = (await response.json().catch(() => null)) as ContactResponse | null;
      if (response.ok && result?.ok === true) {
        setSentName(checked.data.name.split(/\s+/)[0]);
        setFields(EMPTY);
        setStatus("success");
        return;
      }
      setErrors(result && !result.ok ? (result.fieldErrors ?? {}) : {});
      setProblem(result && !result.ok ? result.message : MESSAGES.generic);
      setStatus("error");
    } catch {
      setProblem(MESSAGES.network);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="card contact-done fade" role="status" aria-live="polite">
        <CherieCharacter mood="happy" size={110} className="char-pop" />
        <h2>Thank you, {sentName}.</h2>
        <p>Your message is with us, and we&apos;ll reply within {REPLY_WITHIN}.</p>
        <button type="button" className="secondary-light" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </section>
    );
  }

  const sending = status === "sending";
  const fieldProps = (field: ContactField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  const errorText = (field: ContactField) =>
    errors[field] ? (
      <span className="field-error" id={`${field}-error`}>
        {errors[field]}
      </span>
    ) : null;

  return (
    <form className="card contact-form fade" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span className="label">
          Name <span className="required">(required)</span>
        </span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          maxLength={LIMITS.name}
          value={fields.name}
          onChange={(e) => set("name", e.target.value)}
          disabled={sending}
          {...fieldProps("name")}
        />
        {errorText("name")}
      </label>

      <label className="field">
        <span className="label">
          Email <span className="required">(required)</span>
        </span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          value={fields.email}
          onChange={(e) => set("email", e.target.value)}
          disabled={sending}
          {...fieldProps("email")}
        />
        {errorText("email")}
      </label>

      <label className="field">
        <span className="label">
          Phone <span className="optional">(optional)</span>
        </span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={LIMITS.phone}
          value={fields.phone}
          onChange={(e) => set("phone", e.target.value)}
          disabled={sending}
          {...fieldProps("phone")}
        />
        {errorText("phone")}
      </label>

      <label className="field">
        <span className="label">
          Message <span className="required">(required)</span>
        </span>
        <textarea
          name="message"
          rows={6}
          maxLength={LIMITS.message}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          disabled={sending}
          {...fieldProps("message")}
        />
        <span className="char-count">
          {fields.message.length} / {LIMITS.message}
        </span>
        {errorText("message")}
      </label>

      {/* Spam trap: hidden from people and screen readers; bots tend to fill it in. */}
      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input
            type="text"
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </label>
      </div>

      <div className="field">
        <label className="consent">
          <input
            type="checkbox"
            name="consent"
            checked={fields.consent}
            onChange={(e) => set("consent", e.target.checked)}
            disabled={sending}
            {...fieldProps("consent")}
          />
          <span>
            I agree to Cherié storing my details to reply to my message, as described in the{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </span>
        </label>
        {errorText("consent")}
      </div>

      {status === "error" && problem && (
        <p className="form-problem" role="alert">
          {problem}
        </p>
      )}

      <button className="primary" type="submit" disabled={sending} aria-busy={sending}>
        {sending ? (
          <>
            <span className="spinner" aria-hidden="true" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}
