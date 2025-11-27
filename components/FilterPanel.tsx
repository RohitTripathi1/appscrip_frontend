"use client";

type FilterPanelProps = {
  categories: string[];
  colors: string[];
  availability: string[];
  selected: {
    categories: string[];
    colors: string[];
    availability: string[];
    priceRange: string;
  };
  onToggle: (key: "categories" | "colors" | "availability", value: string) => void;
  onPriceChange: (value: string) => void;
};

const priceRanges = [
  { id: "all", label: "All prices" },
  { id: "0-100", label: "Under $100" },
  { id: "100-150", label: "$100 - $150" },
  { id: "150-200", label: "$150 - $200" },
  { id: "200+", label: "Above $200" }
];

export function FilterPanel({
  categories,
  colors,
  availability,
  selected,
  onToggle,
  onPriceChange
}: FilterPanelProps) {
  const labelize = (value: string) =>
    value
      .replace(/_/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());

  const makeCheckbox = (
    items: string[],
    key: "categories" | "colors" | "availability"
  ) =>
    items.map((item) => (
      <label key={item} className="filter-checkbox">
        <input
          type="checkbox"
          checked={selected[key].includes(item)}
          onChange={() => onToggle(key, item)}
        />
        <span>{labelize(item)}</span>
      </label>
    ));

  return (
    <aside className="filter-panel" aria-label="Product filters">
      <div className="filter-panel__group">
        <p className="filter-panel__label">Categories</p>
        {makeCheckbox(categories, "categories")}
      </div>

      <div className="filter-panel__group">
        <p className="filter-panel__label">Colors</p>
        {makeCheckbox(colors, "colors")}
      </div>

      <div className="filter-panel__group">
        <p className="filter-panel__label">Availability</p>
        {makeCheckbox(availability, "availability")}
      </div>

      <div className="filter-panel__group">
        <p className="filter-panel__label">Price</p>
        {priceRanges.map((range) => (
          <label key={range.id} className="filter-radio">
            <input
              type="radio"
              name="price-range"
              value={range.id}
              checked={selected.priceRange === range.id}
              onChange={() => onPriceChange(range.id)}
            />
            <span>{range.label}</span>
          </label>
        ))}
      </div>
    </aside>
  );
}

