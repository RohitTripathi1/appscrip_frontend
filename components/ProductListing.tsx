"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import { FilterPanel } from "./FilterPanel";
import { ProductGrid, SortOption } from "./ProductGrid";

type ProductListingProps = {
  products: Product[];
  filterMeta: {
    categories: string[];
    colors: string[];
    availability: string[];
  };
};

const defaultFilters = {
  categories: [] as string[],
  colors: [] as string[],
  availability: [] as string[],
  priceRange: "all"
};

const priceMatcher = (value: number, range: string) => {
  switch (range) {
    case "0-100":
      return value < 100;
    case "100-150":
      return value >= 100 && value < 150;
    case "150-200":
      return value >= 150 && value < 200;
    case "200+":
      return value >= 200;
    default:
      return true;
  }
};

export function ProductListing({ products, filterMeta }: ProductListingProps) {
  const [filters, setFilters] = useState(defaultFilters);
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        !filters.categories.length || filters.categories.includes(product.category);
      const matchesColor =
        !filters.colors.length || filters.colors.includes(product.color);
      const matchesAvailability =
        !filters.availability.length || filters.availability.includes(product.stockStatus);
      const matchesPrice = priceMatcher(product.price, filters.priceRange);
      const matchesSearch =
        !searchTerm ||
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      return (
        matchesCategory && matchesColor && matchesAvailability && matchesPrice && matchesSearch
      );
    });
  }, [filters, products, searchTerm]);

  const handleToggle = (key: "categories" | "colors" | "availability", value: string) => {
    setFilters((prev) => {
      const exists = prev[key].includes(value);
      const updated = exists ? prev[key].filter((item) => item !== value) : [...prev[key], value];
      return { ...prev, [key]: updated };
    });
  };

  const handlePriceChange = (value: string) =>
    setFilters((prev) => ({
      ...prev,
      priceRange: value
    }));

  return (
    <section className="listing-section">
      <div className="listing-shell">
        <FilterPanel
          categories={filterMeta.categories}
          colors={filterMeta.colors}
          availability={filterMeta.availability}
          selected={filters}
          onToggle={handleToggle}
          onPriceChange={handlePriceChange}
        />

        <div className="listing-results">
          <div className="listing-results__header">
            <h2>Curated selection</h2>
            <p>
              Showing {filteredProducts.length} of {products.length} products
            </p>
            <label className="search-field">
              <span>Search</span>
              <input
                type="search"
                placeholder="Search accessories, bags, gifts..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </label>
          </div>

          <ProductGrid products={filteredProducts} sort={sort} onSortChange={setSort} />
        </div>
      </div>
    </section>
  );
}

