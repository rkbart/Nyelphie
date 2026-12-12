import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Paw } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { business, team, timeline, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Nyelphie Pet Supplies began as a folding table at the Maginhawa weekend market. Meet the small Quezon City team behind the counter.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] grid gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-2 text-leaf">
              <Paw size={14} /> Since {business.founded} · Quezon City
            </p>
            <h1 className="display-xl mt-4">
              One folding table,
              <br />
              <span className="text-coral">forty good products.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cocoa lg:pb-3">
            We are a small shop on Maginhawa that sells what a dog or cat actually needs,
            tells you when you do not need it, and remembers your pet&rsquo;s name on the
            next visit.
          </p>
        </div>
      </section>

      <section className="container-x py-10 md:py-14">
        <Reveal>
          <div className="relative aspect-[16/7] overflow-hidden rounded-3xl bg-sand">
            <Image
              src="/images/gallery-treats.webp"
              alt="Bone-shaped dog treats arranged on a pink background"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex flex-wrap justify-between gap-2 text-[0.65rem] text-cocoa/55">
            <span>Homemade liver treats, from the very first market weekend.</span>
            <span>Sikatuna Village, Quezon City</span>
          </div>
        </Reveal>
      </section>

      <section className="container-x grid gap-12 py-12 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-leaf">The beginning</p>
          <h2 className="display-md mt-3">It started with a dog named Nyelphie.</h2>
          <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
            <Image
              src="/images/gallery-beagle.webp"
              alt="A beagle looking at the camera"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <div className="space-y-5 text-[0.95rem] leading-relaxed text-cocoa">
            <p>
              Nikki Velasco named the shop after her childhood dog — a scruffy aspin who
              answered to Nyelphie, slept on the tricycle, and ate better than the rest
              of the family for eleven years. In 2021 she started selling three kinds of
              dog food and a tray of homemade treats at the Maginhawa weekend market,
              mostly to neighbours and one very loyal set of strays.
            </p>
            <p>
              The idea was simple: stock the things that genuinely work, keep the list
              short enough that we know every item, and price it so a proper food is not
              a monthly luxury. No wall of forty kibble brands nobody can explain. No
              upsell to the most expensive bag on the shelf.
            </p>
            <p>
              Five years later there is a real shop, a grooming nook in the back, a blue
              van, and 600-plus pets with a file that notes their allergies, their
              favourite treats and whether they are afraid of the nail clipper.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-coral pl-5">
            <p className="font-display text-xl leading-snug text-pine">
              &ldquo;If I would not feed it to Nyelphie, it stays in the warehouse. That
              is the whole quality-control department.&rdquo;
            </p>
            <footer className="mt-3 text-[0.7rem] uppercase tracking-[0.14em] text-cocoa/60">
              Nikki Velasco · Founder
            </footer>
          </blockquote>

          <div className="mt-10 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow text-[0.6rem] text-leaf">Our mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/85">
                To make good food, honest advice and gentle care the ordinary choice for
                pets in Quezon City — not the expensive one.
              </p>
            </div>
            <div>
              <h3 className="eyebrow text-[0.6rem] text-leaf">Our promise</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/85">
                We will tell you the cheaper option when it is the right one, and we will
                never sell you a bag your pet does not need.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grain bg-pine py-20 text-cream md:py-24">
        <div className="container-x relative z-[2]">
          <SectionHeading
            tone="light"
            index="01"
            label="What we stand for"
            title={<>Three rules we do not <span className="text-sun">bend.</span></>}
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <div key={value.title} className="border-t border-cream/20 pt-6">
                <span className="font-display text-2xl text-sun">0{index + 1}</span>
                <h3 className="mt-4 font-display text-2xl leading-snug">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{value.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-24">
        <SectionHeading
          index="02"
          label="How we got here"
          title={<>Market stall to <span className="text-coral">blue awning.</span></>}
        />
        <ol className="mt-12 space-y-10 border-l border-line pl-6 md:pl-10">
          {timeline.map((entry, index) => (
            <Reveal key={entry.year} delay={index * 70}>
              <li className="relative">
                <span className="absolute -left-[1.9rem] top-2 h-2.5 w-2.5 rounded-full bg-coral md:-left-[3.15rem]" />
                <p className="font-display text-sm uppercase tracking-[0.2em] text-leaf">{entry.year}</p>
                <h3 className="mt-2 font-display text-2xl">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cocoa/85">{entry.copy}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-paper py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            index="03"
            label="The humans"
            title={<>Who is behind the <span className="text-coral">counter.</span></>}
            copy="Four people, one van, and a combined inability to walk past a dog without saying hello."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 70}>
                <article className="flex h-full flex-col rounded-3xl border border-line bg-cream p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-pine font-display text-lg text-cream">
                    {member.initials}
                  </span>
                  <h3 className="mt-5 font-display text-xl leading-tight">{member.name}</h3>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.12em] text-leaf">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa/85">{member.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
        <div>
          <p className="eyebrow text-leaf">Come by</p>
          <p className="mt-2 font-display text-2xl md:text-3xl">
            The water bowl is out front, and it is always full.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">Visit the shop <ArrowRight size={15} /></Link>
          <Link href="/shop" className="btn btn-outline">Shop online</Link>
        </div>
      </section>
    </>
  );
}
