import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Approach from "@/components/sections/Approach";
import Clients from "@/components/sections/OurClients";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sevenroses Technology is a Lagos-based team that engineers software and digital products for businesses and institutions.",
};

const values = [
  { title: "Collaboration", text: "Great technology is built on great partnerships, so we work with your team, not around it." },
  { title: "Clear communication", text: "You know what is being built, why it matters and what comes next." },
  { title: "Useful outcomes", text: "We measure a project by the difference it makes to the people using it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Technology for what’s next"
        lead="We’re a Lagos-based technology company working with businesses, institutions and forward-thinking organisations."
      />
      <section aria-labelledby="who-heading" className="bg-white py-20 lg:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative aspect-square overflow-hidden rounded-card">
            <Image
              src="/images/teammate.jpg"
              alt="The team working together on laptops around a table"
              fill
              sizes="(min-width: 1024px) 580px, 95vw"
              className="drift object-cover"
            />
          </div>
          <div>
            <h2 id="who-heading" className="reveal text-section text-navy">
              We build software that people rely on
            </h2>
            <p className="reveal mt-6 text-lead text-muted">
              We engineer software, develop digital products and deliver technology solutions that help businesses
              innovate, operate and grow.
            </p>
            <p className="reveal mt-4 text-lead text-muted">
              Our work ranges from administrative systems for the public sector to marketplaces, and includes two
              products of our own: Milarii for compliance and OmniTest for exams.
            </p>
          </div>
        </div>
      </section>
      <section aria-labelledby="values-heading" className="bg-mist py-20 lg:py-28">
        <div className="shell">
          <h2 id="values-heading" className="reveal text-section text-navy">
            What we value
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
            {values.map((v) => (
              <div key={v.title} className="reveal rounded-card border border-line bg-white p-7 lg:p-9">
                <h3 className="text-card text-navy">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Clients />
      <Approach />
      <CTA />
    </>
  );
}
