"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Check, Plus } from "@/components/icons";
import { ProductArt } from "@/components/product-art";
import { peso } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const variant = product.variants[0];

  function quickAdd() {
    if (!product.available) return;
    add(
      {
        productId: product.id,
        name: product.name,
        variant: variant.label,
        unitPrice: variant.price,
        art: product.art,
      },
      1,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-sand">
        <Link href={`/shop/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
          <div className="relative aspect-square">
            <ProductArt
              art={product.art}
              name={product.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        {product.tags.length > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-pine/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-cream backdrop-blur">
            {product.tags[0]}
          </span>
        )}

        {!product.available && (
          <span className="absolute inset-0 grid place-items-center bg-cream/75 text-center font-display text-xl">
            Out of stock —
            <br />
            back soon
          </span>
        )}

        <button
          type="button"
          onClick={quickAdd}
          disabled={!product.available}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-paper text-pine shadow-sm transition-all hover:bg-pine hover:text-cream disabled:opacity-40"
        >
          {added ? <Check size={18} /> : <Plus size={18} />}
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="eyebrow text-[0.6rem] text-leaf">{product.category}</p>
        <h3 className="mt-1.5 font-display text-xl leading-tight">
          <Link href={`/shop/${product.slug}`} className="hover:text-leaf">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-cocoa/85">
          {product.short}
        </p>
        <div className="mt-auto flex items-baseline justify-between gap-3 pt-3">
          <p className="text-sm font-semibold">
            {peso(product.price)}
            <span className="ml-1 text-[0.7rem] font-normal text-cocoa/60">/ {product.unit}</span>
          </p>
          <span className="text-[0.65rem] uppercase tracking-[0.12em] text-cocoa/50">
            {added ? "Added" : "Quick add"}
          </span>
        </div>
      </div>
    </article>
  );
}
