import React from "react";
import Link from "next/link";

const CtaSection = () => {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="w-full bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#102C54] px-8 py-16 text-center text-white sm:px-14 md:py-24">
          {/* Subtle Dotted Map Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(#7557DE 1.25px, transparent 1.25px)",
              backgroundSize: "18px 18px",
              maskImage:
                "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
            }}
          />

          {/* Soft Depth Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-[#7557DE]/25 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9D85F0]">
              Built For Scale
            </p>

            <h2
              id="cta-heading"
              className="mt-4 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[56px]"
            >
              Let&apos;s build what comes next together
            </h2>

            <div className="mt-8 flex justify-center">
              <Link
                href="#callback"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-[#7557DE] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-white hover:bg-[#0B0D10]"
              >
                Build With Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;