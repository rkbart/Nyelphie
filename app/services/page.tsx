import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Book, Check, Paw, Scissors, Truck } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { business, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — grooming, food advice and delivery",
  description:
    "Grooming one pet at a time, free nutrition consults with any food purchase, and local delivery with setup across Quezon City and nearby cities.",
  alternates: { canonical: "/services" },
};

const icons = [Scissors, Book, Truck];
const photos: Record<string, string> = {
  grooming: "/images/grooming.webp",
  nutrition: "/images/service-nutrition.webp",
};

const steps = [
  { title: "Send your pet's details", copy: "Breed, weight, age and anything that makes them nervous. Photos help." },
  { title: "We confirm a time", copy: "Same day by message or call, with a realistic slot — no double bookings." },
  { title: "Come in, or we come to you", copy: "Grooming at the shop, delivery and assembly across the covered areas." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] grid gap-8 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-2 text-leaf">
              <Paw size={14} /> Services
            </p>
            <h1 className="display-xl mt-4">
              Grooming, advice
              <br />
              <span className="text-coral">and heavy lifting.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cocoa lg:pb-3">
            Everything we do beyond the shelf: gentle grooming one pet at a time, free
            nutrition consults with your food, and delivery that carries the 20 kg bag
            up the stairs.
          </p>
        </div>
      </section>

      <section className="container-x py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Paw;
            return (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="group rounded-3xl border border-line bg-paper p-6 transition-colors hover:border-leaf"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sage-soft text-pine">
                  <Icon size={20} />
                </span>
                <h2 className="mt-5 font-display text-2xl">{service.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-cocoa/85">{service.copy}</p>
                <p className="mt-4 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-leaf">
                  Jump to details <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {services.map((service, index) => {
        const photo = photos[service.id];
        const Icon = icons[index] ?? Paw;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-24 border-t border-line py-16 md:py-24 ${index % 2 === 1 ? "bg-paper" : ""}`}
          >
            <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                {photo ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
                    <Image
                      src={photo}
                      alt={service.name}
                      fill
                      sizes="(min-width: 1024px) 50vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col justify-center rounded-3xl bg-sage-soft p-8">
                    <Icon size={30} className="text-pine" />
                    <p className="mt-5 font-display text-3xl leading-tight">
                      {service.price}
                    </p>
                    <p className="mt-2 text-sm text-cocoa/80">{service.duration}. Booked by message or in store.</p>
                  </div>
                )}
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow flex items-center gap-3 text-leaf">
                  <span>0{index + 1}</span>
                  <span className="h-px w-8 bg-leaf/50" />
                  {service.duration}
                </p>
                <h2 className="display-md mt-4">{service.name}</h2>
                <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-cocoa">{service.copy}</p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-cocoa">
                      <Check size={15} className="mt-0.5 shrink-0 text-leaf" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                  <p className="font-display text-xl text-pine">{service.price}</p>
                  <a href="#booking" className="btn btn-primary">
                    {service.id === "grooming" ? "Request a grooming slot" : "Ask about this"} <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line bg-pine py-16 text-cream md:py-20">
        <div className="container-x">
          <SectionHeading
            tone="light"
            index="04"
            label="How it works"
            title={<>Three steps, <span className="text-sun">no waiting room.</span></>}
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="border-t border-cream/20 pt-6">
                <span className="font-display text-2xl text-sun">0{index + 1}</span>
                <h3 className="mt-4 font-display text-2xl leading-snug">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{step.copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-2xl border-t border-cream/15 pt-6 text-[0.72rem] leading-relaxed text-cream/45">
            This is a demo site: requests are stored in the back office for show and no real
            appointment is booked. Delivery is described for illustration only.
          </p>
        </div>
      </section>

      <section id="booking" className="container-x scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow text-leaf">Booking</p>
            <h2 className="display-md mt-3">Request a slot</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa">
              Tell us about your pet and what you need. Grooming runs Tuesday to Sunday
              and usually books out a few days ahead; nutrition consults and delivery
              questions are answered the same day.
            </p>
            <dl className="mt-8 space-y-5 border-t border-line pt-6 text-sm">
              <div>
                <dt className="eyebrow text-[0.58rem] text-cocoa/55">Shop hours</dt>
                <dd className="mt-1.5 text-cocoa">
                  Tuesday – Saturday 9:00 AM – 7:00 PM<br />
                  Sunday 9:00 AM – 5:00 PM<br />
                  Closed Mondays
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.58rem] text-cocoa/55">Phone</dt>
                <dd className="mt-1.5">
                  <a href={`tel:${business.phoneHref}`} className="link-quiet">{business.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.58rem] text-cocoa/55">Delivery areas</dt>
                <dd className="mt-1.5 text-cocoa">
                  {business.serviceArea}. Pickup at the shop on Maginhawa is always free.
                </dd>
              </div>
            </dl>
            <p className="mt-8 text-[0.72rem] leading-relaxed text-cocoa/60">
              Prefer to browse first? <Link href="/shop" className="link-quiet font-semibold text-pine">Shop the pantry</Link> and add a note at checkout instead.
            </p>
          </div>

          <ContactForm defaultSubject="Grooming appointment" />
        </div>
      </section>
    </>
  );
}
