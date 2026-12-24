import Image from "next/image";
import Link from "next/link";
import { navLinks, services, site } from "@/lib/data";

const linkClass = "inline-block py-1.5 text-white/70 transition-colors duration-200 hover:text-white";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="shell pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="inline-block" aria-label="Sevenroses Technology, home">
              <Image src="/images/logo-light.png" alt="" width={700} height={146} sizes="200px" className="h-9 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs leading-relaxed text-white/70">
              We engineer software and deliver technology solutions that help businesses innovate, operate and grow.
            </p>
          </div>

          <nav aria-label="Company">
            <h2 className="text-base tracking-normal">Company</h2>
            <ul className="mt-4 text-[0.9375rem]">
              {[...navLinks, { name: "Contact", href: "/contact" }].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="text-base tracking-normal">Services</h2>
            <ul className="mt-4 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-base tracking-normal">Our office</h2>
            <address className="mt-4 text-[0.9375rem] not-italic leading-relaxed text-white/70">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a href={`mailto:${site.email}`} className={`${linkClass} mt-3 break-all`}>
                {site.email}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/15 pr-16 pt-6 text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/privacy" className={linkClass}>
              Privacy policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms of service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
