import Image from "next/image";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0
  }).format(value);

export function ProductCard({ product }: ProductCardProps) {
  const price = formatCurrency(product.price);
  const original = product.originalPrice
    ? formatCurrency(product.originalPrice)
    : undefined;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={520}
          height={520}
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={product.id <= 3}
        />
        <button className="product-card__favorite" aria-label="Add to wishlist">
          ♡
        </button>
        {product.stockStatus === "limited" && <span className="pill">Low stock</span>}
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="product-card__price">
          {price}
          {original && <span className="product-card__price--strike">{original}</span>}
        </p>
        <p className="product-card__rating" aria-label={`${product.rating} stars`}>
          ★ {product.rating.toFixed(1)} · {product.totalReviews} reviews
        </p>
      </div>
    </article>
  );
}

