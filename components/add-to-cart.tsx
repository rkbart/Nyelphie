"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ArrowRight, Check, Minus, Plus } from "@/components/icons";
import { peso } from "@/lib/format";
import { business } from "@/lib/content";
import type { Product } from "@/lib/types";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const variant = product.variants[variantIndex];

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!product.available) return;
    add(
      {
        productId: product.id,
        name: product.name,
        variant: variant.label,
        unitPrice: variant.price,
        art: product.art,
      },
      quantity,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <form onSubmit={submit} className="mt-7">
      {product.variants.length > 1 && (
        <fieldset>
          <legend className="label">Choose a size</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((option, index) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setVariantIndex(index)}
                aria-pressed={variantIndex === index}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  variantIndex === index
                    ? "border-pine bg-pine text-cream"
                    : "border-line bg-paper text-cocoa hover:border-cocoa"
                }`}
              >
                <span className="block text-[0.78rem]">{option.label}</span>
                <span
                  className={`mt-0.5 block text-[0.7rem] ${
                    variantIndex === index ? "text-cream/70" : "text-cocoa/55"
                  }`}
                >
                  {peso(option.price)}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-6 flex flex-wrap items-stretch gap-3">
        <div className="flex items-center rounded-full border border-line bg-paper">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="grid h-12 w-11 place-items-center rounded-full text-cocoa hover:text-ink disabled:opacity-40"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="grid h-12 w-11 place-items-center rounded-full text-cocoa hover:text-ink disabled:opacity-40"
            aria-label="Increase quantity"
            disabled={quantity >= 20}
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          type="submit"
          disabled={!product.available}
          className="btn btn-primary min-w-[190px] flex-1 sm:flex-none"
        >
          {added ? <Check size={17} /> : <Plus size={17} />}
          {added ? "Added to bag" : `Add to bag · ${peso(variant.price * quantity)}`}
        </button>
      </div>

      {added && (
        <p className="mt-3 flex items-center gap-2 text-sm text-cocoa" role="status">
          <Check size={15} className="text-leaf" />
          Added.{" "}
          <Link href="/cart" className="link-quiet font-semibold text-pine">
            View your bag <ArrowRight size={13} className="inline" />
          </Link>
        </p>
      )}
      <p className="mt-3 text-xs text-cocoa/60">
        Pickup is free at Maginhawa. Delivery is {peso(business.deliveryFee)} around Quezon City
        and nearby cities — free over {peso(business.freeDeliveryOver)}.
      </p>
    </form>
  );
}
