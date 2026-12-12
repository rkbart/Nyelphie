import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Book, Mail, Paw, Phone, Pin, Scissors, Sparkle, Truck } from "@/components/icons";
import { HoursTable } from "@/components/hours-table";
import { MapIllustration } from "@/components/map-illustration";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { business, gallery, services, testimonials } from "@/lib/content";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nyelphie Pet Supplies — Good food, better walks",
  description:
    "A small Quezon City pet shop: dog and cat food, treats, toys and everyday essentials, plus grooming, free nutrition advice and local delivery.",
};

const serviceIcons = [Scissors, Book, Truck];

// Photos already used higher on the page stay out of the gallery strip.
const heroPhotos = new Set(["hero", "about"]);

export default function HomePage() {
  const products = listProducts();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const categories = Array.from(new Set(products.map((product) => product.category)));
  const homeGallery = gallery.filter((item) => !heroPhotos.has(item.image)).slice(0, 5);

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-pine text-cream">
        <div className="container-x relative z-[2] grid items-center gap-10 pb-10 pt-10 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-14 lg:pt-16">
          <div className="hero-rise">
            <p className="flex items-center gap-2 text-sm text-sage">
              <Paw size={16} className="text-sun" /> Pet supplies on Maginhawa, Quezon City
            </p>
            <h1 className="display-hero mt-5">Good food, better walks.</h1>
            <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-cream/75">
              A small shop with a carefully chosen pantry for dogs and cats, honest
              advice that saves you money, and grooming that does not scare anyone.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn btn-sun">
                Shop the pantry
              </Link>
              <Link href="/services#grooming" className="btn btn-outline-light">
                Book a groom
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] lg:mr-0">
            <div className="blob-top relative aspect-[5/4] overflow-hidden bg-leaf sm:aspect-[4/5]">
              <Image
                src="/images/hero.webp"
                alt="A golden retriever holding a flower in its mouth"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-cover object-[center_30%]"
              />
            </div>
            <Link
              href="/shop/farmhouse-chicken-adult-dog-food"
              className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-ink shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 sm:-left-6 sm:bottom-10"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-pine">
                <Paw size={18} />
              </span>
              <span>
                <span className="block text-xs text-cocoa/70">Our bestseller</span>
                <span className="block font-display text-base leading-tight">Farmhouse Chicken, ₱1,250</span>
              </span>
            </Link>
          </div>
        </div>

        <nav aria-label="Shop by category" className="relative z-[2] border-t border-cream/15">
          <ul className="container-x scroll-row flex gap-2 py-4">
            {categories.map((category) => (
              <li key={category} className="shrink-0">
                <Link
                  href={`/shop?category=${encodeURIComponent(category)}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-cream/25 px-4 text-sm text-cream/90 transition-colors hover:border-sun hover:text-sun"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Story */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src="/images/about.webp"
              alt="An Australian shepherd puppy on a cream rug"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <p className="kicker text-leaf">Our story</p>
            <h2 className="display-lg mt-3 max-w-xl">A pet shop that remembers your pet&rsquo;s name.</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-[1rem] leading-relaxed text-cocoa">
              <p>
                Nyelphie started as a folding table at the Maginhawa weekend market:
                three kinds of dog food, a tray of homemade liver treats and a water
                bowl nobody was charged for.
              </p>
              <p>
                Today it is a small shop with a grooming nook in the back and one rule
                we do not break: if we would not feed it to our own pets, it does not
                go on the shelf.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-3">
              {[
                ["Delivery", "Free over ₱1,500 in Quezon City"],
                ["Grooming", "By appointment, Tuesday to Sunday"],
                ["Food advice", "Free with any food purchase"],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-display text-xl text-pine">{term}</dt>
                  <dd className="mt-1 text-sm text-cocoa/75">{detail}</dd>
                </div>
              ))}
            </dl>

            <Link href="/about" className="mt-8 inline-block py-1 text-sm font-semibold text-pine">
              <span className="link-quiet">Read the whole story</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="border-y border-line bg-paper py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            label="From the pantry"
            title="What leaves the shelf fastest"
            copy="If something is out of stock, message us and we will put one aside on the next delivery."
            action={
              <Link href="/shop" className="btn btn-outline">
                Shop all {products.length} products
              </Link>
            }
          />
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          label="Services"
          title="More than a shop counter"
          copy="Grooming one pet at a time, nutrition advice that is free with your food, and delivery that carries the heavy bag to your door."
          action={
            <Link href="/services" className="btn btn-outline">
              See all services
            </Link>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkle;
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-paper p-6 transition-colors hover:border-pine"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sage-soft text-pine transition-colors group-hover:bg-sun">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-2xl">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa/85">{service.copy}</p>
                <p className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="font-semibold text-pine">{service.price}</span>
                  <span className="text-cocoa/65">{service.duration}</span>
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sage-soft/60 py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            label="Kind words"
            title="From the regulars"
            copy="Sample testimonials written for this concept site."
            action={
              <Link href="/reviews" className="btn btn-outline">
                Read all reviews
              </Link>
            }
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          label="Gallery"
          title="Pets of the pantry"
          action={
            <Link href="/gallery" className="btn btn-outline">
              Open the gallery
            </Link>
          }
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {homeGallery.map((item, index) => (
            <Link
              key={item.image}
              href="/gallery"
              className={`group relative block overflow-hidden rounded-2xl bg-sand ${index === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <div className="aspect-square">
                <Image
                  src={`/images/${item.image}.webp`}
                  alt={item.caption}
                  fill
                  sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <span className="absolute inset-x-0 bottom-0 bg-pine/85 px-3 py-2 text-xs text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.caption}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="border-t border-line bg-paper py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="kicker text-leaf">Visit us</p>
            <h2 className="display-lg mt-3">Bring the dog. The water bowl is full.</h2>
            <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-cocoa">
              We are on Maginhawa in Sikatuna Village, a few doors from the corner
              bakery. There is a bench outside for the shy ones and treats behind the
              counter for the brave ones.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-pine">Find us</h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed">
                  <Pin size={16} className="mt-0.5 shrink-0 text-leaf" />
                  <span>
                    {business.address}
                    <span className="mt-1 block text-xs text-cocoa/65">{business.addressNote}</span>
                  </span>
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <Phone size={15} className="shrink-0 text-leaf" />
                  <a href={`tel:${business.phoneHref}`} className="link-quiet">{business.phone}</a>
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm">
                  <Mail size={15} className="shrink-0 text-leaf" />
                  <a href={`mailto:${business.email}`} className="link-quiet">{business.email}</a>
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-pine">Hours</h3>
                <div className="mt-2">
                  <HoursTable />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Get in touch</Link>
              <Link href="/shop" className="btn btn-outline">Order for pickup</Link>
            </div>
          </div>

          <MapIllustration />
        </div>
      </section>
    </>
  );
}
