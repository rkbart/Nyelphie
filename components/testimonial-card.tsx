import { Star } from "@/components/icons";
import type { Testimonial } from "@/lib/content";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col border-t border-line pt-6">
      <div className="flex items-center gap-1 text-gold" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={13} filled={index < testimonial.rating} />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 font-display text-[1.15rem] leading-snug text-espresso">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <span className="font-semibold">{testimonial.name}</span>
        <span className="mt-0.5 block text-[0.75rem] text-cocoa/65">
          {testimonial.role} · {testimonial.fav}
        </span>
      </figcaption>
    </figure>
  );
}
