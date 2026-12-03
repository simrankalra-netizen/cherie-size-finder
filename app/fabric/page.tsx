// The fabric story. Keep it honest: say what the fabric is made with and how it
// feels. No "eco-friendly", "sustainable", "biodegradable", "carbon neutral",
// or skin and health claims. Add the real composition once it's confirmed.
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EDITORIAL, photo, photoSet } from "../../data/products";

export const metadata: Metadata = { title: "The fabric" };

const STEPS = [
  {
    title: "Seaweed",
    text: "It starts in the sea. Seaweed is used to make the fibre at the heart of our fabric.",
    image: EDITORIAL.kelpForest,
  },
  {
    title: "Fibre",
    text: "The seaweed-based fibre is spun into a fine, smooth yarn.",
    image: EDITORIAL.seaweedStill,
  },
  {
    title: "Fabric",
    text: "The yarn is knitted into a soft, light fabric, then cut and sewn into each Cherié piece.",
    image: EDITORIAL.sky,
  },
];

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function FabricPage() {
  return (
    <main>
      <section className="fabric-hero" style={{ backgroundImage: `url(${photo(EDITORIAL.sunlitSea, 1800)})` }}>
        <div className="hero-video-shade" />
        <div className="wrap-wide fabric-hero-content">
          <span className="label blur-in" style={stagger(0)}>
            The fabric
          </span>
          <h1 className="blur-in" style={stagger(1)}>
            It begins with seaweed
          </h1>
          <p className="lead blur-in" style={stagger(2)}>
            Every Cherié piece is made with seaweed-based fibre, knitted into a fabric that feels smooth and soft.
          </p>
        </div>
      </section>

      <section className="light-band">
        <div className="wrap-wide">
          <span className="label reveal">From sea to fabric</span>
          <h2 className="reveal" style={stagger(1)}>
            Three steps
          </h2>
          <ol className="fabric-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal" style={stagger(i)}>
                <img src={photo(s.image, 800)} srcSet={photoSet(s.image, [400, 800, 1200])} sizes="(max-width: 860px) 100vw, 33vw" alt="" loading="lazy" />
                <span className="step-number">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <span className="label reveal">Our promise</span>
          <h2 className="reveal" style={stagger(1)}>
            Only what we can stand behind
          </h2>
          <p className="lead reveal" style={stagger(2)}>
            We&apos;ll publish the exact make-up of every piece, with percentages, before the first drop goes on sale.
            Until then, we&apos;d rather say less than say something we can&apos;t prove.
          </p>
          <Link href="/shop" className="primary reveal" style={stagger(3)}>
            Shop the collection
          </Link>
        </div>
      </section>
    </main>
  );
}
