import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What the Nyelphie Pet Supplies demo site stores, and what a production shop would store instead.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="container-x max-w-3xl py-14 md:py-20">
      <p className="eyebrow text-leaf">The fine print</p>
      <h1 className="display-md mt-3">Privacy</h1>
      <p className="mt-4 rounded-2xl border border-amber/40 bg-paper px-5 py-4 text-[0.82rem] leading-relaxed text-cocoa/85">
        This is a demonstration website. It takes no payment, ships nothing, and the
        contact details on it belong to a fictional shop.
      </p>

      <div className="mt-10 space-y-8 text-[0.92rem] leading-relaxed text-cocoa">
        <div>
          <h2 className="font-display text-2xl text-pine">What this demo stores</h2>
          <ul className="mt-3 space-y-2">
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" /> Your cart is kept in this browser&rsquo;s local storage so it survives a refresh. Clearing site data removes it.</li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" /> Orders and contact messages are held in the server&rsquo;s memory so the back office can show them. They reset when the server restarts and are not written to a database.</li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" /> The back office uses a single password from an environment variable and sets one signed cookie. There are no accounts, trackers, analytics or advertising pixels.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl text-pine">What a real shop would add</h2>
          <p className="mt-3">
            A production version would need a persistent database, a proper privacy notice
            naming the data controller and retention periods, a lawful basis for marketing
            messages, and a process for access and deletion requests under the Data Privacy
            Act of 2012 (RA 10173). Payment details would go straight to a PCI-compliant
            provider and never touch this server.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-pine">Questions</h2>
          <p className="mt-3">
            For this prototype, the admin screens are the only place personal details are
            visible. Sign out after use with the button in the sidebar.
          </p>
        </div>
      </div>

      <Link href="/contact" className="btn btn-outline mt-10">Back to contact</Link>
    </section>
  );
}
