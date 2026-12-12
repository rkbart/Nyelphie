import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/admin-nav";
import { LogoMark } from "@/components/logo";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Back office",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[#f2ebdd] lg:flex">
      <div className="flex min-w-0 items-center bg-pine text-cream lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:items-stretch lg:overflow-hidden">
        <div className="flex shrink-0 items-center gap-3 border-r border-cream/10 px-4 py-3.5 lg:w-full lg:border-r-0 lg:px-5 lg:py-6">
          <a href="/admin" className="flex items-center gap-2.5">
            <LogoMark className="h-7 w-7 text-sun" />
            <span className="font-display text-lg leading-none">
              Nyelphie
              <span className="mt-1 block text-[0.45rem] uppercase tracking-[0.24em] text-cream/45">
                Back office
              </span>
            </span>
          </a>
        </div>
        <AdminNav />
      </div>
      <div className="min-w-0 flex-1">
        <div className="border-b border-line bg-[#f8f3e8] px-5 py-3 text-[0.65rem] uppercase tracking-[0.12em] text-cocoa/60 lg:hidden">
          <a href="/" className="underline-offset-2 hover:underline">← Public site</a>
        </div>
        <div className="p-5 md:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
