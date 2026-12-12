import { NextResponse } from "next/server";
import { business } from "@/lib/content";
import { getDb, makeReference, updateDb } from "@/lib/db";
import { clean, isEmail, isPhone, money } from "@/lib/validation";
import { pickupSlotsForDate } from "@/lib/schedule";
import type { Order, OrderItem } from "@/lib/types";

const PAYMENTS = ["cash-on-pickup", "gcash"] as const;

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return false;
  const now = new Date();
  const earliest = new Date(now);
  earliest.setHours(0, 0, 0, 0);
  if (now.getHours() >= 14) earliest.setDate(earliest.getDate() + 1);
  while (earliest.getDay() === 1) earliest.setDate(earliest.getDate() + 1);
  const limit = new Date(now);
  limit.setHours(0, 0, 0, 0);
  limit.setDate(limit.getDate() + 22);
  return parsed >= earliest && parsed <= limit && parsed.getDay() !== 1;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const customerRaw = (body.customer ?? {}) as Record<string, unknown>;
  const customer = {
    name: clean(customerRaw.name, 80),
    email: clean(customerRaw.email, 120).toLowerCase(),
    phone: clean(customerRaw.phone, 20),
  };
  const fulfilment = body.fulfilment === "delivery" ? "delivery" : "pickup";
  const address = clean(body.address, 300);
  const notes = clean(body.notes, 400);
  const pickupDate = clean(body.pickupDate, 10);
  const pickupSlot = clean(body.pickupSlot, 20);
  const payment = PAYMENTS.includes(body.payment as (typeof PAYMENTS)[number])
    ? (body.payment as Order["payment"])
    : "cash-on-pickup";

  const fields: Record<string, string> = {};
  if (customer.name.length < 2) fields.name = "Please enter your full name.";
  if (!isEmail(customer.email)) fields.email = "Enter a valid email address.";
  if (!isPhone(customer.phone)) fields.phone = "Enter a valid PH mobile number.";
  if (fulfilment === "delivery" && address.length < 12)
    fields.address = "Enter a complete delivery address.";
  if (!validDate(pickupDate))
    fields.pickupDate = "Choose a date within the next three weeks (we're closed Mondays).";
  if (!pickupSlotsForDate(pickupDate).includes(pickupSlot))
    fields.pickupSlot = "Choose a time slot within the shop's hours for that day.";
  if (Object.keys(fields).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields }, { status: 422 });
  }

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
  if (rawItems.length === 0) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 422 });
  }

  // Prices come from the catalogue, never from the client.
  const db = getDb();
  const items: OrderItem[] = [];
  let subtotal = 0;

  for (const raw of rawItems as Record<string, unknown>[]) {
    const quantity = Number(raw.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return NextResponse.json({ error: "Invalid quantity in your bag." }, { status: 422 });
    }
    const product = db.products.find((p) => p.id === raw.productId);
    if (!product || !product.available) {
      return NextResponse.json(
        { error: "One of those items just sold out. Please review your bag." },
        { status: 409 },
      );
    }
    const variant = product.variants.find((v) => v.label === raw.variant) ?? product.variants[0];
    if (!variant) {
      return NextResponse.json({ error: "That item is not available today." }, { status: 409 });
    }
    const unitPrice = money(variant.price);
    subtotal += unitPrice * quantity;
    items.push({
      productId: product.id,
      name: product.name,
      variant: variant.label,
      unitPrice,
      quantity,
    });
  }

  const deliveryFee =
    fulfilment === "delivery" && subtotal < business.freeDeliveryOver ? business.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  let reference = makeReference();
  while (db.orders.some((order) => order.reference === reference)) {
    reference = makeReference();
  }

  const order: Order = {
    id: crypto.randomUUID(),
    reference,
    createdAt: new Date().toISOString(),
    customer,
    fulfilment,
    address: fulfilment === "delivery" ? address : undefined,
    notes: notes || undefined,
    items,
    subtotal,
    deliveryFee,
    total,
    status: "pending",
    payment,
    pickupDate,
    pickupSlot,
  };

  // Kept in memory for the back office. Resets when the serverless instance
  // recycles — see the README for what a real deployment would use instead.
  updateDb((store) => {
    store.orders.push(order);
  });

  return NextResponse.json({ order }, { status: 201 });
}
