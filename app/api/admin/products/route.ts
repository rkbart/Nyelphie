import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getDb, updateDb } from "@/lib/db";
import { parseProduct } from "@/lib/product-input";
import { clean } from "@/lib/validation";
import type { Product } from "@/lib/types";

async function guard() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  return null;
}

async function readBody(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Create a product. */
export async function POST(request: Request) {
  const denied = await guard();
  if (denied) return denied;

  const body = await readBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const taken = getDb().products.map((item) => item.slug);
  const parsed = parseProduct(body, taken);
  if (!parsed.data) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.fields }, { status: 422 });
  }

  const product: Product = { id: crypto.randomUUID(), ...parsed.data };
  updateDb((db) => {
    db.products.unshift(product);
  });

  return NextResponse.json({ product }, { status: 201 });
}

/** Update an existing product, including its live/featured toggles. */
export async function PATCH(request: Request) {
  const denied = await guard();
  if (denied) return denied;

  const body = await readBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const id = clean(body.id, 60);
  const current = getDb().products.find((item) => item.id === id);
  if (!current) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  // Quick toggles from the table send only the changed flag.
  if (typeof body.name !== "string") {
    updateDb(() => {
      if (typeof body.available === "boolean") current.available = body.available;
      if (typeof body.featured === "boolean") current.featured = body.featured;
    });
    return NextResponse.json({ product: current });
  }

  const taken = getDb()
    .products.filter((item) => item.id !== id)
    .map((item) => item.slug);
  const parsed = parseProduct(body, taken);
  if (!parsed.data) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.fields }, { status: 422 });
  }

  const product: Product = { id, ...parsed.data };
  updateDb((db) => {
    db.products = db.products.map((item) => (item.id === id ? product : item));
  });

  return NextResponse.json({ product });
}

/** Remove a product from the shop. */
export async function DELETE(request: Request) {
  const denied = await guard();
  if (denied) return denied;

  const body = await readBody(request);
  const id = clean(body?.id, 60);
  if (!getDb().products.some((item) => item.id === id)) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  updateDb((db) => {
    db.products = db.products.filter((item) => item.id !== id);
  });

  return NextResponse.json({ ok: true });
}
