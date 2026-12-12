import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { updateDb } from "@/lib/db";
import { clean } from "@/lib/validation";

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
  const status = clean(body.status, 20);
  if (status !== "new" && status !== "handled") {
    return NextResponse.json({ error: "Unknown message status." }, { status: 422 });
  }

  const inquiry = updateDb((db) => db.inquiries.find((item) => item.id === id));
  if (!inquiry) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }

  updateDb(() => {
    inquiry.status = status;
  });

  return NextResponse.json({ inquiry });
}
