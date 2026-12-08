"use client";

// The "Ask Cherié" chat assistant: a round button in the bottom-right corner
// that opens a small chat panel (full screen on phones). The AI runs on the
// server (app/api/chat); this file only draws the chat and sends messages.
// The conversation is kept in this browser tab only (sessionStorage), and is
// never saved on our side.

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import CherieCharacter, { Sparkle } from "./CherieCharacter";
import { photo } from "../data/products";
import { CHAT_LIMITS, UNAVAILABLE, type ChatResponse } from "../lib/chat-guard";
import type { ChatAction, ProductSummary } from "../lib/chat-tools";
import { HONEYPOT_FIELD, type ContactResponse } from "../lib/contact";

type Message = {
  role: "user" | "assistant";
  text: string;
  products?: ProductSummary[];
  actions?: ChatAction[];
};

const STORAGE_KEY = "cherie-chat";
const GREETING: Message = {
  role: "assistant",
  text: "Hi, I'm Cherié. How can I help you today? I can help you find your size, tell you about our seaweed-based fabric, or help you choose a piece.",
};

// The little speech bubble the character says on a first visit.
const INTRO = "Hi, I'm Cherié. How can I help you?";
const INTRO_KEY = "cherie-intro-seen";
const INTRO_DELAY_MS = 1500;
const INTRO_SHOW_MS = 12000;
const TYPE_MS = 45; // per letter
const STARTERS = ["Help me find my size", "What is seaweed fibre?", "Show me the bralettes", "When can I buy?"];

// Site paths in a reply become links.
const PATH_RE = /(\/(?:shop|size-finder|fabric|contact|privacy|rail)(?:\/[a-z0-9-]+)?(?:\?[\w=&%-]+)?)/g;

function ReplyText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <p key={i}>
          {line.split(PATH_RE).map((part, j) =>
            j % 2 === 1 ? (
              <Link key={j} href={part} onClick={onNavigate}>
                {part}
              </Link>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </>
  );
}

function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: "",
          message: "I'd like to join the Cherié waitlist. (Sent from the chat assistant.)",
          consent,
          [HONEYPOT_FIELD]: "",
        }),
      });
      const data = (await res.json()) as ContactResponse;
      if (data.ok) return setState("done");
      const firstFieldError = data.fieldErrors ? Object.values(data.fieldErrors)[0] : undefined;
      setError(firstFieldError ?? data.message);
    } catch {
      setError("Sorry, that didn't send. Please try again in a moment.");
    }
    setState("idle");
  }

  if (state === "done") {
    return <p className="chat-form-done">You&apos;re on the waitlist. We&apos;ll write to you first when the drop opens.</p>;
  }

  return (
    <form className="chat-form" onSubmit={submit}>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} autoComplete="name" />
      </label>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          maxLength={254}
          autoComplete="email"
        />
      </label>
      <label className="chat-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>
          Cherié may store my name and email to tell me about the launch. See our <Link href="/privacy">privacy note</Link>.
        </span>
      </label>
      {error && (
        <p className="chat-form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="chat-send-pill" disabled={state === "sending"}>
        {state === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
    </form>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [intro, setIntro] = useState(false); // the speech bubble is showing
  const [typed, setTyped] = useState(0); // how many letters of INTRO are showing
  const [hovered, setHovered] = useState(false);

  // First visit in this tab: say hello once, then tuck the bubble away.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      /* storage blocked: say hello anyway */
    }
    if (seen) {
      setTyped(INTRO.length);
      return;
    }
    const show = setTimeout(() => {
      setIntro(true);
      try {
        sessionStorage.setItem(INTRO_KEY, "1"); // only once she has actually said hello
      } catch {
        /* ignore */
      }
    }, INTRO_DELAY_MS);
    const hide = setTimeout(() => setIntro(false), INTRO_DELAY_MS + INTRO_SHOW_MS);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  // Type the hello out letter by letter (all at once if motion is reduced).
  useEffect(() => {
    if (!intro || typed >= INTRO.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setTyped(INTRO.length);
    const t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => clearTimeout(t);
  }, [intro, typed]);

  // Restore this tab's conversation.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {
      /* ignore a damaged copy */
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* storage full or blocked: the chat still works */
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, waiting]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  async function send(text: string) {
    const clean = text.trim().slice(0, CHAT_LIMITS.messageChars);
    if (!clean || waiting) return;
    const next: Message[] = [...messages, { role: "user", text: clean }];
    setMessages(next);
    setDraft("");
    setWaiting(true);

    // Send the recent conversation (not the greeting), within the server's limit.
    const history = next
      .filter((m) => m !== GREETING && m.text !== GREETING.text)
      .slice(-CHAT_LIMITS.messages)
      .map(({ role, text }) => ({ role, text }));
    while (history.length && history[0].role !== "user") history.shift();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = (await res.json()) as ChatResponse;
      setMessages((m) => [...m, { role: "assistant", text: data.reply, products: data.products, actions: data.actions }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: UNAVAILABLE }]);
    }
    setWaiting(false);
  }

  function restart() {
    setMessages([GREETING]);
    inputRef.current?.focus();
  }

  const showStarters = messages.length === 1 && !waiting;
  const bubble = !open && (intro || hovered);

  function openChat() {
    setIntro(false);
    setOpen(true);
  }

  return (
    <>
      <div
        className={`chat-mascot${open ? " is-open" : ""}${bubble ? " is-talking" : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {bubble && (
          <div className="chat-intro">
            <button type="button" className="chat-intro-text" onClick={openChat} tabIndex={-1}>
              {/* The full line, invisible, keeps the bubble its final size while it types. */}
              <span className="chat-intro-ghost" aria-hidden>
                {INTRO}
              </span>
              <span className="chat-intro-typed" aria-hidden>
                {INTRO.slice(0, Math.max(typed, hovered ? INTRO.length : 0))}
                {intro && typed < INTRO.length && <span className="chat-caret" />}
              </span>
            </button>
            {intro && (
              <button type="button" className="chat-intro-close" aria-label="Hide the greeting" onClick={() => setIntro(false)}>
                ×
              </button>
            )}
          </div>
        )}
        {bubble && (
          <span className="chat-sparkles" aria-hidden>
            <Sparkle size={14} className="sparkle" style={{ left: -6, top: 4 }} />
            <Sparkle size={10} className="sparkle" style={{ right: -4, top: -8, ["--delay" as string]: "0.8s" }} />
            <Sparkle size={12} className="sparkle" style={{ left: 2, bottom: -2, ["--delay" as string]: "1.6s" }} />
          </span>
        )}
        <span className="chat-shadow" aria-hidden />
        <button
          ref={buttonRef}
          type="button"
          className={`chat-launcher${open ? " is-open" : ""}`}
          aria-label={open ? "Close the Cherié assistant" : `${INTRO} Open the chat assistant`}
          aria-expanded={open}
          aria-controls="cherie-chat"
          onClick={() => (open ? close() : openChat())}
        >
          {open ? (
            <span aria-hidden className="chat-launcher-x">
              ×
            </span>
          ) : (
            <CherieCharacter size={46} />
          )}
        </button>
      </div>

      {open && (
        <section id="cherie-chat" className="chat-panel" role="dialog" aria-label="Ask Cherié">
          <header className="chat-head">
            <CherieCharacter size={34} disc />
            <div>
              <strong>Ask Cherié</strong>
              <span>An AI assistant. It can make mistakes.</span>
            </div>
            <button type="button" className="chat-text-button" onClick={restart}>
              New chat
            </button>
            <button type="button" className="chat-close" aria-label="Close the chat" onClick={close}>
              ×
            </button>
          </header>

          <div className="chat-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-${m.role}`}>
                <div className="chat-bubble">
                  {m.role === "assistant" ? <ReplyText text={m.text} onNavigate={close} /> : <p>{m.text}</p>}
                </div>
                {m.products && m.products.length > 0 && (
                  <ul className="chat-products">
                    {m.products.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/shop/${p.slug}`} onClick={close}>
                          <img src={photo(p.image, 240)} alt="" loading="lazy" />
                          <span className="chat-product-name">{p.name}</span>
                          <span className="chat-product-type">{p.type}</span>
                          <span className="chat-product-price">{p.price}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {m.actions?.includes("waitlist-form") && <WaitlistForm />}
                {m.actions?.includes("size-finder-link") && (
                  <Link href="/size-finder" className="chat-chip" onClick={close}>
                    Open the size finder
                  </Link>
                )}
              </div>
            ))}
            {waiting && (
              <div className="chat-msg chat-assistant">
                <div className="chat-bubble chat-typing" aria-label="Cherié is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            {showStarters && (
              <div className="chat-starters">
                {STARTERS.map((s) => (
                  <button key={s} type="button" className="chat-chip" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              maxLength={CHAT_LIMITS.messageChars}
              placeholder="Ask about sizes, fabric or pieces…"
              aria-label="Your message"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(draft);
                }
              }}
            />
            <button type="submit" className="chat-send" disabled={!draft.trim() || waiting} aria-label="Send">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
          <p className="chat-foot">Demo store. Please don&apos;t share personal details in the chat.</p>
        </section>
      )}
    </>
  );
}
