import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Approach from "@/components/sections/Approach";
import CTA from "@/components/sections/CTA";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web and mobile development, cloud infrastructure, product design and DevOps from Sevenroses Technology.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services built around how your business works"
        lead="Take one service or the whole journey, from the first design to a system that is monitored and running."
      />
      <section aria-label="All services" className="bg-mist py-16 lg:py-28">
        <div className="shell grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="reveal group flex flex-col overflow-hidden rounded-card border border-line bg-white transition-colors duration-300 hover:border-violet/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-white">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 768px) 600px, 95vw"
                  className={`transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] ${
                    service.contain ? "object-contain p-8" : "object-cover"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 lg:p-9">
                <h2 className="text-card text-navy">{service.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[0.9375rem] font-medium text-navy">
                      <Check className="size-4 shrink-0 text-violet" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}
