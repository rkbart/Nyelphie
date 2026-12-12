import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Nyelphie Pet Supplies order for pickup or delivery.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="container-x py-8">
          <p className="eyebrow text-gold">Checkout</p>
          <h1 className="display-md mt-2">Let&rsquo;s get this baked.</h1>
        </div>
      </section>
      <CheckoutForm />
    </>
  );
}
