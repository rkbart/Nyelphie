import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Photography and illustration credits for the Nyelphie Pet Supplies demo site.",
  alternates: { canonical: "/credits" },
};

const photos = [
  { file: "hero", caption: "Golden retriever holding a flower", source: "photo-1552053831-71594a27632d" },
  { file: "about", caption: "Australian shepherd puppy", source: "photo-1601979031925-424e53b6caaa" },
  { file: "grooming", caption: "Dog being bathed and groomed", source: "photo-1516734212186-a967f81ad0d7" },
  { file: "service-nutrition", caption: "Dog kibble in a bowl", source: "photo-1589924691995-400dc9ecc119" },
  { file: "gallery-cat", caption: "Cat portrait on green", source: "photo-1514888286974-6c03e2ca1dba" },
  { file: "gallery-cat-nap", caption: "Cat asleep under a duvet", source: "photo-1541781774459-bb2af2f05b55" },
  { file: "gallery-beagle", caption: "Beagle portrait", source: "photo-1543466835-00a7907e9de1" },
  { file: "gallery-ginger", caption: "Ginger cat on a rug", source: "photo-1596854407944-bf87f6fdd49e" },
  { file: "gallery-treats", caption: "Bone-shaped dog treats", source: "photo-1568640347023-a616a30bc3bd" },
  { file: "gallery-dog", caption: "Dog with a rope toy", source: "photo-1591946614720-90a587da4a36" },
];

export default function CreditsPage() {
  return (
    <section className="container-x max-w-4xl py-14 md:py-20">
      <p className="eyebrow text-leaf">Credits</p>
      <h1 className="display-md mt-3">Images used in this demo</h1>
      <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-cocoa">
        Product artwork on this site was drawn as SVG for the demo — no product
        photography is used. The pet photography below comes from{" "}
        <a
          href="https://unsplash.com/license"
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet font-semibold text-pine"
        >
          Unsplash
        </a>{" "}
        under the Unsplash License and is credited here with a link to each original page.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line text-sm">
        {photos.map((photo) => (
          <li key={photo.file} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
            <div>
              <p className="font-semibold">{photo.caption}</p>
              <p className="text-[0.72rem] text-cocoa/55">/images/{photo.file}.webp</p>
            </div>
            <a
              href={`https://unsplash.com/photos/${photo.source.replace("photo-", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet text-[0.78rem] text-leaf"
            >
              View original ↗
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[0.78rem] leading-relaxed text-cocoa/70">
        Typefaces: Bricolage Grotesque and DM Sans, both under the SIL Open Font License,
        served through Next.js font optimisation.
      </p>

      <Link href="/" className="btn btn-outline mt-10">Back to the shop</Link>
    </section>
  );
}
