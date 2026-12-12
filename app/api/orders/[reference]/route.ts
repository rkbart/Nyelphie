import { NextResponse } from "next/server";
import { findOrder } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  const { reference } = await params;
  const email = new URL(request.url).searchParams.get("email")?.trim().toLowerCase() ?? "";

  const order = findOrder(reference.trim().toUpperCase());
  if (!order || !email || order.customer.email !== email) {
    return NextResponse.json(
      { error: "We couldn't match that reference and email." },
      { status: 404 },
    );
  }

  // Tracking shows status and items, never the customer's contact details.
  return NextResponse.json({
    order: {
      reference: order.reference,
      createdAt: order.createdAt,
      status: order.status,
      fulfilment: order.fulfilment,
      pickupDate: order.pickupDate,
      pickupSlot: order.pickupSlot,
      firstName: order.customer.name.split(" ")[0],
      items: order.items,
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      total: order.total,
    },
  });
}
