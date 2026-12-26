"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { categories } from "@/data/categories";
import { Facebook, Mail, MessageCircle, Phone, Youtube } from "lucide-react";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  );
}

// Social links — only show when actual URLs are configured
const socials = [
  {
    label: "Facebook",
    href: "https://web.facebook.com/verdantino/",
    icon: Facebook,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@verdantino.com",
    icon: TikTokIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@verdantino",
    icon: Youtube,
  },
];

const companyLinks = [
  { label: "Our Mission", href: "/#mission" },
  { label: "Our Ecosystem", href: "/#ecosystem" },
  { label: "Education", href: "/education" },
  { label: "Knowledge", href: "/#grower" },
];

const freshLinks = [
  { label: "Home", href: "/" },
  { label: "Fresh Microgreens", href: "/fresh#microgreens" },
  { label: "Our Growing Process", href: "/fresh#process" },
  { label: "Why Verdantino", href: "/fresh#why-fresh" },
];

const orderLinks = [
  { label: "Household Orders", href: "/fresh/order/home" },
  { label: "Restaurant Orders", href: "/fresh/order/restaurant" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const isFresh = pathname.startsWith("/fresh");
  const isEducation = pathname.startsWith("/education");

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-ink text-white"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-12">

          {/* Brand column */}
          <div className="min-w-0">
            <div className="max-w-xs">
              <Logo
                tone="light"
                size="compact"
                showTagline={true}
                subBrand={isFresh ? "FRESH" : isEducation ? "EDUCATION" : undefined}
                href={isFresh ? "/fresh" : isEducation ? "/education" : "/"}
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {isFresh
                ? "Fresh microgreens, thoughtfully cultivated for everyday meals and professional kitchens."
                : "Growing a greener future through fresh food, knowledge and innovation."}
            </p>
          </div>

          {/* Fresh / Explore column */}
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] uppercase text-white/40">
              {isFresh ? "VERDANTINO FRESH" : "Explore"}
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {isFresh
                ? freshLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))
                : categories.map((cat) => (
                    <li key={cat.id}>
                      {cat.href ? (
                        <Link
                          href={cat.href}
                          className="text-sm text-white/70 transition-colors hover:text-white"
                        >
                          {cat.name}
                        </Link>
                      ) : (
                        <span className="text-sm text-white/35 cursor-default">
                          {cat.name}
                        </span>
                      )}
                    </li>
                  ))}
            </ul>
          </div>

          {/* Orders / Company column */}
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] uppercase text-white/40">
              {isFresh ? "Orders & Enquiries" : "Company"}
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {isFresh
                ? orderLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))
                : companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
            </ul>
          </div>

          {/* Connect column */}
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] uppercase text-white/40">
              Connect
            </p>
            <ul className="flex gap-3 mb-6" role="list">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`VERDANTINO on ${label}`}
                    title={`Follow VERDANTINO on ${label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition duration-200 hover:border-white/50 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            {/* Contact details */}
            <ul className="flex flex-col gap-3" role="list">
              <li>
                <a
                  href="mailto:hello@verdantino.com"
                  className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                  <span>hello@verdantino.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+94743135906"
                  aria-label="Call VERDANTINO on 074 313 5906"
                  className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                  <span>074 313 5906</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/94743135906"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with VERDANTINO on WhatsApp at 074 313 5906"
                  className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                  <span>WhatsApp: 074 313 5906</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            &copy; {year} VERDANTINO ECO INNOVATIONS. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Fresh food growing &bull; Knowledge &bull; Innovation
          </p>
        </div>
      </div>
    </footer>
  );
}
