import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop dog food, cat food and pet essentials",
  description:
    "Browse the Nyelphie pantry: adult and puppy dog food, cat food, freeze-dried treats, toys, beds, bowls, litter and grooming supplies. Prices in PHP.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = listProducts();

  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow flex items-center gap-3 text-leaf">
            <span>Order online</span>
            <span className="h-px w-8 bg-leaf/50" />
            Pickup or delivery
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="display-lg max-w-2xl">
              The whole <span className="text-coral">pantry.</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-cocoa md:text-right">
              Order by 2pm for same-day delivery, or pick up free at Maginhawa. Out of
              something? Message us and we will order it in.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-8">
        <Catalog products={products} initialCategory={category ?? "All"} />
      </div>
    </>
  );
}
