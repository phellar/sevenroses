export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  illustrationType: 'research' | 'strategy' | 'execution';
}

export const agencyData = {
  brand: {
    logo: "./LOGO-PNG.png",
    // name: "Sevenroses Technology",
    logoText: "",
    tagline: "Crafting Digital Experiences",
  },
  navLinks: [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Blog", href: "#blog" },
    { name: "FAQs", href: "#faqs" },
  ],
  hero: {
    headlinePrefix: "Crafting Digital Experiences That Redefine",
    headlineItalic: "Clients",
    bio: "At Nacreous, we craft bespoke digital solutions that elevate your online presence and drive measurable results.",
    ctaText: "Our Services",
    ctaHref: "#services",
  },
  featuresSection: {
    titlePrefix: "What Sets Us",
    titleItalic: "Apart!",
    description: "Our expertise lies in crafting bespoke web solutions, optimizing digital strategies, and delivering measurable results.",
    cards: [
      {
        id: "01",
        title: "Research",
        description: "We dive deep into understanding your brand, audience, and goals, uncovering insights to shape your digital success.",
        bgColor: "bg-[#E2F1E1]", // Light Sage Green
        textColor: "text-[#1B291A]",
        illustrationType: "research"
      },
      {
        id: "02",
        title: "Strategy",
        description: "We craft tailored plans that combine creativity and data to align your vision with measurable outcomes.",
        bgColor: "bg-[#9CB3FF]", // Soft Periwinkle Blue
        textColor: "text-[#0F1C4D]",
        illustrationType: "strategy"
      },
      {
        id: "03",
        title: "Execution",
        description: "We bring concepts to life with precision, ensuring every detail works seamlessly to achieve impactful results.",
        bgColor: "bg-[#D4BBFF]", // Gentle Lavender
        textColor: "text-[#28114B]",
        illustrationType: "execution"
      }
    ] as ServiceCard[]
  }
};