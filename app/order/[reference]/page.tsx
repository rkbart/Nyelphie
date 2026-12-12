"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Clock, Mail, Phone, Pin } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { ProductArt } from "@/components/product-art";
import { ORDERS_KEY, readStore } from "@/lib/client-store";
import { business, products as productSeed } from "@/lib/content";
import { dateLong, dateShort, peso, slotDate } from "@/lib/format";
import type { Order, Product } from "@/lib/types";

const steps = [
  { key: "pending", label: "Order received", copy: "We have your order and it is queued for packing." },
  { key: "confirmed", label: "Confirmed", copy: "The shop has confirmed your items and date." },
  { key: "ready", label: "Ready", copy: "Packed and waiting at the counter — or on its way." },
  { key: "completed", label: "Completed", copy: "Picked up or delivered. Thank you!" },
] as const;

const products = productSeed as Product[];

export default function OrderPage() {
  const params = useParams<{ reference: string }>();
  const reference = decodeURIComponent(String(params.reference ?? "")).toUpperCase();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const saved = readStore<Order[]>(ORDERS_KEY) ?? [];
    setOrder(saved.find((entry) => entry.reference === reference) ?? null);
  }, [reference]);

  if (order === undefined) {
    return (
      <div className="container-x py-24 text-center text-sm text-cocoa/60">
        Looking up your order…
      </div>
    );
  }

  if (!order) {
    return (
      <section className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-lg rounded-3xl border border-line bg-paper p-8 text-center">
          <p className="eyebrow text-leaf">Order {reference}</p>
          <h1 className="display-md mt-3">We cannot show that order here.</h1>
          <p className="mt-3 text-sm leading-relaxed text-cocoa/80">
            The confirmation view keeps order details in the browser you ordered from.
            Use the tracking page to look it up with your reference and email instead.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/track" className="btn btn-primary">Track an order</Link>
            <Link href="/shop" className="btn btn-outline">Back to the shop</Link>
          </div>
        </div>
      </section>
    );
  }

  const statusIndex = steps.findIndex((step) => step.key === order.status);
  const cancelled = order.status === "cancelled";
  const isPickup = order.fulfilment === "pickup";

  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-12 md:py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2 text-leaf">
                <Check size={14} /> Order received
              </p>
              <h1 className="display-lg mt-3">
                Thank you, {order.customer.name.split(" ")[0]}.
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-cocoa">
                {cancelled
                  ? "This order has been cancelled. If that was not expected, contact us and we will sort it out."
                  : `We have saved your ${isPickup ? "pickup" : "delivery"} for ${slotDate(order.pickupDate)} at ${order.pickupSlot}. We will message you if anything changes.`}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-paper px-5 py-4 md:text-right">
              <p className="eyebrow text-[0.55rem] text-cocoa/55">Order reference</p>
              <p className="mt-1 font-display text-2xl tracking-wide">{order.reference}</p>
              <p className="mt-1 text-[0.65rem] text-cocoa/50">Placed {dateShort(order.createdAt)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-12 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">
        <div>
          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="font-display text-2xl">Order status</h2>
            {cancelled ? (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                This order was cancelled. Call us on {business.phone} if you need help.
              </div>
            ) : (
              <ol className="mt-5 space-y-0">
                {steps.map((step, index) => {
                  const done = index <= statusIndex;
                  const current = index === statusIndex;
                  return (
                    <li key={step.key} className="relative flex gap-4 pb-6 last:pb-0">
                      {index < steps.length - 1 && (
                        <span
                          className={`absolute left-[11px] top-6 h-full w-px ${
                            index < statusIndex ? "bg-pine" : "bg-line"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-[1] mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
                          done
                            ? "border-pine bg-pine text-cream"
                            : "border-line bg-cream text-transparent"
                        }`}
                      >
                        <Check size={12} />
                      </span>
                      <div>
                        <p className={`text-sm font-semibold ${current ? "text-coral" : ""}`}>
                          {step.label}
                          {current && <span className="ml-2 text-[0.6rem] uppercase tracking-[0.14em] text-coral">Current</span>}
                        </p>
                        <p className="mt-0.5 text-[0.78rem] leading-relaxed text-cocoa/70">
                          {step.key === "ready"
                            ? isPickup
                              ? "Packed and waiting at the counter."
                              : "Packed and out with the rider."
                            : step.copy}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
            <p className="mt-5 border-t border-line pt-4 text-[0.7rem] text-cocoa/60">
              Only the shop can change the status. Keep your reference handy if you need to
              get in touch.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-paper">
            <div className="border-b border-line px-6 py-4">
              <h2 className="font-display text-2xl">What&rsquo;s in the bag</h2>
            </div>
            <ul className="divide-y divide-line/70 px-6">
              {order.items.map((item, index) => {
                const product = products.find((p) => p.id === item.productId);
                return (
                  <li key={`${item.productId}-${item.variant}-${index}`} className="flex items-center gap-4 py-4">
                    {product && (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <ProductArt art={product.art} name={item.name} className="h-full w-full" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-[0.72rem] text-cocoa/60">{item.variant} · {peso(item.unitPrice)} × {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold">{peso(item.unitPrice * item.quantity)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-2 border-t border-line px-6 py-4 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{peso(order.subtotal)}</span></div>
              <div className="flex justify-between text-cocoa/70">
                <span>{isPickup ? "Pickup" : "Delivery"}</span>
                <span>{order.deliveryFee === 0 ? "Free" : peso(order.deliveryFee)}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <span className="text-[0.75rem] font-semibold uppercase tracking-[0.06em]">Total</span>
                <span className="font-display text-2xl">{peso(order.total)}</span>
              </div>
              <p className="pt-1 text-[0.68rem] text-cocoa/55">
                Payment: {order.payment === "gcash" ? "GCash transfer" : "Cash / card on collection"}.
                Nothing was charged online.
              </p>
            </div>
          </div>

          {order.notes && (
            <div className="mt-6 rounded-2xl border-l-2 border-coral bg-paper px-4 py-3">
              <p className="eyebrow text-[0.55rem] text-cocoa/55">Your note</p>
              <p className="mt-1 text-sm text-cocoa">{order.notes}</p>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="eyebrow text-leaf">{isPickup ? "Pickup details" : "Delivery details"}</h2>
            <p className="mt-3 flex items-start gap-2.5 text-sm">
              <Clock size={16} className="mt-0.5 shrink-0 text-coral" />
              <span>
                <strong className="font-semibold">{dateLong(order.pickupDate)}</strong>
                <span className="mt-0.5 block text-cocoa/70">{order.pickupSlot}</span>
              </span>
            </p>
            <p className="mt-3 flex items-start gap-2.5 text-sm">
              <Pin size={16} className="mt-0.5 shrink-0 text-coral" />
              <span>
                {isPickup ? business.address : order.address}
                {isPickup && (
                  <span className="mt-1 block text-[0.7rem] text-cocoa/55">{business.addressNote}</span>
                )}
              </span>
            </p>
            {isPickup && (
              <p className="mt-3 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-cocoa/65">
                Give your reference at the counter. Running late? Call us and we will hold
                your bag for two hours.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="eyebrow text-leaf">We&rsquo;ll contact you at</h2>
            <p className="mt-3 flex items-center gap-2.5 text-sm">
              <Mail size={15} className="shrink-0 text-coral" /> {order.customer.email}
            </p>
            <p className="mt-2 flex items-center gap-2.5 text-sm">
              <Phone size={15} className="shrink-0 text-coral" /> {order.customer.phone}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <PrintButton />
              <Link href="/contact" className="btn btn-primary">Need to change something?</Link>
              <Link href="/track" className="text-center text-[0.72rem] text-cocoa/65 underline-offset-2 hover:underline">
                Track another order
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-amber/40 bg-[#f8efdc] p-5 text-[0.72rem] leading-relaxed text-cocoa">
            <strong>Demo notice.</strong> This order is a simulated record for the demo back
            office. Nothing ships, nothing is charged, and the address shown is fictional.
          </div>
        </aside>
      </section>
    </>
  );
}
