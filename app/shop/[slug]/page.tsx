import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ArrowRight, ChevronDown, Clock, Paw, Pin, Truck } from "@/components/icons";
import { ProductArt } from "@/components/product-art";
import { ProductCard } from "@/components/product-card";
import { findProduct, listProducts } from "@/lib/db";
import { peso } from "@/lib/format";
import { business } from "@/lib/content";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.short,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} · Nyelphie Pet Supplies`,
      description: product.short,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = listProducts()
    .filter((item) => item.id !== product.id && item.available)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  return (
    <>
      <div className="container-x pt-6">
        <nav aria-label="Breadcrumb" className="text-[0.7rem] text-cocoa/60">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-leaf">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/shop" className="hover:text-leaf">Shop</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-leaf">{product.category}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-cocoa">{product.name}</li>
          </ol>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-8 md:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
            <ProductArt art={product.art} name={product.name} className="h-full w-full" />
            {product.tags.length > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-pine/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-cream">
                {product.tags[0]}
              </span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-[0.68rem] text-cocoa/60">
            <span className="flex items-center gap-1.5"><Pin size={12} /> In stock at Maginhawa</span>
            <span className="flex items-center gap-1.5"><Paw size={12} /> Illustration for this demo</span>
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="eyebrow text-leaf">{product.category}</p>
          <h1 className="display-lg mt-3">{product.name}</h1>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-cocoa">{product.short}</p>

          <div className="mt-6 flex items-center gap-4 border-y border-line py-4">
            <p className="font-display text-3xl">
              {peso(product.variants[0]?.price ?? product.price)}
              <span className="ml-1.5 font-sans text-[0.7rem] uppercase tracking-[0.1em] text-cocoa/60">
                / {product.unit}
              </span>
            </p>
            <span
              className={`ml-auto flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] ${
                product.available ? "text-leaf" : "text-cocoa/50"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${product.available ? "bg-leaf" : "bg-cocoa/40"}`} />
              {product.available ? "In stock" : "Out of stock"}
            </span>
          </div>

          <AddToCart product={product} />

          <div className="mt-8 space-y-3 text-sm leading-relaxed text-cocoa">
            <p>{product.description}</p>
          </div>

          <div className="mt-7 divide-y divide-line border-y border-line">
            <details className="group py-4" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                What&rsquo;s inside
                <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-3 text-sm leading-relaxed text-cocoa/85">
                {product.details.join(", ")}.
              </p>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                Good to know
                <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <div className="pt-3 text-sm leading-relaxed text-cocoa/85">
                <ul className="space-y-1.5">
                  {product.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                Pickup &amp; delivery
                <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-3 text-sm leading-relaxed text-cocoa/85">
                Free pickup at the shop on Maginhawa, Tuesday to Sunday. Delivery is{" "}
                {peso(business.deliveryFee)} across {business.serviceArea} — free over{" "}
                {peso(business.freeDeliveryOver)}, and we carry the heavy bags in. Choose your
                date and time slot at checkout.
              </p>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                Returns
                <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-3 text-sm leading-relaxed text-cocoa/85">
                Unopened items can come back within 14 days with the receipt. If your pet turns
                their nose up at a food, bring the opened bag and we will exchange the remaining
                portion. This demo site takes no payment and ships nothing.
              </p>
            </details>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.8rem]">
            <span className="flex items-center gap-2 text-cocoa/70">
              <Truck size={15} className="text-leaf" /> Delivered in 1–2 days
            </span>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 font-semibold text-pine"
            >
              <span className="link-quiet">More questions? Read the FAQ</span> <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-md">Pairs well with</h2>
            <Link href="/shop" className="text-sm font-semibold">
              <span className="link-quiet">Back to the shop</span>
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
