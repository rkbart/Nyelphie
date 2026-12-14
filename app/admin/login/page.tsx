import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { LogoMark } from "@/components/logo";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Back office sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-2">
      <div className="grain relative hidden flex-col justify-between bg-pine p-10 text-cream lg:flex">
        <div className="relative z-[2] flex items-center gap-3">
          <LogoMark className="h-10 w-10 text-sun" />
          <span className="font-display text-2xl">Nyelphie</span>
        </div>
        <div className="relative z-[2] max-w-sm">
          <p className="eyebrow text-sun">Back office</p>
          <p className="mt-4 font-display text-4xl leading-tight">
            Stock up, sort the inbox, keep the shelves honest.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-cream/60">
            Manage products, prices, orders and customer messages from one place.
          </p>
        </div>
        <p className="relative z-[2] text-[0.65rem] leading-relaxed text-cream/35">
          Staff access only. Keep customer information private.
        </p>
      </div>

      <div className="flex items-center justify-center px-5 py-14">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 lg:hidden">
            <LogoMark className="h-9 w-9 text-pine" />
            <span className="font-display text-xl">Nyelphie</span>
          </div>
          <p className="eyebrow mt-8 text-leaf lg:mt-0">Staff only</p>
          <h1 className="display-md mt-3">Back office</h1>
          <p className="mt-3 text-sm leading-relaxed text-cocoa/70">
            Sign in to manage products, orders and messages.
            {/* Mirrors the fallback in lib/auth.ts: the demo password only works when ADMIN_PASSWORD is unset. */}
            {!process.env.ADMIN_PASSWORD && process.env.NODE_ENV !== "production" && (
              <>
                {" "}The demo password is{" "}
                <code className="rounded bg-sand px-1.5 py-0.5 text-[0.8em]">nyelphie-demo</code>.
              </>
            )}
          </p>
          <AdminLoginForm />
          <a href="/" className="mt-6 inline-block text-[0.72rem] text-cocoa/60 underline-offset-2 hover:underline">
            ← Return to the public site
          </a>
        </div>
      </div>
    </div>
  );
}
