import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Paw } from "@/components/icons";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions & answers",
  description:
    "Delivery areas, pickup, grooming bookings, food advice, returns, subscriptions and payments at Nyelphie Pet Supplies, Quezon City.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow flex items-center gap-2 text-leaf">
            <Paw size={14} /> Help centre
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="display-lg max-w-2xl">
              Questions, <span className="text-coral">answered straight.</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-cocoa md:text-right">
              If the answer you need is not here, send a message — we reply the same day
              during shop hours.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq, index) => (
            <details key={faq.q} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <h2 className="font-display text-xl leading-snug md:text-2xl">{faq.q}</h2>
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-leaf transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-[0.9rem] leading-relaxed text-cocoa/85">{faq.a}</p>
            </details>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="font-display text-2xl">Still stuck?</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa/85">
              Message us with your pet&rsquo;s details and we will answer properly rather
              than with a canned reply.
            </p>
            <div className="mt-5 space-y-3">
              <Link href="/contact" className="btn btn-primary w-full">
                Contact the shop <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn btn-outline w-full">
                Book a groom
              </Link>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-line/70 px-4 py-3 text-[0.72rem] leading-relaxed text-cocoa/70">
            Demo notice: this site sells nothing real. Orders, payments and bookings are
            simulated for the prototype.
          </div>
        </aside>
      </section>
    </>
  );
}
