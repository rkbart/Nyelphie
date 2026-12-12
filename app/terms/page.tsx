import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Nyelphie Pet Supplies demonstration website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="container-x max-w-3xl py-14 md:py-20">
      <p className="eyebrow text-leaf">The fine print</p>
      <h1 className="display-md mt-3">Terms of use</h1>
      <p className="mt-4 rounded-2xl border border-amber/40 bg-paper px-5 py-4 text-[0.82rem] leading-relaxed text-cocoa/85">
        Everything here is a demonstration. Nothing is sold, delivered, booked or charged.
      </p>

      <div className="mt-10 space-y-8 text-[0.92rem] leading-relaxed text-cocoa">
        <div>
          <h2 className="font-display text-2xl text-pine">Orders and prices</h2>
          <p className="mt-3">
            Prices are in Philippine pesos and shown for illustration. Placing an order
            stores a demo record for the back office and returns a reference number. No
            payment is collected, no stock changes and no delivery happens.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-pine">Bookings</h2>
          <p className="mt-3">
            Grooming and nutrition requests are stored as messages. No appointment is
            actually reserved, and no one will contact you.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-pine">Advice</h2>
          <p className="mt-3">
            Nutrition and care text is generic example copy, not veterinary advice. Always
            speak to a licensed veterinarian about your pet&rsquo;s diet, medication or
            health.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-pine">Content</h2>
          <p className="mt-3">
            Product illustrations are original artwork made for this prototype. Pet
            photography is licensed stock, credited on the{" "}
            <Link href="/credits" className="link-quiet font-semibold text-pine">credits page</Link>.
            Business names, testimonials, addresses and contact details are fictional.
          </p>
        </div>
      </div>

      <Link href="/" className="btn btn-outline mt-10">Back to the shop</Link>
    </section>
  );
}
