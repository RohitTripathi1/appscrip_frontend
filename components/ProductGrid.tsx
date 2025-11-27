"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  onSortChange: (value: SortOption) => void;
  sort: SortOption;
};

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to high",
  "price-desc": "Price: High to low",
  newest: "Newest"
};

export function ProductGrid({ products, sort, onSortChange }: ProductGridProps) {
  const [view, setView] = useState<"grid" | "list">("grid");

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    switch (sort) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "newest":
        return copy.sort((a, b) => b.id - a.id);
      default:
        return copy;
    }
  }, [products, sort]);

  return (
    <div className="product-grid">
      <div className="product-grid__toolbar">
        <div className="toolbar-group">
          <span>{sortedProducts.length} products</span>
          <div className="view-toggle" role="group" aria-label="Change layout view">
            <button
              className={view === "grid" ? "active" : ""}
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
            >
              Grid
            </button>
            <button
              className={view === "list" ? "active" : ""}
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
            >
              List
            </button>
          </div>
        </div>
        <label className="sort-select">
          <span>Sort</span>
          <select value={sort} onChange={(event) => onSortChange(event.target.value as SortOption)}>
            {Object.entries(sortLabels).map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={`product-grid__items product-grid__items--${view}`}>
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

