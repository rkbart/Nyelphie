"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Mail, Phone } from "@/components/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import { dateShort } from "@/lib/format";
import type { Inquiry } from "@/lib/types";

export function InquiryManager({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const router = useRouter();
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [filter, setFilter] = useState<"all" | "new" | "handled">("all");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setInquiries(initialInquiries);
  }, [initialInquiries]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filtered = inquiries.filter((item) => filter === "all" || item.status === filter);

  async function toggle(inquiry: Inquiry) {
    const status = inquiry.status === "new" ? "handled" : "new";
    setInquiries((current) =>
      current.map((item) => (item.id === inquiry.id ? { ...item, status } : item)),
    );
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiry.id, status }),
      });
      if (!response.ok) throw new Error("Update failed");
      setNotice(status === "handled" ? "Marked as handled." : "Moved back to new.");
      router.refresh();
    } catch {
      setInquiries((current) =>
        current.map((item) => (item.id === inquiry.id ? { ...item, status: inquiry.status } : item)),
      );
      setNotice("Could not update that message. Try again.");
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-gold">Inbox</p>
          <h1 className="display-md mt-2">Messages</h1>
          <p className="mt-2 text-sm text-cocoa/65">
            {inquiries.length} messages · {inquiries.filter((item) => item.status === "new").length} new.
          </p>
        </div>
        <div className="flex gap-1.5">
          {(["all", "new", "handled"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={`border px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.06em] ${
                filter === value ? "border-espresso bg-espresso text-cream" : "border-line bg-paper text-cocoa/70"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {notice && <p role="status" className="mt-5 border border-line bg-paper px-4 py-2.5 text-[0.78rem]">{notice}</p>}

      {filtered.length === 0 ? (
        <div className="mt-6 border border-dashed border-line bg-paper px-6 py-16 text-center">
          <p className="font-display text-2xl">Nothing in the inbox.</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-cocoa/60">
            Send a message through the contact form and it will land here.
          </p>
          <a href="/contact" target="_blank" className="btn btn-primary mt-5">Open contact page</a>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {filtered.map((inquiry) => (
            <article key={inquiry.id} className="border border-line bg-paper p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-xl">{inquiry.name}</h2>
                    <StatusBadge status={inquiry.status} />
                  </div>
                  <p className="mt-1 text-[0.68rem] text-cocoa/50">
                    {inquiry.subject} · {dateShort(inquiry.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(inquiry)}
                  className="flex items-center gap-1.5 border border-line px-3 py-1.5 text-[0.68rem] font-semibold hover:border-espresso"
                >
                  <Check size={13} />
                  {inquiry.status === "new" ? "Mark handled" : "Reopen"}
                </button>
              </div>

              <p className="mt-4 whitespace-pre-line text-[0.82rem] leading-relaxed text-cocoa/80">
                {inquiry.message}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line pt-3 text-[0.72rem]">
                <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1.5 hover:text-gold">
                  <Mail size={13} /> {inquiry.email}
                </a>
                {inquiry.phone && (
                  <a href={`tel:${inquiry.phone}`} className="flex items-center gap-1.5 hover:text-gold">
                    <Phone size={13} /> {inquiry.phone}
                  </a>
                )}
                <a
                  href={`mailto:${inquiry.email}?subject=Re: ${encodeURIComponent(inquiry.subject)}`}
                  className="ml-auto text-[0.7rem] font-semibold text-gold hover:text-espresso"
                >
                  Reply by email →
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
