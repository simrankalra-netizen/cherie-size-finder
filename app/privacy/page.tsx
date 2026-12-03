// A plain-language privacy page. It describes what this website actually does.
// It is a starting draft, not legal advice: review it before launch.

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main className="page page-wide">
      <header className="fade">
        <span className="label">Privacy Policy</span>
        <h1>Your details, handled with care</h1>
        <p className="intro">Last updated: 24 November 2026</p>
      </header>

      <article className="card prose fade">
        <h2>When you write to us</h2>
        <p>
          If you use our <Link href="/contact">contact form</Link>, we keep your name, email address, phone number (if
          you give it), your message, and the time you agreed to us storing them.
        </p>
        <p>We use these details only to read your message and reply to you. We don&apos;t sell them or use them for adverts.</p>

        <h2>Where your details are kept</h2>
        <p>
          Your message is stored in our database, run for us by Supabase. We send two emails when you write to us, one
          to our team and a short confirmation to you, using Resend, an email service. The website itself is hosted by
          Vercel.
        </p>

        <h2>How long we keep them</h2>
        <p>
          We keep your message for as long as we need it to reply and follow up with you. You can ask us to delete it at
          any time.
        </p>

        <h2>The size finder</h2>
        <p>
          The measurements you type into the size finder stay on your screen and are never saved. To write your fit
          note, we send only your recommended size and your two fit answers to Google&apos;s Gemini AI service, never your
          measurements.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete the details you&apos;ve sent us. Just reply to any email from us, or
          write to us through the <Link href="/contact">contact form</Link>.
        </p>
      </article>
    </main>
  );
}
