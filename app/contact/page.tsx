import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Schedule a consultation or tell Sevenroses Technology about your project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Tell us what you want to build"
        lead="Share a few details about your project, or ask us for a consultation."
      />
      <section aria-label="Contact details and form" className="bg-mist py-16 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <address className="space-y-8 not-italic">
            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-violet" aria-hidden="true" />
              <div>
                <h2 className="text-xl text-navy">Email</h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 inline-block break-all text-muted underline decoration-line underline-offset-4 transition-colors hover:text-violet"
                >
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-violet" aria-hidden="true" />
              <div>
                <h2 className="text-xl text-navy">Office</h2>
                <p className="mt-1 leading-relaxed text-muted">
                  {site.address[0]}
                  <br />
                  {site.address[1]}
                </p>
              </div>
            </div>
          </address>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
