import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";
import { REPLY_WITHIN } from "../../lib/contact";

export const metadata: Metadata = { title: "Contact" };

type Props = { searchParams: Promise<{ note?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  // A product page can open this form with a waitlist note already written.
  const { note } = await searchParams;
  const initialMessage = typeof note === "string" ? note : "";

  return (
    <main className="page">
      <header className="fade">
        <span className="label">{initialMessage ? "Join the waitlist" : "Contact"}</span>
        <h1>Write to us</h1>
        <p className="intro">
          A question about fit, sizing or the first drop? Send us a note, and we&apos;ll reply within {REPLY_WITHIN}.
        </p>
      </header>
      <ContactForm initialMessage={initialMessage} />
    </main>
  );
}
