'use client';

import React, { useState } from 'react';
import { agencyData } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function AgencyHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          {agencyData.brand?.logo && (
            <Image
              src={agencyData.brand.logo}
              alt={`${agencyData.brand?.logoText || 'Sevenroses'} logo`}
              width={36}
              height={36}
              className="h-8 sm:h-9 w-auto object-contain"
              priority
              unoptimized
            />
          )}

          <span className="text-xl font-bold tracking-tight text-[#102C54]">
            {agencyData.brand?.logoText}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-10 xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[15px] font-medium text-[#0B0D10]/85 hover:text-[#7557DE] transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right-Hand CTA Action Button */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="#callback"
            className="px-6 py-3 bg-[#102C54] text-white text-sm font-semibold rounded-lg hover:bg-[#0b1f3d] transition-all active:scale-[0.98] whitespace-nowrap"
          >
            Request Callback
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-[#102C54] hover:bg-slate-50 transition-colors"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-2 text-base font-medium text-[#0B0D10] hover:text-[#7557DE] border-b border-slate-100 last:border-none transition-colors"
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-4">
              <Link
                href="#callback"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-6 py-3 bg-[#102C54] text-white text-sm font-semibold rounded-lg hover:bg-[#0b1f3d] transition-colors"
              >
                Request Callback
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
