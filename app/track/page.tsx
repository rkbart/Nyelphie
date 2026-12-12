import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Pin } from "@/components/icons";
import { OrderLookup } from "@/components/order-lookup";

export const metadata: Metadata = {
  title: "Track an order",
  description: "Look up your Nyelphie Pet Supplies order with your reference and email.",
  alternates: { canonical: "/track" },
  robots: { index: false, follow: true },
};

export default function TrackPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow flex items-center gap-3 text-leaf">
            <span>Order tracking</span>
            <span className="h-px w-8 bg-leaf/50" />
            Pickup &amp; delivery
          </p>
          <h1 className="display-lg mt-4 max-w-2xl">
            Where&rsquo;s my <span className="text-coral">bag?</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-cocoa">
            Enter the reference from your confirmation and the email you used at checkout.
            We will show the current status and your pickup or delivery window.
          </p>
        </div>
      </section>

      <section className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
        <div className="max-w-xl">
          <OrderLookup />
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl border border-line bg-paper p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Clock size={16} className="text-coral" /> Pickup window
            </h2>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-cocoa/75">
              Your chosen slot is a guide, not a queue. Bags are labelled and ready behind
              the counter — just give your reference.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-paper p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Pin size={16} className="text-coral" /> Can&rsquo;t find your reference?
            </h2>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-cocoa/75">
              Message us with your name and order date and we will look it up.
            </p>
            <Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-[0.78rem] font-semibold">
              <span className="link-quiet">Contact the shop</span> <ArrowRight size={14} />
            </Link>
          </div>
          <div className="rounded-2xl border border-amber/40 bg-[#f8efdc] p-5 text-[0.72rem] leading-relaxed text-cocoa">
            <strong>Demo notice.</strong> Orders are stored in memory for the back office
            and reset when the server restarts. Nothing is delivered and no payment is taken.
          </div>
        </div>
      </section>
    </>
  );
}
