// The shop: every piece, with Skims-style category tabs (?c=bras and so on).
// ⚠️ DEMO products and photos: see data/products.ts.
import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "../../data/products";

export const metadata: Metadata = { title: "Shop" };

type Props = { searchParams: Promise<{ c?: string | string[] }> };

export default async function ShopPage({ searchParams }: Props) {
  const { c } = await searchParams;
  const active = CATEGORIES.find((cat) => cat.id === c)?.id as Category | undefined;
  const products = active ? PRODUCTS.filter((p) => p.category === active) : PRODUCTS;
  const title = active ? CATEGORIES.find((cat) => cat.id === active)!.label : "Shop all";

  return (
    <main className="light-band shop-page">
      <div className="wrap-wide">
        <header className="shop-head fade">
          <span className="label">The first drop</span>
          <h1>{title}</h1>
          <p className="intro">Soft, wire-free pieces made with seaweed-based fibre. Sizes S to XL.</p>
        </header>

        <nav className="filter-tabs" aria-label="Categories">
          <Link href="/shop" className={!active ? "is-active" : undefined} aria-current={!active ? "page" : undefined}>
            All
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?c=${cat.id}`}
              className={active === cat.id ? "is-active" : undefined}
              aria-current={active === cat.id ? "page" : undefined}
            >
              {cat.label}
            </Link>
          ))}
        </nav>

        <p className="shop-count">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>

        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>

        <p className="demo-note">
          Demo store: product names, prices and photos are placeholders. Photos are free-licence stock from Unsplash
          and show other garments.
        </p>
      </div>
    </main>
  );
}
