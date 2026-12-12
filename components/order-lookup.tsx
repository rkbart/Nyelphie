"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock, Pin } from "@/components/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import { peso, slotDate } from "@/lib/format";

type TrackedOrder = {
  reference: string;
  createdAt: string;
  status: string;
  fulfilment: "pickup" | "delivery";
  pickupDate: string;
  pickupSlot: string;
  firstName: string;
  items: { name: string; variant: string; unitPrice: number; quantity: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
};

export function OrderLookup() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setOrder(null);
    setBusy(true);
    try {
      const response = await fetch(
        `/api/orders/${encodeURIComponent(reference.trim().toUpperCase())}?email=${encodeURIComponent(email.trim())}`,
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Lookup failed.");
      setOrder(data.order as TrackedOrder);
    } catch (lookupError) {
      setError(lookupError instanceof Error ? lookupError.message : "Lookup failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form onSubmit={submit} className="rounded-3xl border border-line bg-paper p-6 md:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="track-ref" className="label">Order reference</label>
            <input
              id="track-ref" name="reference" placeholder="NYL-XXXXX" required
              value={reference} onChange={(e) => setReference(e.target.value.toUpperCase())}
              className="field uppercase" autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor="track-email" className="label">Email used at checkout</label>
            <input
              id="track-email" name="email" type="email" autoComplete="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="field"
            />
          </div>
        </div>
        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn btn-primary mt-5 w-full sm:w-auto">
          {busy ? "Looking…" : "Track my order"} <ArrowRight size={15} />
        </button>
        <p className="mt-3 text-[0.7rem] text-cocoa/60">
          Your reference starts with &ldquo;NYL-&rdquo; and is on your confirmation page.
        </p>
      </form>

      {order && (
        <article className="mt-6 rounded-3xl border border-line bg-paper p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-semibold">{order.reference}</p>
              <p className="mt-0.5 text-[0.7rem] text-cocoa/55">
                For {order.firstName} · {order.items.length} item{order.items.length > 1 ? "s" : ""}
              </p>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <p className="mt-4 flex items-start gap-2.5 text-sm">
            <Clock size={16} className="mt-0.5 shrink-0 text-coral" />
            <span>
              {order.fulfilment === "pickup" ? "Pickup" : "Delivery"} on{" "}
              <strong className="font-semibold">{slotDate(order.pickupDate)}</strong> at{" "}
              {order.pickupSlot}
            </span>
          </p>
          <p className="mt-2 flex items-start gap-2.5 text-sm">
            <Pin size={16} className="mt-0.5 shrink-0 text-coral" />
            <span>
              {order.fulfilment === "pickup"
                ? "Counter pickup — 27 Maginhawa Street, Quezon City"
                : "Delivery within Quezon City and nearby cities"}
            </span>
          </p>

          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
            {order.items.map((item, index) => (
              <li key={index} className="flex justify-between gap-3">
                <span>
                  {item.quantity} × {item.name}
                  <span className="block text-[0.7rem] text-cocoa/55">{item.variant}</span>
                </span>
                <span className="shrink-0">{peso(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-baseline justify-between border-t border-line pt-3">
            <span className="text-[0.75rem] font-semibold uppercase tracking-[0.06em]">Total</span>
            <span className="font-display text-2xl">{peso(order.total)}</span>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[0.7rem] text-cocoa/60">
            <Check size={12} /> Status updates as the shop confirms and packs your order.
          </p>
        </article>
      )}
    </div>
  );
}
