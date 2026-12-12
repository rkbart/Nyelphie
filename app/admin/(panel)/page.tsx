import Link from "next/link";
import { ArrowRight, Bag, Mail, Paw } from "@/components/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import { getDb } from "@/lib/db";
import { dateShort, peso } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  const db = getDb();
  const validOrders = db.orders.filter((order) => order.status !== "cancelled");
  const revenue = validOrders.reduce((sum, order) => sum + order.total, 0);
  const pending = db.orders.filter((order) => order.status === "pending").length;
  const newMessages = db.inquiries.filter((item) => item.status === "new").length;
  const recentOrders = [...db.orders]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);
  const recentMessages = db.inquiries.slice(0, 4);

  const stats = [
    { label: "Order value", value: peso(revenue), note: `${validOrders.length} non-cancelled orders` },
    { label: "Orders to action", value: String(pending), note: "Awaiting confirmation" },
    { label: "New messages", value: String(newMessages), note: `${db.inquiries.length} total` },
    { label: "Products live", value: String(db.products.filter((p) => p.available).length), note: `${db.products.length} in catalogue` },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-leaf">Overview</p>
          <h1 className="display-md mt-2">Good morning, Nikki.</h1>
          <p className="mt-2 text-sm text-cocoa/65">
            {new Date().toLocaleDateString("en-PH", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
        <Link href="/admin/products" className="btn btn-primary self-start sm:self-auto">
          Manage products <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-line bg-paper p-5">
            <p className="eyebrow text-[0.55rem] text-cocoa/50">{stat.label}</p>
            <p className="mt-2 font-display text-3xl">{stat.value}</p>
            <p className="mt-1 text-[0.68rem] text-cocoa/50">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-line bg-paper">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Bag size={17} className="text-leaf" /> Recent orders
            </h2>
            <Link href="/admin/orders" className="text-[0.7rem] font-semibold text-leaf hover:text-pine">
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-cocoa/55">
              No orders yet. Place a test order from the shop to see one here.
            </p>
          ) : (
            <ul className="divide-y divide-line/70">
              {recentOrders.map((order) => (
                <li key={order.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.8rem] font-semibold">{order.reference}</p>
                    <p className="mt-0.5 text-[0.68rem] text-cocoa/55">
                      {order.customer.name} · {dateShort(order.createdAt)} · {order.items.length} item{order.items.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <p className="text-[0.8rem] font-semibold">{peso(order.total)}</p>
                  <StatusBadge status={order.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-paper">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Mail size={17} className="text-leaf" /> Messages
            </h2>
            <Link href="/admin/inquiries" className="text-[0.7rem] font-semibold text-leaf hover:text-pine">
              View all
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-cocoa/55">
              No messages yet. Send one through the contact form to test it.
            </p>
          ) : (
            <ul className="divide-y divide-line/70">
              {recentMessages.map((message) => (
                <li key={message.id} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-[0.8rem] font-semibold">{message.name}</p>
                    <StatusBadge status={message.status} />
                  </div>
                  <p className="mt-0.5 text-[0.68rem] text-cocoa/55">{message.subject}</p>
                  <p className="mt-1 line-clamp-1 text-[0.7rem] text-cocoa/60">{message.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { href: "/admin/orders", title: "Confirm orders", copy: "Move new orders to confirmed or ready.", icon: <Bag size={16} /> },
          { href: "/admin/products", title: "Edit the pantry", copy: "Change prices, stock and badges.", icon: <Paw size={16} /> },
          { href: "/shop", title: "View the shop", copy: "See changes exactly as customers do.", icon: <ArrowRight size={16} /> },
        ].map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-leaf"
          >
            <div>
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold">{action.icon}{action.title}</p>
              <p className="mt-1 text-[0.68rem] text-cocoa/55">{action.copy}</p>
            </div>
            <ArrowRight size={15} className="shrink-0 text-cocoa/35 transition-transform group-hover:translate-x-0.5 group-hover:text-leaf" />
          </Link>
        ))}
      </div>

      <p className="mt-8 border-t border-line pt-4 text-[0.68rem] leading-relaxed text-cocoa/50">
        Dated orders and messages are seeded demo data. Overview refreshes as real orders
        and messages come in.
      </p>
    </div>
  );
}
