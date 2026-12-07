// A test page for the clothing-rail gallery (components/ui/product-rail-gallery.tsx),
// filled with the Cherié demo products and their photos.
// ⚠️ Demo content: the photos are free-licence Unsplash stock (see data/products.ts).
import type { Metadata } from "next";
import Link from "next/link";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";
import { PRODUCTS, formatPrice, photo } from "@/data/products";

export const metadata: Metadata = { title: "The rail" };

// The rail draws each piece on a 200 × 310 portrait card, so ask Unsplash for
// photos cropped to exactly that shape (here 400 × 620).
const railPhoto = (id: string) => `${photo(id, 400)}&h=620`;

const ITEMS: RailGarment[] = PRODUCTS.map((p) => ({
  id: p.slug,
  name: `${p.name} · ${p.type}`,
  description: p.description,
  kind: p.category === "lounge" ? "knit" : "tee",
  color: p.colours[0]?.hex,
  tag: formatPrice(p.price),
  image: railPhoto(p.images[0]),
  backImage: railPhoto(p.images[1]),
  details: [
    p.colours.map((c) => c.name).join(" · "),
    "Sizes S–XL",
    "Seaweed-based fibre",
    ...(p.category === "bras" || p.category === "sets" ? ["Wire-free"] : []),
  ],
}));

export default function RailPage() {
  return (
    <main className="rail-page">
      <ClothingRailHero
        items={ITEMS}
        hanger="none"
        eyebrow="The first drop · Eleven pieces on the rail"
        heading="Browse the rail"
        caption="Brush along the rail, slide a hanger, or click a piece to see the back."
        autoplay
        action={
          <Link href="/shop" className="primary">
            Shop the collection
          </Link>
        }
      />
      <p className="demo-note rail-note">
        Demo store: product names, prices and photos are placeholders. Photos are free-licence stock from Unsplash.
      </p>
    </main>
  );
}
