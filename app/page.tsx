import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Book,
  Cat,
  Check,
  Clock,
  Dog,
  Leaf,
  Mail,
  Paw,
  Phone,
  Pin,
  Scissors,
  Sparkle,
  Truck,
} from "@/components/icons";
import { HoursTable } from "@/components/hours-table";
import { MapIllustration } from "@/components/map-illustration";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { business, gallery, promos, services, testimonials, values } from "@/lib/content";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nyelphie Pet Supplies — Good food, better walks",
  description:
    "A small Quezon City pet shop: dog and cat food, treats, toys and everyday essentials, plus grooming, free nutrition advice and local delivery.",
};

const marquee = [
  "Dog & cat food",
  "Freeze-dried treats",
  "Rope toys",
  "Slow-feed bowls",
  "Grooming Tue–Sun",
  "Same-day delivery",
];

const serviceIcons = [Scissors, Book, Truck];

export default function HomePage() {
  const products = listProducts();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const homeGallery = gallery.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-sage-soft/50">
        <div className="container-x relative z-[2] grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-20">
          <div className="max-w-xl">
            <p className="eyebrow flex items-center gap-2 text-leaf">
              <Paw size={15} /> Pet supplies · Quezon City
            </p>
            <h1 className="display-xl mt-5">
              Good food,
              <br />
              <span className="text-coral">better walks.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-cocoa">
              A small shop on Maginhawa with a carefully chosen pantry for dogs and
              cats, honest advice that saves you money, and grooming that does not
              scare anyone.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop the pantry <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn btn-outline">
                Book a groom
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.7rem] uppercase tracking-[0.12em] text-cocoa/70">
              <li className="flex items-center gap-2"><Check size={13} className="text-leaf" /> Free delivery over ₱1,500</li>
              <li className="flex items-center gap-2"><Check size={13} className="text-leaf" /> Free nutrition consults</li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
            <div className="blob-top relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/hero.webp"
                alt="A golden retriever holding a flower in its mouth"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -left-3 bottom-8 hidden w-[220px] rounded-2xl border border-line bg-paper p-4 shadow-[0_18px_40px_-24px_rgba(31,74,60,0.5)] sm:block">
              <p className="eyebrow text-[0.55rem] text-leaf">Shelved this week</p>
              <p className="mt-1.5 font-display text-[1.1rem] leading-tight">
                Farmhouse Chicken Adult Dog Food
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[0.68rem] text-cocoa/70">
                <Clock size={11} /> Restocked every Tuesday
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="text-[0.7rem] font-semibold">₱1,250 / 2 kg</span>
                <Link href="/shop/farmhouse-chicken-adult-dog-food" aria-label="View Farmhouse Chicken Adult Dog Food" className="text-leaf hover:text-pine">
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="absolute -right-4 -top-4 hidden h-24 w-24 text-pine md:block">
              <svg viewBox="0 0 120 120" className="h-full w-full animate-[spin_45s_linear_infinite]">
                <defs>
                  <path
                    id="sealPath"
                    d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                    fill="none"
                  />
                </defs>
                <text fill="currentColor" fontSize="8.5" letterSpacing="2.6" fontFamily="var(--font-sans)">
                  <textPath href="#sealPath">
                    TASTE TESTED · MAGINHAWA QC · SINCE 2021 ·
                  </textPath>
                </text>
              </svg>
              <Cat size={24} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-coral" />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee overflow-hidden border-y border-pine bg-pine py-4 text-cream">
        <div className="marquee-track items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {marquee.map((item) => (
                <span key={item + copy} className="flex items-center gap-6 px-6 font-display text-lg md:text-xl">
                  {item}
                  <Paw size={16} className="text-sun" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                <Image
                  src="/images/about.webp"
                  alt="An Australian shepherd puppy on a cream rug"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 hidden rounded-2xl border border-line bg-cream px-6 py-4 text-center sm:block">
                <p className="font-display text-4xl text-coral">600+</p>
                <p className="eyebrow text-[0.55rem] text-cocoa">pets on file</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 lg:pt-8" delay={80}>
            <p className="eyebrow flex items-center gap-3 text-leaf">
              <span>01</span>
              <span className="h-px w-8 bg-leaf/50" />
              Our story
            </p>
            <h2 className="display-lg mt-4 max-w-xl">
              A pet shop that remembers <span className="text-coral">your pet&rsquo;s name.</span>
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-[0.95rem] leading-relaxed text-cocoa">
              <p>
                Nyelphie started in 2021 as a folding table at the Maginhawa weekend
                market: three kinds of dog food, a tray of homemade liver treats and a
                water bowl nobody was charged for.
              </p>
              <p>
                Three years and one stubborn lease later, we run a small shop with 40
                products, a grooming nook in the back and a rule we do not break — if
                we would not feed it to our own pets, it does not go on the shelf.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-line pt-7 sm:grid-cols-4">
              {[
                ["40", "products, curated"],
                ["600+", "pets on file"],
                ["4.9", "average review"],
                ["2021", "open since"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl text-pine">{value}</dt>
                  <dd className="mt-1 text-[0.7rem] uppercase tracking-[0.1em] text-cocoa/60">{label}</dd>
                </div>
              ))}
            </dl>

            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-pine">
              <span className="link-quiet">Read the whole story</span> <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured */}
      <section className="border-y border-line bg-paper py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            index="02"
            label="From the pantry"
            title={<>What we&rsquo;re <span className="text-coral">known for</span></>}
            copy="The bags, pouches and toys that leave the shop fastest. If something is out of stock, message us and we will put one aside on the next delivery."
            action={
              <Link href="/shop" className="btn btn-outline">
                Shop everything <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <Reveal key={product.id}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          index="03"
          label="Services"
          title={<>More than a <span className="text-coral">shop counter.</span></>}
          copy="Grooming one pet at a time, nutrition advice that is free with your food, and delivery that carries the heavy bag to your door."
          action={
            <Link href="/services" className="btn btn-outline">
              See all services
            </Link>
          }
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkle;
            return (
              <Reveal key={service.id} delay={index * 80}>
                <article className="flex h-full flex-col rounded-3xl border border-line bg-paper p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sage-soft text-pine">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl">{service.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa/85">{service.copy}</p>
                  <p className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[0.75rem]">
                    <span className="font-semibold text-pine">{service.price}</span>
                    <span className="text-cocoa/55">{service.duration}</span>
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Values */}
      <section className="grain bg-pine py-20 text-cream md:py-24">
        <div className="container-x relative z-[2]">
          <SectionHeading
            tone="light"
            index="04"
            label="Why Nyelphie"
            title={<>Fewer products, <span className="text-sun">better ones.</span></>}
            copy="We would rather know forty things properly than stock four hundred we cannot explain."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90}>
                <div className="border-t border-cream/20 pt-6">
                  <span className="font-display text-2xl text-sun">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-2xl leading-snug">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">{value.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-cream/15 pt-8">
            <p className="font-display text-xl text-cream/85">
              &ldquo;If I would not feed it to Nyelphie, it stays in the warehouse.&rdquo;
            </p>
            <span className="text-[0.65rem] uppercase tracking-[0.16em] text-cream/40">
              — Nikki, founder
            </span>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          index="05"
          label="This month"
          title={<>Two things worth <span className="text-coral">booking early.</span></>}
          action={
            <Link href="/services" className="text-sm font-semibold">
              <span className="link-quiet">All services</span>
            </Link>
          }
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {promos.map((promo, index) => (
            <Reveal key={promo.title} delay={index * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper">
                <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                  <Image
                    src={`/images/${promo.image}.webp`}
                    alt={promo.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-pine">
                    {promo.eyebrow}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl leading-tight md:text-3xl">{promo.title}</h3>
                    <p className="shrink-0 font-display text-xl text-coral">{promo.price}</p>
                  </div>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-cocoa/85">{promo.copy}</p>
                  <Link href={promo.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    <span className="link-quiet">{promo.cta}</span> <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="bg-pine">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image
              src="/images/service-nutrition.webp"
              alt="Kibble being poured into a bowl while a cat waits"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grain flex items-center px-6 py-16 text-cream md:px-14 lg:py-20">
            <div className="relative z-[2] max-w-md">
              <p className="eyebrow text-sun">The honest aisle</p>
              <h2 className="display-md mt-4">
                The most expensive bag is rarely the{" "}
                <span className="text-sun">right bag.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-cream/70">
                Most pets do brilliantly on a mid-range food fed in the right amount.
                Bring us your pet&rsquo;s age and weight and we will work it out on the
                counter — no appointment, no upsell, no bag you do not need.
              </p>
              <Link href="/services#nutrition" className="btn btn-coral mt-8">
                Ask for a food plan <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          index="06"
          label="Kind words"
          title={<>From the <span className="text-coral">regulars.</span></>}
          copy="Demo testimonials written for this prototype — see the reviews page for the full set."
          action={
            <Link href="/reviews" className="btn btn-outline">
              Read all reviews
            </Link>
          }
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 80}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="border-y border-line bg-paper py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            index="07"
            label="Happy customers"
            title={<>Pets of the <span className="text-coral">pantry.</span></>}
            action={
              <Link href="/gallery" className="btn btn-outline">
                Open the gallery
              </Link>
            }
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {homeGallery.map((item, index) => (
              <Reveal key={item.image} delay={index * 60} className={index === 0 ? "col-span-2 row-span-2" : ""}>
                <Link href="/gallery" className="group relative block h-full overflow-hidden rounded-2xl bg-sand">
                  <div className={index === 0 ? "aspect-square" : "aspect-[4/5] md:aspect-square"}>
                    <Image
                      src={`/images/${item.image}.webp`}
                      alt={item.caption}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute bottom-0 left-0 right-0 translate-y-2 bg-pine/85 px-3 py-2 text-[0.65rem] uppercase tracking-[0.08em] text-cream opacity-0 backdrop-blur transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    {item.caption}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="container-x py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-leaf">
              <span>08</span>
              <span className="h-px w-8 bg-leaf/50" />
              Visit us
            </p>
            <h2 className="display-lg mt-4">
              Bring the dog.
              <br />
              <span className="text-coral">The water bowl is full.</span>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-cocoa">
              We are on Maginhawa in Sikatuna Village, a few doors from the corner
              bakery. There is a bench outside for the shy ones and treats behind the
              counter for the brave ones.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow text-[0.6rem] text-leaf">Find us</h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed">
                  <Pin size={16} className="mt-0.5 shrink-0 text-coral" />
                  <span>
                    {business.address}
                    <span className="mt-1 block text-[0.7rem] text-cocoa/60">{business.addressNote}</span>
                  </span>
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <Phone size={15} className="shrink-0 text-coral" />
                  <a href={`tel:${business.phoneHref}`} className="link-quiet">{business.phone}</a>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <Mail size={15} className="shrink-0 text-coral" />
                  <a href={`mailto:${business.email}`} className="link-quiet">{business.email}</a>
                </p>
              </div>
              <div>
                <h3 className="eyebrow text-[0.6rem] text-leaf">Hours</h3>
                <div className="mt-2">
                  <HoursTable />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Get in touch</Link>
              <Link href="/shop" className="btn btn-outline">Order for pickup</Link>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <MapIllustration />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.7rem] text-cocoa/60">
              <span className="flex items-center gap-1.5">
                <Dog size={13} className="text-coral" /> Leashed pets are always welcome
              </span>
              <span className="flex items-center gap-1.5">
                <Leaf size={13} className="text-leaf" /> Card, GCash, Maya and cash
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-line bg-sage-soft/60">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-leaf">Running low?</p>
            <p className="mt-2 font-display text-2xl md:text-3xl">
              Set up a repeat delivery and skip the &ldquo;we&rsquo;re out of food&rdquo; panic.
            </p>
          </div>
          <Link href="/services#delivery" className="btn btn-primary shrink-0">
            How subscriptions work <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
