import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review your Nyelphie Pet Supplies order before checkout.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="container-x py-8">
          <p className="eyebrow text-gold">Order online</p>
          <p className="mt-2 font-display text-2xl md:text-3xl">Almost out of the oven.</p>
        </div>
      </section>
      <CartView />
    </>
  );
}
