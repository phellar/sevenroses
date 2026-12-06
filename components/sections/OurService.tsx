'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  href: string;
}

const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Custom Software Development',
    description:
      'Tailored software systems engineered around your exact business workflows, operational rules, and long-term growth goals.',
    highlights: ['Bespoke Enterprise Portals', 'Workflow & Process Automation'],
    image: '/images/services/custom-software.jpg',
    alt: 'Custom enterprise software solution workspace',
    href: '#contact',
  },
  {
    number: '02',
    title: 'Web Development',
    description:
      'Fast, responsive corporate websites, customer portals, and web platforms designed to build trust and drive conversions.',
    highlights: ['Corporate & Brand Websites', 'Custom E-Commerce & Web Portals'],
    image: '/images/services/web-development.jpg',
    alt: 'Modern web platform displayed across screens',
    href: '#contact',
  },
  {
    number: '03',
    title: 'Mobile Development',
    description:
      'Intuitive, high-performing iOS and Android applications that keep your brand accessible to customers on the move.',
    highlights: ['iOS & Android Applications', 'Seamless Customer Experiences'],
    image: '/images/services/mobile-development.jpg',
    alt: 'Mobile application experience on a smartphone',
    href: '#contact',
  },
  {
    number: '04',
    title: 'Cloud Infrastructure',
    description:
      'Scalable, resilient cloud environments structured for high availability, security, and smooth expansion as demand grows.',
    highlights: ['High-Availability Cloud Setup', 'Security & Data Resilience'],
    image: '/images/services/cloud-infrastructure.jpg',
    alt: 'Scalable cloud infrastructure and operations environment',
    href: '#contact',
  },
  {
    number: '05',
    title: 'Product Design',
    description:
      'Clear, brand-aligned user interfaces and seamless product experiences crafted to make complex journeys feel effortless.',
    highlights: ['Brand & Interface Systems', 'User Experience & Prototyping'],
    image: '/images/services/product-design.jpg',
    alt: 'Product design and user experience planning session',
    href: '#contact',
  },
  {
    number: '06',
    title: 'DevOps',
    description:
      'Streamlined release pipelines, automated testing, and reliable system monitoring that keep deployments fast and predictable.',
    highlights: ['Automated Release Pipelines', 'Continuous Performance Monitoring'],
    image: '/images/services/devops.jpg',
    alt: 'Automated delivery and continuous system operations',
    href: '#contact',
  },
  {
    number: '07',
    title: 'AI Solutions',
    description:
      'Practical artificial intelligence workflows, smart assistants, and automation tools built to save time and sharpen decision-making.',
    highlights: ['Intelligent Business Assistants', 'Smart Operational Automation'],
    image: '/images/services/ai-solutions.jpg',
    alt: 'Intelligent automation and AI-driven business tools',
    href: '#contact',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#102C54] text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      {/* Rounded Dashed Frame Container */}
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] border-2 border-dashed border-[#7557DE]/55 bg-[#0D2446]/60 px-6 sm:px-10 lg:px-14 py-14 lg:py-20">
        
        {/* Centered Header Block */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#7557DE]">
            What We Do
          </p>

          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.15] text-white"
          >
            Explore Our Services
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Tailored digital solutions built to elevate your brand, streamline operations, and drive measurable business growth.
          </p>
        </div>

        {/* Dashed Horizontal Divider */}
        <div
          className="my-12 lg:my-14 border-t border-dashed border-white/15"
          aria-hidden="true"
        />

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const isLastOddCard =
              services.length % 2 !== 0 && index === services.length - 1;

            return (
              <a
                key={service.title}
                href={service.href}
                className={`group flex flex-col sm:flex-row rounded-2xl bg-[#102C54] border border-white/12 overflow-hidden hover:border-[#7557DE] hover:bg-[#133361] transition-all duration-300 shadow-lg shadow-black/15 ${
                  isLastOddCard ? 'md:col-span-2' : ''
                }`}
              >
                {/* Left Image Slot */}
                <div
                  className={`relative aspect-[16/10] sm:aspect-auto min-h-[220px] overflow-hidden bg-[#091A34] shrink-0 ${
                    isLastOddCard ? 'sm:w-1/3' : 'sm:w-2/5'
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#102C54]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md text-xs font-bold tracking-wider bg-[#0B0D10]/80 text-white border border-white/10">
                    {service.number}
                  </span>
                </div>

                {/* Right Card Content */}
                <div className="flex flex-col flex-1 justify-between p-6 sm:p-7 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#7557DE] transition-colors">
                        {service.title}
                      </h3>
                      <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#7557DE] group-hover:border-[#7557DE] transition-colors">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                  </div>

                  {/* Key Deliverables List inside Card */}
                  <ul
                    className={`pt-4 border-t border-white/10 ${
                      isLastOddCard
                        ? 'grid sm:grid-cols-2 gap-2.5'
                        : 'space-y-2'
                    }`}
                  >
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-slate-200"
                      >
                        <Check className="w-3.5 h-3.5 text-[#7557DE] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}