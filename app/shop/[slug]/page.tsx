// One product page: photos on the left, details and choices on the right,
// then "You may also like". ⚠️ DEMO content: see data/products.ts.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "../../../components/ProductCard";
import ProductOptions from "../../../components/ProductOptions";
import { CATEGORIES, PRODUCTS, findProduct, formatPrice, photo, photoSet } from "../../../data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return { title: product ? `${product.name} ${product.type.toLowerCase()}` : "Not found" };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.id === product.category)!;
  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(PRODUCTS.filter((p) => p.category !== product.category))
    .slice(0, 4);

  return (
    <main className="light-band product-page">
      <div className="wrap-wide">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/shop">Shop</Link> / <Link href={`/shop?c=${category.id}`}>{category.label}</Link> /{" "}
          <span>{product.name}</span>
        </nav>

        <div className="product-layout">
          <div className="product-gallery">
            {product.images.map((id, i) => (
              <img
                key={id}
                src={photo(id, 1000)}
                srcSet={photoSet(id)}
                sizes="(max-width: 860px) 100vw, 30vw"
                alt={i === 0 ? `${product.name} ${product.type.toLowerCase()} (demo photo)` : ""}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>

          <div className="product-details">
            {product.isNew && <span className="label">New in</span>}
            <h1>{product.name}</h1>
            <p className="product-subtitle">{product.type}</p>
            <p className="price">{formatPrice(product.price)}</p>
            <p className="product-description">{product.description}</p>

            <ProductOptions product={product} />

            <div className="faq product-accordions">
              <details open>
                <summary>Fabric</summary>
                <p>
                  Made with seaweed-based fibre: a soft plant cellulose (a kind of lyocell) with seaweed spun into every
                  strand, blended with a little stretch. Soft, smooth and light. The exact blend of this piece, with
                  percentages, will be shared before the first drop goes on sale.{" "}
                  <Link href="/fabric">About the fabric</Link>
                </p>
              </details>
              <details>
                <summary>Fit</summary>
                <p>
                  {product.usesSizeFinder
                    ? "Soft and wire-free, in sizes S to XL. Use the size finder to choose between two sizes."
                    : "Sizes S to XL. If you're between two sizes, we suggest the larger one for a softer feel."}
                </p>
              </details>
              <details>
                <summary>Care</summary>
                <p>
                  Wash cool, by hand or on a delicate cycle in a wash bag, with a mild detergent. No bleach or softener.
                  Lay flat to dry, out of strong sun.
                </p>
              </details>
            </div>
          </div>
        </div>

        <section className="related">
          <h2>You may also like</h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>

        <p className="demo-note">Demo product: the name, price and photos are placeholders.</p>
      </div>
    </main>
  );
}
