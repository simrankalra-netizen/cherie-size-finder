// The fabric story: what seaweed fabric is, how it feels, what we can and can't
// say about it, how to read the label, and how to care for it.
//
// Copy rule: general facts about seaweed-based cellulose fibre and how it feels.
// NO skin, health, vitamin or mineral claims, and no "eco-friendly",
// "sustainable", "biodegradable", "plastic-free", "non-toxic" or "carbon
// neutral". ⚠️ Fill in Cherié's real blend in COMPOSITION once the supplier
// confirms it (and say which named fibre it is, if any).
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EDITORIAL, photo, photoSet } from "../../data/products";

export const metadata: Metadata = {
  title: "The fabric",
  description: "What seaweed fabric is, how it feels, what's in a Cherié piece, and how to care for it.",
};

const STEPS = [
  {
    title: "Seaweed",
    text: "Seaweed is gathered, dried and ground into a very fine powder.",
    image: EDITORIAL.kelpForest,
  },
  {
    title: "Fibre",
    text: "Plant cellulose from wood pulp is dissolved and spun into fibre, with the seaweed powder added along the way, so it sits inside every strand rather than on the surface.",
    image: EDITORIAL.seaweedStill,
  },
  {
    title: "Fabric",
    text: "That seaweed fibre is blended with plain cellulose fibre and a little stretch, then knitted into a soft fabric and sewn into each piece.",
    image: EDITORIAL.sky,
  },
];

const FEEL = [
  { title: "Soft and smooth", text: "A fine, silky knit that feels gentle next to you, with no scratchy finish." },
  { title: "Light", text: "Thin and light enough for a wire-free bralette you forget you're wearing." },
  {
    title: "Breathable",
    text: "Cellulose fibres like lyocell are known for letting air through and handling moisture well, which helps on warm days.",
  },
  { title: "A gentle hold", text: "A soft, second-skin stretch rather than a firm, shaping one." },
];

const KNOWN = [
  "It's a plant-based cellulose fibre, with seaweed spun into each strand.",
  "It feels soft, smooth and light.",
  "Cellulose fibres like this are known for being breathable and good with moisture.",
];

const NOT_CLAIMED = [
  "That the fabric passes vitamins or minerals from seaweed into your skin. Seaweed contains them, but a garment delivering them hasn't been shown.",
  "That it heals, soothes or treats skin in any way.",
  "That a whole piece breaks down naturally. Most stretch lingerie includes a little elastane, and ours will list it.",
];

// ⚠️ Replace "To be confirmed" with the real numbers from the supplier.
const COMPOSITION = [
  { part: "Main fabric", fibres: "Seaweed-based cellulose fibre, plain cellulose fibre", share: "To be confirmed" },
  { part: "Stretch", fibres: "Elastane", share: "To be confirmed" },
  { part: "Elastic, lace and trims", fibres: "Listed on each product", share: "To be confirmed" },
];

const LABEL_TIPS = [
  {
    title: "Read the whole blend",
    text: "Seaweed fibre is one part of the fabric, not all of it. Look for every percentage, including the stretch.",
  },
  {
    title: "Fibre isn't raw seaweed",
    text: "A share of seaweed-based fibre is not the same share of seaweed. The fibre itself is mostly plant cellulose.",
  },
  {
    title: "Check the extras",
    text: "Elastic, lace, thread and labels can be made of different materials from the main fabric.",
  },
];

const CARE = [
  "Wash cool, by hand or on a delicate cycle, inside a wash bag.",
  "Use a mild detergent, and skip bleach and fabric softener.",
  "Don't wring it. Gently press out the water and lay it flat to dry, out of strong sun.",
  "No tumble dryer, and no ironing over elastic or lace.",
];

const FAQS = [
  {
    q: "Is it 100% seaweed?",
    a: "No fabric is. Seaweed fabric is made from plant cellulose with seaweed spun into it, and it's usually blended with plain cellulose fibre and a little elastane for stretch. We'll list the exact blend of every piece.",
  },
  {
    q: "Is it the same as lyocell?",
    a: "It's a kind of lyocell: a cellulose fibre with seaweed added while it's spun. You may also see it sold under brand names such as SeaCell™.",
  },
  {
    q: "Will it put vitamins into my skin?",
    a: "We don't claim that. Seaweed is rich in minerals, but there isn't good evidence that a fabric passes them on to the person wearing it. We chose this fabric for how it feels.",
  },
  {
    q: "Is it plastic-free?",
    a: "The main fibre is plant-based, but most stretch lingerie contains some elastane, and lace and elastic can too. We'll show every material on each product, so you can decide for yourself.",
  },
  {
    q: "How do I look after it?",
    a: "Wash cool on a delicate cycle or by hand, in a wash bag, and lay it flat to dry. The full care guide is above.",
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
            Every Cherié piece is made with seaweed-based fibre: a soft plant cellulose with seaweed spun into every
            strand.
          </p>
        </div>
      </section>

      {/* What it is */}
      <section className="light-band">
        <div className="wrap-wide fabric-intro">
          <div>
            <span className="label reveal">What is seaweed fabric?</span>
            <h2 className="reveal" style={stagger(1)}>
              A plant fibre, with the sea spun in
            </h2>
          </div>
          <div className="reveal" style={stagger(2)}>
            <p className="lead">
              Seaweed fabric starts as cellulose, the plant material that wood is made of. It&apos;s dissolved and spun
              into a fine fibre, and finely ground seaweed is added as it&apos;s spun, so the seaweed ends up inside
              each strand.
            </p>
            <p>
              On its own, this kind of fibre is known as lyocell. With seaweed added, it becomes a seaweed fibre, sold
              under names such as SeaCell™. It&apos;s then blended with plain cellulose fibre and a little stretch, and
              knitted into fabric.
            </p>
          </div>
        </div>

        <div className="wrap-wide">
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

      {/* How it feels */}
      <section className="section">
        <div className="wrap-wide">
          <span className="label reveal">How it feels</span>
          <h2 className="reveal" style={stagger(1)}>
            Why we chose it
          </h2>
          <p className="lead reveal" style={stagger(2)}>
            We chose seaweed fabric for the way it wears: soft enough for the closest layer, and light enough for long,
            warm days.
          </p>
          <div className="feel-grid">
            {FEEL.map((f, i) => (
              <div key={f.title} className="promise reveal" style={stagger(i)}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest: what's known and what we won't claim */}
      <section className="light-band">
        <div className="wrap-wide">
          <span className="label reveal">Honest about it</span>
          <h2 className="reveal" style={stagger(1)}>
            What&apos;s known, and what we won&apos;t claim
          </h2>
          <div className="truth-grid">
            <div className="card reveal" style={stagger(1)}>
              <h3>What&apos;s known</h3>
              <ul className="tick-list">
                {KNOWN.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card reveal" style={stagger(2)}>
              <h3>What we won&apos;t claim</h3>
              <ul className="cross-list">
                {NOT_CLAIMED.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's in a Cherié piece */}
      <section className="section">
        <div className="wrap-wide two-col">
          <div>
            <span className="label reveal">What&apos;s in a Cherié piece</span>
            <h2 className="reveal" style={stagger(1)}>
              Every material, listed
            </h2>
            <p className="lead reveal" style={stagger(2)}>
              We&apos;ll publish the exact blend of every piece, with percentages, before the first drop goes on sale.
            </p>
            <div className="label-tips">
              {LABEL_TIPS.map((t, i) => (
                <div key={t.title} className="promise reveal" style={stagger(i)}>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card reveal" style={stagger(2)}>
            <span className="label">Composition</span>
            <table className="chart">
              <thead>
                <tr>
                  <th>Part</th>
                  <th>Made with</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {COMPOSITION.map((row) => (
                  <tr key={row.part}>
                    <td>{row.part}</td>
                    <td>{row.fibres}</td>
                    <td className="tbc">{row.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="small">The exact numbers come from our fabric supplier and will be added here before launch.</p>
          </div>
        </div>
      </section>

      {/* Care */}
      <section className="light-band">
        <div className="wrap-wide two-col">
          <div className="care-media reveal">
            <img src={photo(EDITORIAL.robe, 900)} srcSet={photoSet(EDITORIAL.robe, [500, 900, 1300])} sizes="(max-width: 860px) 100vw, 50vw" alt="" loading="lazy" />
          </div>
          <div>
            <span className="label reveal">Care</span>
            <h2 className="reveal" style={stagger(1)}>
              Looking after it
            </h2>
            <p className="lead reveal" style={stagger(2)}>
              Cellulose fibres are happiest washed gently. A little care keeps the fabric soft and the fit right.
            </p>
            <ol className="care-list reveal" style={stagger(3)}>
              {CARE.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap narrow">
          <span className="label reveal">Questions</span>
          <h2 className="reveal" style={stagger(1)}>
            About seaweed fabric
          </h2>
          <div className="faq reveal" style={stagger(2)}>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="actions fabric-actions">
            <Link href="/shop" className="primary">
              Shop the collection
            </Link>
            <Link href="/size-finder" className="secondary">
              Find your size
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
