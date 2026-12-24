'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Plus } from 'lucide-react';
import { services, type Service } from '@/lib/data';

function ServiceImage({ service, sizes }: { service: Service; sizes: string }) {
  return (
    <Image
      src={service.image}
      alt={service.alt}
      fill
      sizes={sizes}
      className={service.contain ? 'bg-white object-contain p-8' : 'object-cover'}
    />
  );
}

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-20 lg:py-32">
      <div className="shell">
        <div className="reveal max-w-3xl">
          <h2 id="services-heading" className="text-section text-navy">
            Everything it takes to design, build and run your product
          </h2>
          <p className="mt-5 max-w-2xl text-lead text-muted">
            Tailored digital solutions that streamline operations and drive measurable business growth.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          <ul className="border-t border-line">
            {services.map((service, i) => {
              const open = i === active;
              return (
                <li key={service.slug} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={open}
                      aria-controls={`service-${service.slug}`}
                      className={`flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-card transition-colors duration-200 lg:py-6 ${
                        open ? 'text-violet' : 'text-navy hover:text-violet'
                      }`}
                    >
                      {service.title}
                      <Plus
                        className={`size-6 shrink-0 transition-transform duration-500 ease-out-expo ${open ? 'rotate-45' : ''}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={`service-${service.slug}`}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8">
                        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-card border border-line lg:hidden">
                          <ServiceImage service={service} sizes="90vw" />
                        </div>
                        <p className="max-w-lg leading-relaxed text-muted">{service.description}</p>
                        <ul className="mt-5 space-y-2.5">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-[0.9375rem] font-medium text-navy">
                              <Check className="size-4 shrink-0 text-violet" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/services#${service.slug}`}
                          className="mt-5 inline-block py-1 text-[0.9375rem] font-semibold text-violet underline decoration-violet/35 underline-offset-4 transition-colors hover:decoration-violet"
                        >
                          More about {service.title === 'DevOps' ? 'DevOps' : service.title.toLowerCase()}
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28 h-[38rem] max-h-[calc(100vh-9rem)] overflow-hidden rounded-card border border-line bg-mist">
              {services.map((service, i) => (
                <div
                  key={service.slug}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-out-expo ${
                    i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                >
                  <ServiceImage service={service} sizes="600px" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
