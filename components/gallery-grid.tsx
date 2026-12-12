"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Close } from "@/components/icons";

type Item = { image: string; caption: string; category: string };

export function GalleryGrid({ items }: { items: Item[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? items : items.filter((item) => item.category === category)),
    [items, category],
  );

  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (delta: number) => {
      setActive((current) => {
        if (current === null) return current;
        return (current + delta + filtered.length) % filtered.length;
      });
    },
    [filtered.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, move]);

  const current = active !== null ? filtered[active] : null;

  return (
    <div className="container-x pb-24">
      <div className="flex flex-wrap items-center gap-2 border-y border-line py-5">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setCategory(item);
              setActive(null);
            }}
            aria-pressed={category === item}
            className={`border px-3.5 py-2 text-[0.75rem] font-medium transition-colors ${
              category === item
                ? "border-pine bg-pine text-cream"
                : "border-line bg-paper text-cocoa hover:border-cocoa"
            }`}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto text-[0.7rem] text-cocoa/50">{filtered.length} photographs</span>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <button
            key={item.image}
            type="button"
            onClick={() => setActive(index)}
            className={`group relative overflow-hidden bg-sand text-left ${
              index % 5 === 0 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
            aria-label={`Open photo: ${item.caption}`}
          >
            <div className={`relative ${index % 5 === 0 ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]" : "aspect-[4/5]"}`}>
              <Image
                src={`/images/${item.image}.webp`}
                alt={item.caption}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-pine/85 to-transparent px-4 pb-3 pt-10 text-cream">
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-gold-soft">{item.category}</span>
                <span className="mt-1 block text-[0.8rem]">{item.caption}</span>
              </span>
              <ArrowRight size={16} className="shrink-0 -rotate-45" />
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[80] flex flex-col bg-pine/95 p-4 backdrop-blur-sm md:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between text-cream">
            <p className="text-[0.7rem] uppercase tracking-[0.14em]">{current.category}</p>
            <button
              type="button"
              onClick={close}
              className="grid h-10 w-10 place-items-center border border-cream/25 hover:bg-cream/10"
              aria-label="Close gallery"
              autoFocus
            >
              <Close size={20} />
            </button>
          </div>
          <div className="relative mt-4 min-h-0 flex-1" onClick={(event) => event.stopPropagation()}>
            <Image
              src={`/images/${current.image}.webp`}
              alt={current.caption}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-cream" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => move(-1)} className="btn btn-coral">
              ← Previous
            </button>
            <p className="text-center text-[0.8rem] text-cream/80">{current.caption}</p>
            <button type="button" onClick={() => move(1)} className="btn btn-coral">
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
