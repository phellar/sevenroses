import React from "react";
import Link from "next/link";

const SEVENROSES_LINKS = [
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case studies", href: "#case-studies" },
  { label: "Testimonials", href: "#testimonials" },
];

const INFO_LINKS = [
  { label: "Privacy policy", href: "#privacy" },
  { label: "Terms of service", href: "#terms" },
  { label: "Request callback", href: "#callback" },
  { label: "Contact us", href: "#contact" },
];

const Footer = () => {
  return (
    <footer
      aria-labelledby="footer-brand-heading"
      className="w-full bg-[#0B0D10] text-white"
    >
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 pb-14 md:grid-cols-12">
          {/* Brand, Summary & Office Block */}
          <div className="space-y-6 md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Sevenroses Technology Home"
            >
              {/* Update filename to match your asset in public/images/ (e.g., .png, .svg, .webp) */}
              <img
                src="/images/sevenroses-logo.png"
                alt="Sevenroses logo"
                className="h-8 w-auto object-contain"
              />
              <span
                id="footer-brand-heading"
                className="font-heading text-xl font-bold tracking-tight text-white"
              >
                Sevenroses
              </span>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Enterprise and digital solutions partner building dependable
              software, web platforms, and scalable systems for organizations
              and ambitious brands.
            </p>

            <div className="border-l-2 border-[#7557DE] pl-4">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#9D85F0]">
                Lagos Office
              </p>
              <address className="mt-2 not-italic text-sm leading-relaxed text-white/80">
                Ipaja Road, Alimosho, Lagos, Nigeria.
              </address>
              <div className="mt-3 space-y-1 text-sm text-white/80">
                <p>RC: 9847755</p>
                <p>hello@sevenrosestech.com</p>
              </div>
            </div>
          </div>

          {/* Two Clean Navigation Columns */}
          <div className="grid gap-10 sm:grid-cols-2 md:col-span-6 md:justify-items-center">
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                Sevenroses
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-white/75">
                {SEVENROSES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                Info
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-white/75">
                {INFO_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="border-t border-white/10 pt-6 text-xs text-white/60">
          <p>© 2026 Sevenroses Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;