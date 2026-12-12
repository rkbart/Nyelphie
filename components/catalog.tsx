"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Search, Sliders } from "@/components/icons";
import type { Product } from "@/lib/types";

const sorters = {
  featured: (a: Product, b: Product) => Number(b.featured) - Number(a.featured),
  "price-asc": (a: Product, b: Product) => a.price - b.price,
  "price-desc": (a: Product, b: Product) => b.price - a.price,
  name: (a: Product, b: Product) => a.name.localeCompare(b.name),
};

export function Catalog({
  products,
  initialCategory = "All",
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );
  const [category, setCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<keyof typeof sorters>("featured");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products
      .filter((product) => category === "All" || product.category === category)
      .filter((product) =>
        term
          ? [product.name, product.short, product.category, product.details.join(" ")]
              .join(" ")
              .toLowerCase()
              .includes(term)
          : true,
      )
      .sort(sorters[sort]);
  }, [products, category, query, sort]);

  const activeFilters = category !== "All" || query.trim() !== "";

  return (
    <div className="container-x pb-24">
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-3.5 py-2 text-[0.75rem] font-medium transition-colors ${
                category === item
                  ? "border-pine bg-pine text-cream"
                  : "border-line bg-paper text-cocoa hover:border-cocoa"
              }`}
            >
              {item}
              <span className={`ml-2 text-[0.62rem] ${category === item ? "text-cream/55" : "text-cocoa/45"}`}>
                {item === "All"
                  ? products.length
                  : products.filter((product) => product.category === item).length}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <label htmlFor="catalog-search" className="sr-only">Search the shop</label>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cocoa/50" />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search food, toys, grooming…"
              className="field w-full py-2.5 pl-9 text-sm sm:w-60"
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="catalog-sort" className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-cocoa/70">
              <Sliders size={14} /> Sort
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as keyof typeof sorters)}
              className="field w-auto py-2.5 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 pt-5">
        <p className="text-[0.75rem] text-cocoa/60" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
          {category !== "All" && ` in ${category}`}
          {query.trim() && ` matching “${query.trim()}”`}
        </p>
        {activeFilters && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
              setSort("featured");
            }}
            className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-leaf hover:text-pine"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-14 rounded-3xl border border-dashed border-line bg-paper px-6 py-20 text-center">
          <p className="font-display text-3xl">Nothing on the shelf.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-cocoa/70">
            No products match that search. Try &ldquo;salmon&rdquo;,
            &ldquo;litter&rdquo;, or clear the filters to see the whole pantry.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="btn btn-primary mt-6"
          >
            Show everything
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
