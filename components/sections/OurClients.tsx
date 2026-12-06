'use client';

import React from 'react';
import Image from 'next/image';

interface ClientItem {
  name: string;
  logo?: string;
}

const clientLogos: ClientItem[] = [
  { name: 'Nigeria-police', logo: '/images/Police_logo.jpg' },
  { name: 'Sore Adebisi Studio', logo: '/images/SORE-LOGO.jpeg' },
  { name: 'Afrik Tastybites', logo: '/images/afrik.png' },
  { name: 'Milarii', logo: '/images/millari-joint.png' },
];

const ClientCarouselSection = () => {
  const repeatedClients = [...clientLogos, ...clientLogos];

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative overflow-hidden border-t border-slate-100 bg-white py-20 font-sans lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Centered Header Block */}
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7557DE] sm:text-sm">
            Our Clients
          </p>

          <h2
            id="clients-heading"
            className="font-heading text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#102C54] sm:text-4xl lg:text-[44px]"
          >
            Built alongside brands shaping modern industries
          </h2>

          <p className="text-base leading-relaxed text-[#0B0D10]/75 sm:text-lg">
            Ambitious companies rely on Sevenroses to turn complex business goals
            into seamless digital experiences and measurable operational growth.
          </p>
        </div>

        {/* Continuous Logo Carousel */}
        <div className="relative mt-14 lg:mt-16">
          {/* Left & Right Edge Fade Masks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
            aria-hidden="true"
          />

          <div className="group flex overflow-hidden py-3">
            <div className="animate-client-marquee flex shrink-0 items-center gap-12 pr-12 group-hover:[animation-play-state:paused] sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20">
              {repeatedClients.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex h-16 min-w-[150px] select-none items-center justify-center px-4 opacity-100 transition-opacity duration-300 hover:opacity-80 sm:h-20 sm:min-w-[180px]"
                >
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={`${client.name} logo`}
                      width={170}
                      height={56}
                      className="max-h-11 w-auto object-contain sm:max-h-12"
                      unoptimized
                    />
                  ) : (
                    <span className="font-heading text-lg font-medium tracking-tight text-[#0B0D10] sm:text-xl">
                      {client.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Scroll Keyframes */}
      <style jsx>{`
        @keyframes clientMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-client-marquee {
          display: flex;
          width: max-content;
          animation: clientMarquee 28s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ClientCarouselSection;