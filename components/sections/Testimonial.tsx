'use client';

import { useState } from 'react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="bg-white py-20 lg:py-32">
      <div className="shell">
        <h2 id="testimonials-heading" className="reveal text-section text-navy">
          What our partners say
        </h2>

        {/* Quotes share one grid cell so the section keeps its height when switching. */}
        <div className="mt-10 grid lg:mt-14" aria-live="polite">
          {testimonials.map((t, i) => (
            <blockquote
              key={t.id}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 max-w-5xl font-heading text-[clamp(1.375rem,1.1rem+1.3vw,2.25rem)] font-medium leading-[1.4] tracking-[-0.015em] text-ink transition-[opacity,translate,visibility] duration-500 ease-out-expo ${
                i === active ? 'visible translate-y-0 opacity-100 delay-100' : 'invisible translate-y-4 opacity-0'
              }`}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          ))}
        </div>

        <div className="mt-12 grid gap-x-8 sm:grid-cols-3 lg:mt-16">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className="group relative cursor-pointer border-t border-line py-5 text-left"
            >
              <span
                className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-violet transition-transform duration-500 ease-out-expo ${
                  i === active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span
                className={`block font-semibold transition-colors ${
                  i === active ? 'text-violet' : 'text-navy group-hover:text-violet'
                }`}
              >
                {t.name}
              </span>
              <span className="mt-1 block text-sm text-muted">{t.organization}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
