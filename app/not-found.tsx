import type { Metadata } from "next";
import Link from "next/link";
import { Paw } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grain">
      <div className="container-x relative z-[2] flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <Paw size={32} className="text-leaf" />
        <p className="eyebrow mt-4 text-leaf">Error 404: nothing on this shelf</p>
        <h1 className="display-lg mt-3 max-w-xl">
          This page wandered off.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa">
          The link may be old, or the product has been taken off the shop. The pantry is
          still open — start again from there.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">Back to the shop</Link>
          <Link href="/" className="btn btn-outline">Homepage</Link>
        </div>
      </div>
    </section>
  );
}
