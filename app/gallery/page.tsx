import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Paw } from "@/components/icons";
import { GalleryGrid } from "@/components/gallery-grid";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Dogs, cats and the everyday life of Nyelphie Pet Supplies in Quezon City. Demo photography for the site.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <section className="grain border-b border-line bg-sage-soft/50">
        <div className="container-x relative z-[2] py-14 md:py-20">
          <p className="eyebrow flex items-center gap-2 text-leaf">
            <Paw size={14} /> The regulars
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="display-lg max-w-2xl">
              Pets of the <span className="text-coral">pantry.</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-cocoa md:text-right">
              Licensed stock photography used to illustrate this demo. Tap any photo to
              open it full size.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-8">
        <GalleryGrid items={gallery} />
      </div>

      <section className="border-t border-line bg-paper py-14">
        <div className="container-x flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="font-display text-2xl">
            Tag us and your pet might end up on this wall.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/reviews" className="btn btn-outline">Read reviews</Link>
            <Link href="/shop" className="btn btn-primary">Shop the pantry <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
