import Link from "next/link";
import { business } from "@/lib/content";
import { ArrowUpRight, Facebook, Instagram, Mail, Phone, Pin, TikTok } from "@/components/icons";
import { LogoMark } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="grain bg-pine text-cream">
      <div className="container-x relative z-[2] pt-16 pb-8">
        <div className="grid gap-12 border-b border-cream/15 pb-14 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-11 w-11 text-sun" />
              <p className="font-display text-3xl leading-none">
                Nyelphie
                <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.32em] text-cream/50">
                  Pet Supplies
                </span>
              </p>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
              A small Quezon City pet shop with a carefully chosen pantry, honest
              advice and very gentle grooming. Named after a scrappy aspin who
              answered to Nyelphie.
            </p>
            <p className="mt-6 flex items-start gap-2.5 text-sm text-cream/75">
              <Pin size={17} className="mt-0.5 shrink-0 text-sun" />
              <span>
                {business.address}
                <span className="mt-1 block text-[0.7rem] text-cream/40">
                  {business.addressNote}
                </span>
              </span>
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { href: business.instagram, label: "Instagram", Icon: Instagram },
                { href: business.facebook, label: "Facebook", Icon: Facebook },
                { href: business.tiktok, label: "TikTok", Icon: TikTok },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-sun hover:text-sun"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="eyebrow text-sun">Shop</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop">Everything</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop?category=Dog+Food">Dog food</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop?category=Cat+Food">Cat food</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop?category=Treats">Treats</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop?category=Toys">Toys</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/shop?category=Home+%26+Care">Home &amp; care</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-sun">The shop</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                <li><Link className="inline-block py-1 hover:text-cream" href="/services">Services &amp; grooming</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/about">Our story</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/gallery">Gallery</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/reviews">Reviews</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/faq">FAQ</Link></li>
                <li><Link className="inline-block py-1 hover:text-cream" href="/track">Track an order</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-sun">Opening hours</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                {business.hours.map((row) => (
                  <li key={row.day} className="flex flex-col">
                    <span className="text-cream/85">{row.day}</span>
                    <span className="text-[0.72rem] text-cream/50">
                      {row.open ? `${row.open} – ${row.close}` : "Closed"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 text-sm text-cream/70">
                <a href={`tel:${business.phoneHref}`} className="flex items-center gap-2 py-0.5 hover:text-cream">
                  <Phone size={14} /> {business.phone}
                </a>
                <a href={`mailto:${business.email}`} className="flex items-center gap-2 py-0.5 hover:text-cream">
                  <Mail size={14} /> {business.email}
                </a>
              </div>
              <Link
                href="/admin"
                className="mt-6 inline-flex items-center gap-1 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-cream/35 hover:text-cream/70"
              >
                Back office <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-[0.7rem] text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Nyelphie Pet Supplies. Made in Quezon City.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="inline-block py-1 hover:text-cream">Privacy</Link>
            <Link href="/terms" className="inline-block py-1 hover:text-cream">Terms</Link>
            <Link href="/credits" className="inline-block py-1 hover:text-cream">Image credits</Link>
          </div>
        </div>
        <p className="mt-4 max-w-4xl border-t border-cream/10 pt-4 text-[0.65rem] leading-relaxed text-cream/35">
          Demo site for a fictional shop: products, prices, reviews, contact details and
          addresses are illustrative, no orders are fulfilled and no payments are taken.
          Product illustrations are original artwork; pet photography is licensed stock.
        </p>
      </div>
    </footer>
  );
}
