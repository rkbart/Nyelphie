"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Bag, Close, Menu, Paw, Phone } from "@/components/icons";
import { Logo } from "@/components/logo";
import { business } from "@/lib/content";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Our story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Visit" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <div className="bg-pine text-cream/85">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[0.65rem] uppercase tracking-[0.14em]">
          <p className="flex items-center gap-2 truncate">
            <Paw size={13} className="text-sun" /> Free delivery over ₱1,500 · Quezon City
          </p>
          <p className="hidden shrink-0 sm:block">
            Grooming by appointment, Tue – Sun
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/95 backdrop-blur-sm">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[0.82rem] font-medium transition-colors hover:text-leaf ${
                  isActive(link.href) ? "text-ink" : "text-cocoa"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-coral" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2.5">
            <Link
              href="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-sand/70"
              aria-label={`Shopping bag, ${ready ? count : 0} items`}
            >
              <Bag size={21} />
              {ready && count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-coral px-1 text-[0.6rem] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
            <Link href="/shop" className="btn btn-primary hidden md:inline-flex">
              Shop the pantry
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-sand/70 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-cream lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between border-b border-line">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-sand/70"
              aria-label="Close menu"
              autoFocus
            >
              <Close size={22} />
            </button>
          </div>
          <nav className="container-x flex flex-1 flex-col justify-center gap-1 py-8" aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-baseline gap-4 border-b border-line/70 py-3.5"
              >
                <span className="eyebrow text-[0.6rem] text-coral">0{index + 1}</span>
                <span className="font-display text-3xl">{link.label}</span>
              </Link>
            ))}
            <Link href="/cart" className="flex items-baseline gap-4 border-b border-line/70 py-3.5">
              <span className="eyebrow text-[0.6rem] text-coral">07</span>
              <span className="font-display text-3xl">
                Your bag {ready && count > 0 ? `(${count})` : ""}
              </span>
            </Link>
          </nav>
          <div className="container-x space-y-3 border-t border-line py-6">
            <Link href="/shop" className="btn btn-primary w-full">
              Shop the pantry
            </Link>
            <a href={`tel:${business.phoneHref}`} className="flex items-center justify-center gap-2 text-sm text-cocoa">
              <Phone size={16} /> {business.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
