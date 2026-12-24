import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/OurClients";
import Services from "@/components/sections/OurService";
import CaseStudies from "@/components/sections/CaseStudy";
import Approach from "@/components/sections/Approach";
import Testimonials from "@/components/sections/Testimonial";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <CaseStudies />
      <Approach />
      <Testimonials />
      <CTA />
    </>
  );
}
