
import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Cients from '@/components/sections/OurClients';
import Services from '@/components/sections/OurService';
import Testimonial from '@/components/sections/Testimonial';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/sections/Footer';
import ScrollToTopButton from '@/components/sections/ScrollToTop';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <Header />
      <Hero />
      <Cients />
      <Services/>
      <Testimonial />
      <CTA />
      <Footer />
      <ScrollToTopButton />
    </main>
  );
}