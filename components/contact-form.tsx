"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@/components/icons";
import { inquirySubjects } from "@/lib/inquiry-subjects";

export function ContactForm({
  defaultSubject = inquirySubjects[0],
  intro,
}: {
  defaultSubject?: string;
  intro?: string;
}) {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    subject: defaultSubject,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function set(key: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (fields.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = "Enter a valid email address.";
    if (fields.phone && !/^(\+63|0)9\d{9}$/.test(fields.phone.replace(/[\s-]/g, "")))
      next.phone = "Use a PH mobile number, or leave this blank.";
    if (fields.message.trim().length < 10)
      next.message = "Tell us a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setFeedback("");
    if (!validate()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || "Message could not be sent.");
      }
      setStatus("sent");
      setFeedback(data.message);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-leaf/40 bg-paper p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-pine text-cream">
          <Check size={22} />
        </span>
        <h2 className="mt-4 font-display text-2xl">Message received.</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cocoa/80">{feedback}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFields({ name: "", email: "", phone: "", subject: defaultSubject, message: "", website: "" });
          }}
          className="btn btn-outline mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-paper p-6 md:p-8">
      {intro && <p className="mb-5 text-sm leading-relaxed text-cocoa/80">{intro}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">Your name</label>
          <input
            id="c-name" name="name" autoComplete="name"
            value={fields.name} onChange={(e) => set("name", e.target.value)}
            className={`field ${errors.name ? "border-red-600" : ""}`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="label">Email</label>
          <input
            id="c-email" name="email" type="email" autoComplete="email"
            value={fields.email} onChange={(e) => set("email", e.target.value)}
            className={`field ${errors.email ? "border-red-600" : ""}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="label">Mobile <span className="normal-case tracking-normal text-cocoa/50">(optional)</span></label>
          <input
            id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="0917 555 0186"
            value={fields.phone} onChange={(e) => set("phone", e.target.value)}
            className={`field ${errors.phone ? "border-red-600" : ""}`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="c-subject" className="label">What&rsquo;s it about?</label>
          <select
            id="c-subject" name="subject"
            value={fields.subject} onChange={(e) => set("subject", e.target.value)}
            className="field"
          >
            {inquirySubjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="label">Message</label>
          <textarea
            id="c-message" name="message" rows={5} maxLength={2000}
            placeholder="Your pet's age and weight, breed, allergies, or the date you had in mind — the more detail the better."
            value={fields.message} onChange={(e) => set("message", e.target.value)}
            className={`field resize-none ${errors.message ? "border-red-600" : ""}`}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="c-website">Website</label>
          <input
            id="c-website" name="website" tabIndex={-1} autoComplete="off"
            value={fields.website} onChange={(e) => set("website", e.target.value)}
          />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
          {feedback}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary">
          {status === "sending" ? "Sending…" : "Send message"} <ArrowRight size={16} />
        </button>
        <p className="text-[0.7rem] text-cocoa/60">
          Messages land in the demo back office, not a real inbox.
        </p>
      </div>
    </form>
  );
}
