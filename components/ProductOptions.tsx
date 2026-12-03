"use client";

// Colour and size choices on a product page. Nothing is sold yet, so the main
// button joins the waitlist: it opens the contact form with the choice filled in.

import { useState } from "react";
import Link from "next/link";
import type { Product } from "../data/products";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductOptions({ product }: { product: Product }) {
  const [colour, setColour] = useState(product.colours[0].name);
  const [size, setSize] = useState<string | null>(null);

  const note = `I'd like to join the waitlist for ${product.name} (${product.type.toLowerCase()}), colour ${colour}${
    size ? `, size ${size}` : ""
  }.`;

  return (
    <div className="options">
      <fieldset>
        <legend className="option-label">
          Colour: <span>{colour}</span>
        </legend>
        <div className="colour-choices">
          {product.colours.map((c) => (
            <label key={c.name} className="colour-choice" title={c.name}>
              <input
                type="radio"
                name="colour"
                value={c.name}
                aria-label={c.name}
                checked={colour === c.name}
                onChange={() => setColour(c.name)}
              />
              <span style={{ background: c.hex }} />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="option-label">
          Size{size ? <>: <span>{size}</span></> : null}
        </legend>
        <div className="size-choices">
          {SIZES.map((s) => (
            <label key={s} className="size-choice">
              <input
                type="radio"
                name="size"
                value={s}
                aria-label={`Size ${s}`}
                checked={size === s}
                onChange={() => setSize(s)}
              />
              <span>{s}</span>
            </label>
          ))}
        </div>
        {product.usesSizeFinder && (
          <p className="option-help">
            Not sure? <Link href="/size-finder">Find your size in a minute</Link>
          </p>
        )}
      </fieldset>

      <Link href={`/contact?note=${encodeURIComponent(note)}`} className="buy">
        Join the waitlist
      </Link>
      <p className="option-help">The first drop isn&apos;t on sale yet. Join the waitlist and we&apos;ll write to you first.</p>
    </div>
  );
}
