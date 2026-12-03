// One product in a grid: photo (a second photo fades in on hover, like Skims),
// name, type, price and colour dots.
import Link from "next/link";
import { formatPrice, photo, photoSet, type Product } from "../data/products";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [main, hover] = product.images;
  return (
    <Link href={`/shop/${product.slug}`} className="product-card">
      <div className="product-media">
        <img
          src={photo(main, 700)}
          srcSet={photoSet(main, [400, 700, 1000])}
          sizes="(max-width: 700px) 50vw, 25vw"
          alt={`${product.name} ${product.type.toLowerCase()} (demo photo)`}
          loading={priority ? "eager" : "lazy"}
        />
        <img
          className="product-hover"
          src={photo(hover, 700)}
          srcSet={photoSet(hover, [400, 700, 1000])}
          sizes="(max-width: 700px) 50vw, 25vw"
          alt=""
          loading="lazy"
          aria-hidden
        />
        {product.isNew && <span className="product-tag">New</span>}
      </div>
      <div className="product-info">
        <div>
          <p className="product-name">{product.name}</p>
          <p className="product-type">{product.type}</p>
        </div>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <ul className="swatches" aria-label={`Colours: ${product.colours.map((c) => c.name).join(", ")}`}>
        {product.colours.map((c) => (
          <li key={c.name} className="swatch" style={{ background: c.hex }} title={c.name} />
        ))}
      </ul>
    </Link>
  );
}
