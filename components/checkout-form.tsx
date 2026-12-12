"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ProductArt } from "@/components/product-art";
import { ArrowRight, Check, Clock, Pin } from "@/components/icons";
import { appendStore, ORDERS_KEY } from "@/lib/client-store";
import { business } from "@/lib/content";
import { peso } from "@/lib/format";
import { pickupSlotsForDate } from "@/lib/schedule";

const DELIVERY_FEE = business.deliveryFee;
const FREE_OVER = business.freeDeliveryOver;

type Fields = {
  name: string;
  email: string;
  phone: string;
  fulfilment: "pickup" | "delivery";
  address: string;
  pickupDate: string;
  pickupSlot: string;
  payment: "cash-on-pickup" | "gcash";
  notes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const localDate = (date: Date) =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const nextDispatch = () => {
  const date = new Date();
  date.setDate(date.getDate() + (date.getHours() >= 16 ? 2 : 1));
  while (date.getDay() === 1) date.setDate(date.getDate() + 1);
  return localDate(date);
};

export function CheckoutForm() {
  const router = useRouter();
  const { lines, ready, subtotal, clear } = useCart();
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    fulfilment: "pickup",
    address: "",
    pickupDate: "",
    pickupSlot: "",
    payment: "cash-on-pickup",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");
  const placed = useRef(false);

  useEffect(() => {
    setMinDate(nextDispatch());
    const max = new Date();
    max.setDate(max.getDate() + 21);
    setMaxDate(localDate(max));
  }, []);

  useEffect(() => {
    if (ready && lines.length === 0 && !placed.current) router.replace("/cart");
  }, [ready, lines.length, router]);

  const deliveryFee = fields.fulfilment === "delivery" && subtotal < FREE_OVER ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;
  const availableSlots = pickupSlotsForDate(fields.pickupDate);

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => {
      const next = { ...current, [key]: value };
      if (key === "pickupDate" && !pickupSlotsForDate(String(value)).includes(next.pickupSlot)) {
        next.pickupSlot = "";
      }
      return next;
    });
    setErrors((current) => ({ ...current, [key]: undefined }));
    setServerError("");
  }

  function validate(): boolean {
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = "Enter a valid email address.";
    if (!/^(\+63|0)9\d{9}$/.test(fields.phone.replace(/[\s-]/g, "")))
      next.phone = "Use a PH mobile number, like 0917 555 0142.";
    if (fields.fulfilment === "delivery" && fields.address.trim().length < 12)
      next.address = "Add a complete delivery address (street, barangay, city).";
    if (!fields.pickupDate) {
      next.pickupDate = "Choose a date.";
    } else if (new Date(fields.pickupDate + "T00:00:00").getDay() === 1) {
      next.pickupDate = "We're closed Mondays — choose another day.";
    }
    if (!fields.pickupSlot) {
      next.pickupSlot = "Choose a time slot.";
    } else if (!pickupSlotsForDate(fields.pickupDate).includes(fields.pickupSlot)) {
      next.pickupSlot = "Choose a time slot within the shop's hours that day.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = document.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      first?.focus({ preventScroll: true });
    }
    return Object.keys(next).length === 0;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setServerError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: fields.name, email: fields.email, phone: fields.phone },
          fulfilment: fields.fulfilment,
          address: fields.address,
          notes: fields.notes,
          payment: fields.payment,
          pickupDate: fields.pickupDate,
          pickupSlot: fields.pickupSlot,
          items: lines.map((line) => ({
            productId: line.productId,
            variant: line.variant,
            quantity: line.quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || "We couldn't place that order. Try again.");
      }
      placed.current = true;
      if (data.order) appendStore(ORDERS_KEY, data.order);
      clear();
      router.push(`/order/${data.order.reference}`);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <div className="container-x py-24 text-center text-sm text-cocoa/60">Loading checkout…</div>;
  }

  return (
    <form onSubmit={submit} noValidate className="container-x grid gap-12 pb-24 pt-10 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">
      <div className="space-y-10">
        <fieldset>
          <legend className="flex items-baseline gap-3 font-display text-2xl">
            <span className="eyebrow text-gold">01</span> Contact details
          </legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="label">Full name</label>
              <input
                id="name" name="name" autoComplete="name"
                value={fields.name} onChange={(e) => set("name", e.target.value)}
                className={`field ${errors.name ? "border-red-600" : ""}`}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && <p id="name-error" className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input
                id="email" name="email" type="email" autoComplete="email"
                value={fields.email} onChange={(e) => set("email", e.target.value)}
                className={`field ${errors.email ? "border-red-600" : ""}`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && <p id="email-error" className="mt-1 text-xs text-red-700">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="label">Mobile number</label>
              <input
                id="phone" name="phone" type="tel" autoComplete="tel" placeholder="0917 555 0142"
                value={fields.phone} onChange={(e) => set("phone", e.target.value)}
                className={`field ${errors.phone ? "border-red-600" : ""}`}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && <p id="phone-error" className="mt-1 text-xs text-red-700">{errors.phone}</p>}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="flex items-baseline gap-3 font-display text-2xl">
            <span className="eyebrow text-gold">02</span> Pickup or delivery
          </legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {([
              { value: "pickup", title: "Pickup", copy: "Free · 27 Maginhawa St, QC", icon: <Pin size={16} /> },
              { value: "delivery", title: "Delivery", copy: `₱${DELIVERY_FEE} · free over ₱${FREE_OVER.toLocaleString()}`, icon: <Clock size={16} /> },
            ] as const).map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  fields.fulfilment === option.value
                    ? "border-espresso bg-paper"
                    : "border-line bg-transparent hover:border-cocoa/50"
                }`}
              >
                <input
                  type="radio" name="fulfilment" value={option.value}
                  checked={fields.fulfilment === option.value}
                  onChange={() => set("fulfilment", option.value)}
                  className="mt-1 accent-[#2b1d14]"
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-semibold">{option.icon}{option.title}</span>
                  <span className="mt-0.5 block text-[0.72rem] text-cocoa/60">{option.copy}</span>
                </span>
              </label>
            ))}
          </div>

          {fields.fulfilment === "delivery" && (
            <div className="mt-4">
              <label htmlFor="address" className="label">Delivery address</label>
              <textarea
                id="address" name="address" rows={3}
                placeholder="Unit / house number, street, barangay, city"
                value={fields.address} onChange={(e) => set("address", e.target.value)}
                className={`field resize-none ${errors.address ? "border-red-600" : ""}`}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "address-error" : undefined}
              />
              {errors.address && <p id="address-error" className="mt-1 text-xs text-red-700">{errors.address}</p>}
              <p className="mt-2 text-[0.7rem] text-cocoa/55">
                We deliver across Quezon City, Pasig, Marikina, San Juan and Mandaluyong.
                Other areas may incur a higher fee — we&rsquo;ll message you before confirming.
              </p>
            </div>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pickupDate" className="label">
                {fields.fulfilment === "delivery" ? "Delivery date" : "Pickup date"}
              </label>
              <input
                id="pickupDate" name="pickupDate" type="date"
                min={minDate} max={maxDate}
                value={fields.pickupDate} onChange={(e) => set("pickupDate", e.target.value)}
                className={`field ${errors.pickupDate ? "border-red-600" : ""}`}
                aria-invalid={Boolean(errors.pickupDate)}
                aria-describedby={errors.pickupDate ? "date-error" : undefined}
              />
              {errors.pickupDate && <p id="date-error" className="mt-1 text-xs text-red-700">{errors.pickupDate}</p>}
            </div>
            <div>
              <label htmlFor="pickupSlot" className="label">Time slot</label>
              <select
                id="pickupSlot" name="pickupSlot"
                value={fields.pickupSlot} onChange={(e) => set("pickupSlot", e.target.value)}
                disabled={!fields.pickupDate}
                className={`field ${errors.pickupSlot ? "border-red-600" : ""} disabled:opacity-60`}
                aria-invalid={Boolean(errors.pickupSlot)}
                aria-describedby={errors.pickupSlot ? "slot-error" : undefined}
              >
                <option value="">
                  {fields.pickupDate ? "Choose a slot" : "Choose a date first"}
                </option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
              {errors.pickupSlot && <p id="slot-error" className="mt-1 text-xs text-red-700">{errors.pickupSlot}</p>}
            </div>
          </div>
          <p className="mt-2 text-[0.7rem] text-cocoa/55">
            Orders close at 2pm for same-day delivery. We are open Tuesday to Sunday; Monday is closed.
          </p>
        </fieldset>

        <fieldset>
          <legend className="flex items-baseline gap-3 font-display text-2xl">
            <span className="eyebrow text-gold">03</span> Payment
          </legend>
          <div className="mt-5 space-y-3">
            {([
              { value: "cash-on-pickup", title: "Pay on collection", copy: "Cash, card, GCash or Maya when you pick up or receive your order." },
              { value: "gcash", title: "GCash transfer", copy: "We'll send the GCash details once your order is confirmed." },
            ] as const).map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-start gap-3 border p-4 ${
                  fields.payment === option.value ? "border-espresso bg-paper" : "border-line hover:border-cocoa/50"
                }`}
              >
                <input
                  type="radio" name="payment" value={option.value}
                  checked={fields.payment === option.value}
                  onChange={() => set("payment", option.value)}
                  className="mt-1 accent-[#2b1d14]"
                />
                <span>
                  <span className="block text-sm font-semibold">{option.title}</span>
                  <span className="mt-0.5 block text-[0.72rem] text-cocoa/60">{option.copy}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="flex items-baseline gap-3 font-display text-2xl">
            <span className="eyebrow text-gold">04</span> Anything else?
          </legend>
          <div className="mt-5">
            <label htmlFor="notes" className="label">Order notes (optional)</label>
            <textarea
              id="notes" name="notes" rows={3} maxLength={400}
              placeholder="Cake message, allergies, office delivery instructions…"
              value={fields.notes} onChange={(e) => set("notes", e.target.value)}
              className="field resize-none"
            />
            <p className="mt-1 text-right text-[0.65rem] text-cocoa/45">{fields.notes.length}/400</p>
          </div>
        </fieldset>

        {serverError && (
          <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {serverError}
          </p>
        )}
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-line bg-paper">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">Your order</h2>
          </div>
          <ul className="max-h-[280px] divide-y divide-line/70 overflow-auto px-5">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-3 py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                  <ProductArt art={line.art} name={line.name} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.8rem] font-semibold">{line.name}</p>
                  <p className="text-[0.68rem] text-cocoa/55">{line.variant} · ×{line.quantity}</p>
                </div>
                <p className="text-[0.8rem] font-semibold">{peso(line.unitPrice * line.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-line px-5 py-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{peso(subtotal)}</span></div>
            <div className="flex justify-between text-cocoa/70">
              <span>{fields.fulfilment === "pickup" ? "Pickup" : "Delivery"}</span>
              <span>{deliveryFee === 0 ? "Free" : peso(deliveryFee)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <span className="text-[0.75rem] font-semibold uppercase tracking-[0.08em]">Total</span>
              <span className="font-display text-2xl">{peso(total)}</span>
            </div>
          </div>
          <div className="border-t border-line p-5">
            <button type="submit" disabled={submitting} className="btn btn-primary w-full">
              {submitting ? "Placing order…" : "Place order"} <ArrowRight size={16} />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[0.65rem] text-cocoa/50">
              <Check size={12} /> No card details collected online
            </p>
            <Link href="/cart" className="mt-3 block text-center text-[0.7rem] text-cocoa/60 underline-offset-2 hover:underline">
              Edit your bag
            </Link>
          </div>
        </div>
      </aside>
    </form>
  );
}
