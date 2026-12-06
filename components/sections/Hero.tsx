'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function SevenrosesCorporateHero() {
  return (
    <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center bg-[#0B0D10] text-white overflow-hidden">
      {/* Full-Bleed Unsplash Background Picture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85"
          alt="Modern corporate executive office environment"
          fill
          priority
          unoptimized
          className="object-cover object-right sm:object-center"
        />

        {/* Deeper Dark Overlay on Left Text Area, Fading Clear on Right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/95 via-[#0B0D10]/75 to-[#0B0D10]/15"
          aria-hidden="true"
        />
      </div>

      {/* Left-Aligned, Vertically Centered Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-2xl space-y-6">
          {/* Tagline in Brand Secondary Blue (#7557DE) */}
          

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.12] text-white">
            Digital solutions built to elevate ambitious brands.
          </h1>

          {/* Clean Body Copy */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            We partner with forward-thinking companies and institutions across 
            Nigeria to design, build, and scale custom web platforms, mobile 
            applications, and enterprise software that drive measurable growth.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#102C54] text-white font-medium px-7 py-4 rounded-lg hover:bg-[#0B1F3D] border border-white/15 transition-colors text-sm shadow-sm"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/25 font-medium px-7 py-4 rounded-lg hover:bg-white hover:text-[#102C54] transition-colors text-sm"
            >
              <span>Explore Our Work</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}