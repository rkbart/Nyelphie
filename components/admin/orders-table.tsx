"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Search } from "@/components/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import { dateShort, peso, slotDate } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const statuses: OrderStatus[] = ["pending", "confirmed", "ready", "completed", "cancelled"];

export function OrdersTable({ initialOrders }: { initialOrders: Order[] }) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const counts = (status: OrderStatus) => orders.filter((order) => order.status === status).length;
  const filtered = orders
    .filter((order) => filter === "all" || order.status === filter)
    .filter((order) =>
      [order.reference, order.customer.name, order.customer.email]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );

  async function updateStatus(order: Order, status: OrderStatus) {
    if (status === "cancelled" && !window.confirm(`Cancel order ${order.reference}? This cannot be undone here.`)) {
      return;
    }
    const previous = order.status;
    setOrders((current) =>
      current.map((item) => (item.id === order.id ? { ...item, status } : item)),
    );
    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: order.id, status }),
      });
      if (!response.ok) throw new Error("Update failed");
      setNotice({ tone: "ok", text: `${order.reference} marked ${status}.` });
      router.refresh();
    } catch {
      setOrders((current) =>
        current.map((item) => (item.id === order.id ? { ...item, status: previous } : item)),
      );
      setNotice({ tone: "error", text: `Could not update ${order.reference}. Try again.` });
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-gold">Fulfilment</p>
          <h1 className="display-md mt-2">Orders</h1>
          <p className="mt-2 text-sm text-cocoa/65">
            {orders.length} orders · {counts("pending")} awaiting confirmation.
          </p>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-cocoa/40" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Reference, name or email"
            className="field w-full pl-9 sm:w-64"
            aria-label="Search orders"
          />
        </div>
      </div>

      {notice && (
        <p
          role="status"
          className={`mt-5 border px-4 py-2.5 text-[0.78rem] ${
            notice.tone === "ok"
              ? "border-[#c3d2b8] bg-[#e2e9dc] text-[#41562f]"
              : "border-red-300 bg-red-50 text-red-800"
          }`}
        >
          {notice.text}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          className={`border px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.06em] ${
            filter === "all" ? "border-espresso bg-espresso text-cream" : "border-line bg-paper text-cocoa/70"
          }`}
        >
          All {orders.length}
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            aria-pressed={filter === status}
            className={`border px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.06em] ${
              filter === status ? "border-espresso bg-espresso text-cream" : "border-line bg-paper text-cocoa/70"
            }`}
          >
            {status} {counts(status)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 border border-dashed border-line bg-paper px-6 py-16 text-center">
          <p className="font-display text-2xl">No orders here.</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-cocoa/60">
            Place an order from the shop, then it will appear in this list for
            confirmation.
          </p>
          <a href="/shop" target="_blank" className="btn btn-primary mt-5">
            Open the shop
          </a>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {filtered.map((order) => {
            const open = expanded === order.id;
            return (
              <article key={order.id} className="border border-line bg-paper">
                <div className="grid gap-3 p-4 md:grid-cols-[1.2fr_1.4fr_1fr_1.2fr_auto] md:items-center">
                  <div>
                    <p className="font-mono text-[0.78rem] font-semibold">{order.reference}</p>
                    <p className="mt-0.5 text-[0.65rem] text-cocoa/50">{dateShort(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-[0.8rem] font-semibold">{order.customer.name}</p>
                    <p className="text-[0.65rem] text-cocoa/55">{order.customer.email}</p>
                  </div>
                  <div className="text-[0.75rem]">
                    <p className="font-semibold">{peso(order.total)}</p>
                    <p className="text-[0.65rem] capitalize text-cocoa/55">
                      {order.fulfilment} · {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.7rem] text-cocoa/60">{slotDate(order.pickupDate)} · {order.pickupSlot}</p>
                    <div className="mt-1"><StatusBadge status={order.status} /></div>
                  </div>
                  <div className="flex items-center gap-2 md:justify-end">
                    <select
                      aria-label={`Update status for ${order.reference}`}
                      value={order.status}
                      onChange={(event) => updateStatus(order, event.target.value as OrderStatus)}
                      className="field w-auto py-2 text-[0.72rem]"
                    >
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                    <button
                      type="button"
                      onClick={() => setExpanded(open ? null : order.id)}
                      className="grid h-9 w-9 shrink-0 place-items-center border border-line"
                      aria-label={open ? "Hide order details" : "Show order details"}
                      aria-expanded={open}
                    >
                      <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </div>

                {open && (
                  <div className="grid gap-6 border-t border-line bg-cream/40 p-4 md:grid-cols-2">
                    <div>
                      <h3 className="eyebrow text-[0.55rem] text-cocoa/50">Items</h3>
                      <ul className="mt-2 space-y-1.5 text-[0.78rem]">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex justify-between gap-3">
                            <span>
                              {item.quantity} × {item.name}
                              <span className="block text-[0.65rem] text-cocoa/50">{item.variant}</span>
                            </span>
                            <span className="shrink-0">{peso(item.unitPrice * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex justify-between border-t border-line pt-2 text-[0.78rem] font-semibold">
                        <span>Total</span><span>{peso(order.total)}</span>
                      </div>
                    </div>
                    <div className="space-y-3 text-[0.78rem]">
                      <div>
                        <h3 className="eyebrow text-[0.55rem] text-cocoa/50">Contact</h3>
                        <p className="mt-1">{order.customer.phone}</p>
                        <p className="text-cocoa/60">{order.customer.email}</p>
                      </div>
                      <div>
                        <h3 className="eyebrow text-[0.55rem] text-cocoa/50">
                          {order.fulfilment === "pickup" ? "Pickup" : "Delivery address"}
                        </h3>
                        <p className="mt-1 text-cocoa/75">
                          {order.fulfilment === "pickup" ? "Counter pickup — 27 Maginhawa St, Quezon City" : order.address}
                        </p>
                      </div>
                      {order.notes && (
                        <div>
                          <h3 className="eyebrow text-[0.55rem] text-cocoa/50">Customer note</h3>
                          <p className="mt-1 text-cocoa/75">{order.notes}</p>
                        </div>
                      )}
                      <p className="text-[0.65rem] text-cocoa/45">
                        Payment: {order.payment === "gcash" ? "GCash transfer" : "On collection"}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
