import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "What regulars say about the food advice, grooming and delivery at Nyelphie Pet Supplies in Quezon City. Demo reviews for this prototype.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const average =
    testimonials.reduce((sum, item) => sum + item.rating, 0) / testimonials.length;

  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow text-leaf">Kind words</p>
          <div className="mt-4 grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-end">
            <h1 className="display-lg max-w-2xl">
              What the regulars <span className="text-coral">actually say.</span>
            </h1>
            <div className="md:justify-self-end md:text-right">
              <p className="flex items-center gap-2 md:justify-end">
                <Star size={18} className="text-sun" />
                <span className="font-display text-3xl">{average.toFixed(1)}</span>
                <span className="text-sm text-cocoa/70">/ 5</span>
              </p>
              <p className="mt-1 text-[0.72rem] text-cocoa/60">
                {testimonials.length} demo reviews, written for this prototype
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-14 md:py-20">
        <p className="rounded-2xl border border-amber/40 bg-paper px-5 py-4 text-[0.8rem] leading-relaxed text-cocoa/85">
          <strong className="font-semibold text-pine">Demo content:</strong> these reviews
          are fictional examples written for the prototype. No customer was surveyed, and
          the ratings are illustrative only.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper py-16 md:py-20">
        <div className="container-x">
          <SectionHeading
            index="01"
            label="Leave a review"
            title={<>Had a good <span className="text-coral">visit?</span></>}
            copy="This demo has no review submission — production would wire this to a moderated form so nothing goes live unchecked."
            action={
              <Link href="/contact" className="btn btn-primary">
                Message the shop <ArrowRight size={15} />
              </Link>
            }
          />
        </div>
      </section>
    </>
  );
}
