import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { updateDb } from "@/lib/db";
import { clean } from "@/lib/validation";
import type { OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = ["pending", "confirmed", "ready", "completed", "cancelled"];

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const id = clean(body.id, 60);
  const status = clean(body.status, 20) as OrderStatus;
  if (!STATUSES.includes(status)) {
    return NextResponse.json({ error: "Unknown order status." }, { status: 422 });
  }

  const order = updateDb((db) => db.orders.find((item) => item.id === id));
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  updateDb(() => {
    order.status = status;
  });

  return NextResponse.json({ order });
}
