import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { HoursTable } from "@/components/hours-table";
import { MapIllustration } from "@/components/map-illustration";
import { ArrowRight, Clock, Facebook, Instagram, Mail, Phone, Pin, TikTok } from "@/components/icons";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & visit",
  description:
    "Find Nyelphie Pet Supplies on Maginhawa in Quezon City. Opening hours, phone, email and a contact form for grooming, food advice, delivery and orders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow flex items-center gap-3 text-leaf">
            <span>Say hello</span>
            <span className="h-px w-8 bg-leaf/50" />
            Quezon City
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <h1 className="display-lg max-w-2xl">
              Questions, grooms, or a very <span className="text-coral">picky</span> eater.
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-cocoa md:justify-self-end md:text-right">
              The form reaches the counter and gets a reply the same day. For same-day
              orders, call the shop — someone is always near the phone.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h2 className="font-display text-2xl md:text-3xl">Send us a note</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-cocoa/80">
            Grooming bookings, food questions, delivery concerns or a photo of a very
            good dog — all of it lands in one inbox and we read every message.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="eyebrow text-leaf">The shop</h2>
            <div className="mt-4 space-y-4 text-sm">
              <p className="flex items-start gap-3">
                <Pin size={18} className="mt-0.5 shrink-0 text-coral" />
                <span>
                  {business.address}
                  <span className="mt-1 block text-[0.7rem] text-cocoa/55">
                    {business.addressNote} — do not visit expecting a real shop.
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-coral" />
                <a href={`tel:${business.phoneHref}`} className="link-quiet">{business.phone}</a>
              </p>
              <p className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-coral" />
                <a href={`mailto:${business.email}`} className="link-quiet">{business.email}</a>
              </p>
              <p className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-coral" />
                <span>
                  Tuesday – Sunday · 9:00 AM – 7:00 PM
                  <span className="block text-[0.7rem] text-cocoa/55">Closed Mondays for restocking and deep cleaning.</span>
                </span>
              </p>
            </div>
            <div className="mt-5 flex gap-2 border-t border-line pt-4">
              {[
                { href: business.instagram, label: "Instagram", Icon: Instagram },
                { href: business.facebook, label: "Facebook", Icon: Facebook },
                { href: business.tiktok, label: "TikTok", Icon: TikTok },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-cocoa transition-colors hover:border-pine hover:text-pine"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
              <span className="ml-auto self-center text-[0.65rem] text-cocoa/50">Follow along</span>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-paper p-6">
            <h2 className="eyebrow text-leaf">Opening hours</h2>
            <div className="mt-3">
              <HoursTable />
            </div>
            <p className="mt-4 border-t border-line pt-4 text-[0.72rem] leading-relaxed text-cocoa/65">
              Delivery orders close at 2pm for same-day. Grooming runs until 6pm and is by
              appointment only. Monday is for restocking, equipment checks and sleeping in.
            </p>
          </div>

          <div>
            <MapIllustration />
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">Order for pickup <ArrowRight size={15} /></Link>
              <Link href="/faq" className="btn btn-outline">Read the FAQ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
