"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bag, Clock, Mail, Paw, Sliders } from "@/components/icons";

const links = [
  { href: "/admin", label: "Overview", Icon: Sliders },
  { href: "/admin/products", label: "Products", Icon: Paw },
  { href: "/admin/orders", label: "Orders", Icon: Bag },
  { href: "/admin/inquiries", label: "Messages", Icon: Mail },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-w-0 flex-1 items-center pr-3 lg:min-h-0 lg:flex-col lg:items-stretch lg:pr-0">
      <nav
        className="flex flex-1 gap-1 overflow-x-auto p-2 lg:min-h-0 lg:flex-col lg:gap-0.5 lg:overflow-x-hidden lg:overflow-y-auto lg:p-4"
        aria-label="Admin navigation"
      >
        {links.map(({ href, label, Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.8rem] transition-colors ${
                active
                  ? "bg-cream/12 text-cream"
                  : "text-cream/55 hover:bg-cream/5 hover:text-cream"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="flex shrink-0 items-center lg:mt-auto lg:block lg:border-t lg:border-cream/10 lg:p-4">
        <Link
          href="/"
          target="_blank"
          className="hidden items-center gap-2 px-2 py-2 text-[0.72rem] text-cream/50 hover:text-cream lg:flex"
        >
          <Clock size={13} /> View public site ↗
        </Link>
        <button
          type="button"
          onClick={logout}
          className="whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.8rem] text-cream/50 hover:bg-cream/5 hover:text-sun lg:mt-1 lg:w-full lg:px-2 lg:py-2 lg:text-left lg:text-[0.72rem]"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
