"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ArrowRight, Minus, Plus, Trash } from "@/components/icons";
import { ProductArt } from "@/components/product-art";
import { peso } from "@/lib/format";

const FREE_OVER = 1500;
const DELIVERY_FEE = 99;

export function CartView() {
  const { lines, ready, subtotal, count, setQuantity, remove } = useCart();
  const remaining = Math.max(0, FREE_OVER - subtotal);
  const progress = Math.min(100, (subtotal / FREE_OVER) * 100);

  if (!ready) {
    return (
      <div className="container-x py-24 text-center text-sm text-cocoa/60" aria-live="polite">
        Opening your bag…
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x pb-24 pt-14">
        <div className="mx-auto max-w-lg rounded-3xl border border-line bg-paper px-6 py-16 text-center">
          <p className="eyebrow text-leaf">Your bag</p>
          <h1 className="mt-3 font-display text-3xl">Nothing in here yet.</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cocoa/75">
            Nothing in the bag. Start with the chicken dog food, or take a look at
            what leaves the shop fastest.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-primary">Shop the pantry</Link>
            <Link href="/services" className="btn btn-outline">Services</Link>
          </div>
        </div>
        <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-4 text-center text-[0.7rem] text-cocoa/60">
          <p>Open Tue–Sun</p>
          <p>Free pickup in QC</p>
          <p>Delivery in 1–2 days</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x grid gap-12 pb-24 pt-10 lg:grid-cols-[1.5fr_0.9fr] lg:gap-16">
      <div>
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <h1 className="display-md">Your bag</h1>
          <p className="text-sm text-cocoa/60">{count} {count === 1 ? "item" : "items"}</p>
        </div>

        <ul className="divide-y divide-line">
          {lines.map((line) => (
            <li key={line.key} className="flex gap-4 py-5 sm:gap-6">
              <Link href="/shop" className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sand sm:h-28 sm:w-28">
                <ProductArt art={line.art} name={line.name} className="h-full w-full" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg leading-tight sm:text-xl">{line.name}</h2>
                    <p className="mt-1 text-[0.75rem] text-cocoa/60">{line.variant}</p>
                    <p className="mt-1 text-[0.75rem] text-cocoa/60">{peso(line.unitPrice)} each</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.key)}
                    className="grid h-8 w-8 place-items-center text-cocoa/50 transition-colors hover:text-red-700"
                    aria-label={`Remove ${line.name}`}
                  >
                    <Trash size={16} />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-full border border-line bg-paper">
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity - 1)}
                      className="grid h-9 w-9 place-items-center rounded-full hover:text-leaf"
                      aria-label={`Decrease quantity of ${line.name}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-7 text-center text-sm">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity + 1)}
                      disabled={line.quantity >= 20}
                      className="grid h-9 w-9 place-items-center rounded-full hover:text-leaf disabled:opacity-30"
                      aria-label={`Increase quantity of ${line.name}`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="text-sm font-semibold">{peso(line.unitPrice * line.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link href="/shop" className="text-sm font-semibold">
            <span className="link-quiet">← Continue shopping</span>
          </Link>
          <p className="text-[0.7rem] text-cocoa/55">Your bag is saved on this device.</p>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-line bg-paper p-6">
          <h2 className="font-display text-2xl">Order summary</h2>

          <div className="mt-4 border-y border-line py-3">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">{peso(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-cocoa/70">
              <span>Delivery</span>
              <span>{remaining > 0 ? `${peso(DELIVERY_FEE)} est.` : "Free"}</span>
            </div>
            <p className="mt-3 text-[0.7rem] text-cocoa/60">
              Pickup is always free. Delivery fee is confirmed at checkout.
            </p>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-sm font-semibold uppercase tracking-[0.06em]">Estimated total</span>
            <span className="font-display text-3xl">
              {peso(subtotal + (remaining > 0 ? DELIVERY_FEE : 0))}
            </span>
          </div>

          {remaining > 0 ? (
            <div className="mt-4">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
                <div className="h-full rounded-full bg-coral transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-[0.7rem] text-cocoa/70">
                Add {peso(remaining)} for free delivery.
              </p>
            </div>
          ) : (
            <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-leaf">
              You&rsquo;ve unlocked free delivery
            </p>
          )}

          <Link href="/checkout" className="btn btn-primary mt-6 w-full">
            Checkout <ArrowRight size={16} />
          </Link>
          <p className="mt-3 text-center text-[0.65rem] leading-relaxed text-cocoa/50">
            Pay on pickup or delivery. No card details are collected online.
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-line/70 px-4 py-3 text-[0.7rem] leading-relaxed text-cocoa/70">
          Buying for a shelter or a multi-dog household? Message us for a bulk
          price before you order — we would rather quote than have you overpay.
        </div>
      </aside>
    </div>
  );
}
