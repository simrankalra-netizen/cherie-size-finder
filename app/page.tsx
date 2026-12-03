// The Cherié home page, styled after Rouje, Skims, CUUP and Agent Provocateur:
// a full-width video hero, shop-by-category tiles, a "New in" grid, an
// editorial fabric story, a fit-first size chart, a lookbook and an FAQ.
//
// ⚠️ Products, prices and photos are a DEMO (see data/products.ts).
// Copy rule: fit, softness, comfort and the seaweed-based fibre only.
// No "eco-friendly", "sustainable", "biodegradable", "carbon neutral" or skin claims.

import type { CSSProperties } from "react";
import Link from "next/link";
import GlassLinkButton from "../components/GlassLinkButton";
import HeroMonogram from "../components/HeroMonogram";
import ProductCard from "../components/ProductCard";
import { Sparkle } from "../components/CherieCharacter";
import { SIZE_CHART } from "../data/size-chart";
import { CATEGORIES, EDITORIAL, HERO_VIDEO, PRODUCTS, photo, photoSet } from "../data/products";

const RIBBON = ["Made with seaweed-based fibre", "Soft", "Wire-free", "Sized with care", "S · M · L · XL"];

const FAQS = [
  {
    q: "What does seaweed-based fibre mean?",
    a: "It's a soft plant cellulose fibre (a kind of lyocell) with finely ground seaweed spun into every strand. It's blended with plain cellulose fibre and a little stretch, then knitted into fabric. We'll list the exact blend of every piece before the first drop goes on sale.",
  },
  {
    q: "Does the seaweed do anything for my skin?",
    a: "We don't claim that it does. We chose seaweed fabric because it feels soft, smooth and light, not for any skin-care promise.",
  },
  {
    q: "Which sizes are in the first drop?",
    a: "S, M, L and XL. You can see the exact measurements for each size in the size chart above.",
  },
  {
    q: "What if I'm between two sizes?",
    a: "The size finder asks two quick questions about how your bras usually fit, and uses your answers to choose between the two sizes. It always shows you which way it went.",
  },
  { q: "Do the bras have wires?", a: "No. Every bra in the first drop is soft and wire-free." },
  {
    q: "When can I buy?",
    a: "The waitlist is open now. Join it from any product page and we'll write to you first when the drop goes on sale.",
  },
];

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  const newIn = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <main>
      {/* Hero: seaweed moving in sunlit water */}
      <section className="hero-video" style={{ "--poster": `url(${HERO_VIDEO.poster})` } as CSSProperties}>
        <video autoPlay muted loop playsInline poster={HERO_VIDEO.poster} aria-hidden>
          <source src={HERO_VIDEO.src} type="video/mp4" />
        </video>
        <div className="hero-video-shade" />
        <div className="wrap-wide hero-video-content">
          <span className="label blur-in" style={stagger(0)}>
            The first drop
          </span>
          <h1>
            <span className="blur-in" style={{ display: "block", ...stagger(1) }}>
              Born of the sea.
            </span>
            <span className="blur-in script-line" style={{ display: "block", ...stagger(2) }}>
              made to fit you
            </span>
          </h1>
          <p className="lead blur-in" style={stagger(4)}>
            Soft, wire-free lingerie made with seaweed-based fibre, and sized with care.
          </p>
          <div className="actions blur-in" style={stagger(5)}>
            <Link href="/shop" className="primary">
              Shop the collection
            </Link>
            <GlassLinkButton href="/size-finder">Find your size</GlassLinkButton>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="ribbon" aria-hidden>
        <div className="ribbon-track">
          {[...RIBBON, ...RIBBON, ...RIBBON].map((word, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span className="ribbon-word">{word}</span>
              <Sparkle size={16} style={{ "--delay": `${(i % 4) * 0.7}s` } as CSSProperties} />
            </span>
          ))}
        </div>
      </div>

      {/* Shop by category */}
      <section className="light-band">
        <div className="wrap-wide">
          <div className="section-head">
            <div>
              <span className="label reveal">Shop by category</span>
              <h2 className="reveal" style={stagger(1)}>
                Find your favourite piece
              </h2>
            </div>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((c, i) => (
              <Link key={c.id} href={`/shop?c=${c.id}`} className="category-tile reveal" style={stagger(i)}>
                <img src={photo(c.image, 700)} srcSet={photoSet(c.image, [400, 700, 1000])} sizes="(max-width: 700px) 50vw, 25vw" alt="" loading="lazy" />
                <span className="category-name">{c.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New in */}
      <section className="light-band light-band-tight">
        <div className="wrap-wide">
          <div className="section-head">
            <div>
              <span className="label reveal">New in</span>
              <h2 className="reveal" style={stagger(1)}>
                The first drop
              </h2>
            </div>
            <Link href="/shop" className="text-link reveal">
              Shop all
            </Link>
          </div>
          <div className="product-grid">
            {newIn.map((p, i) => (
              <div key={p.slug} className="reveal" style={stagger(i)}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The fabric: editorial split, like Rouje */}
      <section className="editorial">
        <div className="editorial-media reveal">
          <img src={photo(EDITORIAL.kelpGold, 1200)} srcSet={photoSet(EDITORIAL.kelpGold)} sizes="(max-width: 860px) 100vw, 50vw" alt="Seaweed floating in clear, sunlit water" loading="lazy" />
        </div>
        <div className="editorial-text">
          <span className="label reveal">The fabric</span>
          <h2 className="reveal" style={stagger(1)}>
            It begins with seaweed
          </h2>
          <p className="lead reveal" style={stagger(2)}>
            Every Cherié piece is made with a soft plant fibre that has seaweed spun into every strand, knitted into a
            fabric that feels smooth, light and breathable from the first wear.
          </p>
          <Link href="/fabric" className="secondary reveal" style={stagger(3)}>
            Read the fabric story
          </Link>
        </div>
      </section>

      {/* Fit first: monogram, size chart and the size finder (like CUUP's fit focus) */}
      <section id="fit" className="section hero-band">
        <div className="wrap two-col fit-grid">
          <div className="fit-intro">
            <div className="badge fit-badge reveal">
              <HeroMonogram />
            </div>
            <span className="label reveal">Fit first</span>
            <h2 className="reveal" style={stagger(1)}>
              Your size in a minute
            </h2>
            <p className="lead reveal" style={stagger(2)}>
              Two measurements and two quick questions. We show you the exact row of the size chart your size comes
              from, and we&apos;ll tell you honestly if it isn&apos;t in this first drop.
            </p>
            <Link href="/size-finder" className="primary reveal" style={stagger(3)}>
              Start the size finder
            </Link>
          </div>
          <div className="card reveal" style={stagger(2)}>
            <span className="label">The Cherié size chart</span>
            <table className="chart">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Underbust</th>
                  <th>Bust</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="chart-size">{row.size}</td>
                    <td>
                      {row.underbust.from}–{row.underbust.to} cm
                    </td>
                    <td>
                      {row.bust.from}–{row.bust.to} cm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="small">
              Each range includes the first number, up to just below the second. Between two sizes? The size finder
              helps you choose.
            </p>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section className="light-band">
        <div className="wrap-wide">
          <div className="section-head">
            <div>
              <span className="label reveal">The lookbook</span>
              <h2 className="reveal" style={stagger(1)}>
                Soft, from morning to evening
              </h2>
            </div>
            <p className="script lookbook-script reveal">only Cherié</p>
          </div>
          <div className="lookbook">
            {[EDITORIAL.shirt, EDITORIAL.robe, EDITORIAL.window].map((id, i) => (
              <figure key={id} className="reveal" style={stagger(i)}>
                <img src={photo(id, 900)} srcSet={photoSet(id, [500, 900, 1300])} sizes="(max-width: 700px) 100vw, 33vw" alt="" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="wrap narrow">
          <span className="label reveal">Questions</span>
          <h2 className="reveal" style={stagger(1)}>
            Good to know
          </h2>
          <div className="faq reveal" style={stagger(2)}>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section className="section">
        <div className="wrap">
          <div className="drop reveal">
            <span className="label">The first drop</span>
            <h2>A small first drop. Waitlist open.</h2>
            <p>We&apos;re making a small first batch so we can get the fit right. Join the waitlist and we&apos;ll write to you first.</p>
            <Link href="/contact?note=I%27d%20like%20to%20join%20the%20Cheri%C3%A9%20waitlist." className="primary">
              Join the waitlist
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
