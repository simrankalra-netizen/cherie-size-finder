import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Sacramento } from "next/font/google";
import ChatWidget from "../components/ChatWidget";
import CherieCharacter from "../components/CherieCharacter";
import Motion from "../components/Motion";
import SiteHeader from "../components/SiteHeader";
import { HERO_VIDEO } from "../data/products";
import "./tailwind.css";
import "./globals.css";
import "./shop.css";
import "./chat.css";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"], // italic for the wordmark, like the logo
  variable: "--font-heading",
});
const body = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });
// The handwritten script from the Cherié pitch deck, for small accents.
const script = Sacramento({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: { default: "Cherié · Soft lingerie made with seaweed-based fibre", template: "%s · Cherié" },
  description:
    "Cherié makes soft, wire-free lingerie with seaweed-based fibre, sized with care. Find your size in a minute.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${script.variable}`}>
      <body>
        <Motion />
        <SiteHeader />

        {children}

        <footer className="site-footer">
          <div className="wrap-wide footer-grid">
            <div className="footer-brand">
              <CherieCharacter size={56} disc className="footer-character" />
              <div>
                <Link href="/" className="wordmark">
                  Cherié
                </Link>
                <p className="footer-line">Soft, wire-free lingerie made with seaweed-based fibre, sized with care.</p>
              </div>
            </div>
            <nav className="footer-col" aria-label="Shop">
              <span className="label">Shop</span>
              <Link href="/shop">Shop all</Link>
              <Link href="/rail">The rail</Link>
              <Link href="/shop?c=bras">Bras</Link>
              <Link href="/shop?c=briefs">Briefs</Link>
              <Link href="/shop?c=sets">Sets</Link>
              <Link href="/shop?c=lounge">Lounge</Link>
            </nav>
            <nav className="footer-col" aria-label="Cherié">
              <span className="label">Cherié</span>
              <Link href="/fabric">The fabric</Link>
              <Link href="/size-finder">Find your size</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy">Privacy</Link>
            </nav>
          </div>
          <div className="wrap-wide footer-small">
            <p>© 2026 Cherié</p>
            <p>
              Demo store: product names, prices and photos are placeholders. Photos from{" "}
              <a href="https://unsplash.com" target="_blank" rel="noreferrer">
                Unsplash
              </a>
              ; video by {HERO_VIDEO.credit}.
            </p>
          </div>
        </footer>

        <ChatWidget />
      </body>
    </html>
  );
}
