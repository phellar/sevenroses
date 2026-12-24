'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/data';
import Button from '@/components/ui/Button';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // White bar once the page moves; clear over the navy opening band otherwise.
  const light = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light ? 'border-b border-line bg-white/95 text-navy backdrop-blur-md' : 'on-dark border-b border-transparent text-white'
      }`}
    >
      <div className={`shell relative z-10 flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-18' : 'h-22'}`}>
        <Link href="/" onClick={() => setOpen(false)} aria-label="Sevenroses Technology, home" className="relative block h-8 w-[153px] sm:h-9 sm:w-[172px]">
          <Image src="/images/logo-light.png" alt="" fill sizes="172px" loading="eager" className={`object-contain object-left transition-opacity duration-300 ${light ? 'opacity-0' : ''}`} />
          <Image src="/images/logo-dark.png" alt="" fill sizes="172px" loading="eager" className={`object-contain object-left transition-opacity duration-300 ${light ? '' : 'opacity-0'}`} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className="group relative py-2 text-[0.9375rem] font-medium"
              >
                {link.name}
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current transition-transform duration-300 ease-out-expo group-hover:scale-x-100 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" variant={light ? 'navy' : 'white'}>
            Contact us
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2.5 flex size-11 items-center justify-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-0 top-0 flex h-dvh flex-col justify-between bg-navy px-5 pb-10 pt-28 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              className={`border-b border-white/15 py-5 font-heading text-3xl font-bold tracking-tight transition-transform duration-500 ease-out-expo ${
                open ? 'translate-y-0' : 'translate-y-6'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="grid" onClick={() => setOpen(false)}>
          <Button href="/contact" variant="white" arrow>
            Contact us
          </Button>
        </div>
      </div>
    </header>
  );
}
