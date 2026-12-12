import { NextResponse } from "next/server";
import { updateDb } from "@/lib/db";
import { inquirySubjects } from "@/lib/inquiry-subjects";
import { clean, isEmail, isPhone } from "@/lib/validation";
import type { Inquiry } from "@/lib/types";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 40)) {
    return NextResponse.json({ error: "Message could not be sent." }, { status: 400 });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 20);
  const subject = clean(body.subject, 60);
  const message = clean(body.message, 2000);

  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Please enter your name.";
  if (!isEmail(email)) fields.email = "Enter a valid email address.";
  if (phone && !isPhone(phone)) fields.phone = "Use a PH mobile number, or leave this blank.";
  if (!inquirySubjects.includes(subject as (typeof inquirySubjects)[number]))
    fields.subject = "Choose a subject.";
  if (message.length < 10) fields.message = "Tell us a little more (at least 10 characters).";

  if (Object.keys(fields).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields }, { status: 422 });
  }

  const inquiry: Inquiry = {
    id: crypto.randomUUID(),
    name,
    email,
    phone: phone || undefined,
    subject,
    message,
    createdAt: new Date().toISOString(),
    status: "new",
  };

  updateDb((db) => {
    db.inquiries.push(inquiry);
  });

  return NextResponse.json(
    {
      message:
        "Message received. We usually reply the same day — often within a couple of hours during shop hours.",
    },
    { status: 201 },
  );
}
