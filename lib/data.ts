export const site = {
  name: "Sevenroses Technology",
  email: "info@sevenroses.com.ng",
  address: ["Ipaja Road, Alimosho,", "Lagos, Nigeria."],
};

export const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case studies", href: "/case-studies" },
  { name: "Blog", href: "/blog" },
];

export const clients = [
  { name: "Nigeria Police Force", logo: "/images/Police_logo.jpg", width: 316, height: 316, className: "h-20" },
  // The source file is white on black, so it is inverted to sit on a white page.
  { name: "Sore Adebisi Studio", logo: "/images/SORE-LOGO.jpeg", width: 545, height: 257, className: "h-16 invert" },
  { name: "Afrik Tastybites", logo: "/images/afrik.png", width: 3264, height: 3264, className: "h-28" },
  { name: "Milarii", logo: "/images/millari-joint.png", width: 2782, height: 993, className: "h-14" },
];

export interface Service {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  /** Illustrations on a white background are shown whole instead of cropped. */
  contain?: boolean;
}

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom software",
    description:
      "Software engineered around your business needs. We build scalable, secure and reliable applications that simplify operations and support growth.",
    highlights: ["Bespoke enterprise portals", "Workflow and process automation"],
    image: "/images/software.jpg",
    alt: "Workspace dashboard with a schedule and sales leads",
  },
  {
    slug: "web-development",
    title: "Web development",
    description:
      "Fast, responsive corporate websites, customer portals and web platforms designed to build trust and drive conversions.",
    highlights: ["Corporate and brand websites", "E-commerce and web portals"],
    image: "/images/website.jpg",
    alt: "Website open on a laptop resting on a red block",
  },
  {
    slug: "mobile-development",
    title: "Mobile development",
    description:
      "Intuitive, high-performing iOS and Android applications that keep your brand accessible to customers on the move.",
    highlights: ["iOS and Android applications", "Seamless customer experiences"],
    image: "/images/mobile.jpg",
    alt: "Hand holding a phone with a mobile app open",
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud infrastructure",
    description:
      "Resilient cloud environments structured for high availability, security and smooth expansion as demand grows.",
    highlights: ["High-availability cloud setup", "Security and data resilience"],
    image: "/images/cloud-infra.jpg",
    alt: "Glass cloud with servers inside it",
    contain: true,
  },
  {
    slug: "product-design",
    title: "Product design",
    description:
      "Clear, brand-aligned interfaces and product experiences crafted to make complex journeys feel effortless.",
    highlights: ["Brand and interface systems", "User experience and prototyping"],
    image: "/images/product-design.jpg",
    alt: "Hands holding a tablet with a data dashboard",
  },
  {
    slug: "devops",
    title: "DevOps",
    description:
      "Streamlined release pipelines, automated testing and reliable monitoring that keep deployments fast and predictable.",
    highlights: ["Automated release pipelines", "Continuous performance monitoring"],
    image: "/images/devops.jpg",
    alt: "The DevOps loop: plan, create, verify, package, release, configure, monitor",
    contain: true,
  },
];

export interface Screen {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  sector: string;
  type: string;
  description: string;
  overview: string[];
  featuresTitle: string;
  features: { title: string; text: string }[];
  /** Colour behind the cover and the screenshots. */
  color: string;
  /**
   * Desktop screenshots, 16:10. The first is used on the cover. To add some, save them in
   * public/images/case-studies and list them here: they replace the diagram automatically.
   */
  screens?: Screen[];
  /** Phone screenshot, 390 x 844 proportions. */
  mobile?: Screen;
  /** Cover drawing for projects without screenshots. */
  diagram?: "delivery" | "command";
  note?: string;
  url?: string;
  testimonialId?: string;
}

export const projects: Project[] = [
  {
    slug: "milarii",
    name: "Milarii",
    sector: "Compliance technology",
    type: "In-house product",
    description:
      "Our own compliance infrastructure platform, focused on identity verification, facial authentication and business onboarding.",
    overview: [
      "Milarii is a product we design and build ourselves. It helps African businesses confirm who their customers are, check the companies they work with and screen for money-laundering risk, from one dashboard and one API.",
      "It is being prepared for early access, and businesses can join the waitlist today.",
    ],
    featuresTitle: "How it works",
    features: [
      { title: "Three ways to integrate", text: "Teams can share a no-code verification link, add the SDK to their app or call the API." },
      { title: "A view for each role", text: "Owners, developers, operations staff and compliance officers each get a dashboard for their own work." },
      { title: "Editable workflows", text: "Choose accepted IDs, selfie and liveness checks and screening rules without writing code." },
      { title: "People decide grey areas", text: "Unclear cases go to a review queue, where a compliance officer makes the decision." },
    ],
    color: "#DDF06A",
    screens: [
      {
        src: "/images/case-studies/milarii-dashboard.webp",
        alt: "Milarii home screen with verification counts, approval rate and a weekly volume chart",
        caption: "The owner’s home screen: volume, approval rate and the cases that need attention.",
      },
      {
        src: "/images/case-studies/milarii-verifications.webp",
        alt: "Table of customer verifications with checks, risk scores and statuses",
        caption: "Every verification, with its checks, risk score and status.",
      },
      {
        src: "/images/case-studies/milarii-workflows.webp",
        alt: "Workflow editor with switches for consent, accepted IDs and selfie checks",
        caption: "The workflow editor, with a summary of what the customer will see.",
      },
      {
        src: "/images/case-studies/milarii-sdk.webp",
        alt: "Phone preview of the verification flow beside test scenarios",
        caption: "A live preview for testing the mobile flow before release.",
      },
    ],
    note: "Screens are from the product prototype and show sample data.",
    url: "https://milarii.vercel.app",
  },
  {
    slug: "sore-adebisi",
    name: "Sore Adebisi",
    sector: "Digital commerce",
    type: "Marketplace",
    description:
      "An online marketplace where people can explore and buy illustrated portraits by the artist Sore Adebisi.",
    overview: [
      "Sore Adebisi makes illustrated portraits of musicians and cultural figures. The marketplace gives that work a home of its own, where visitors can learn the story behind a collection and buy a piece from it.",
      "The design stays black and quiet so that the colour comes from the artwork.",
    ],
    featuresTitle: "What the marketplace does",
    features: [
      { title: "Collections", text: "Portraits are grouped into collections, each with the idea behind it." },
      { title: "Cart and checkout", text: "Visitors choose a portrait, add it to the cart and give their delivery details." },
      { title: "Custom portraits", text: "People can also ask the artist to create a portrait for them." },
    ],
    color: "#C9211C",
    screens: [
      {
        src: "/images/case-studies/sore-home.webp",
        alt: "Marketplace home page with the title Sore Adebisi’s Collection above a stack of portraits",
        caption: "The home page opens with the collection itself.",
      },
      {
        src: "/images/case-studies/sore-about.webp",
        alt: "About our Collection section beside an illustrated portrait",
        caption: "The story behind the portrait series.",
      },
      {
        src: "/images/case-studies/sore-custom-portrait.webp",
        alt: "Section inviting visitors to request a personalised portrait",
        caption: "An invitation to commission a personal portrait.",
      },
      {
        src: "/images/case-studies/sore-how-it-works.webp",
        alt: "Four numbered steps from selecting a portrait to receiving it",
        caption: "Buying a portrait, explained in four steps.",
      },
    ],
    mobile: {
      src: "/images/case-studies/sore-mobile.webp",
      alt: "The marketplace home page on a phone",
      caption: "The same experience on a phone.",
    },
    testimonialId: "visual-identity",
  },
  {
    slug: "nigeria-police-force",
    name: "Nigeria Police Force",
    sector: "Public sector",
    type: "Administrative system",
    description:
      "A personnel transfer management system that helps divisions under an Area Command maintain and manage records of transferred police personnel.",
    overview: [
      "When officers move between divisions, their records have to be kept up to date. This system gives the divisions under an Area Command one way to maintain and manage those transfer records.",
    ],
    featuresTitle: "What the system covers",
    features: [
      { title: "Transfer records", text: "Divisions maintain the records of personnel who have been transferred." },
      { title: "Area Command structure", text: "Built around the divisions that sit under a single Area Command." },
    ],
    color: "#DCE4F5",
    diagram: "command",
  },
  {
    slug: "vamoovgo",
    name: "VamoovGo",
    sector: "Food technology",
    type: "Marketplace",
    description:
      "A student-powered food ordering platform connecting student customers with student vendors and student riders for convenient ordering and delivery.",
    overview: [
      "VamoovGo is built around one idea: students can run the whole chain themselves. The people ordering, cooking and delivering all belong to the same community.",
    ],
    featuresTitle: "Three groups, one platform",
    features: [
      { title: "Student customers", text: "Order food from vendors in their own student community." },
      { title: "Student vendors", text: "Sell to the students around them through the platform." },
      { title: "Student riders", text: "Carry each order from the vendor to the customer." },
    ],
    color: "#7557DE",
    diagram: "delivery",
  },
];

export const steps = [
  {
    title: "Research",
    text: "We start with your organisation, your audience and your goals, so what we build answers a real need.",
  },
  {
    title: "Strategy",
    text: "We shape a plan that combines creativity and data, and ties your vision to outcomes you can measure.",
  },
  {
    title: "Execution",
    text: "We design, build and release with precision, making sure every detail works together.",
  },
];

export const testimonials = [
  {
    id: "delivery-partner",
    quote:
      "Throughout the project, the team demonstrated a strong commitment to delivery. They remained responsive to changing requirements, maintained clear communication and consistently focused on building a solution that met our objectives.",
    name: "Delivery Manager",
    organization: "PMS Solution, Abuja",
  },
  {
    id: "school-portal",
    quote:
      "Rolling out a digital solution across multiple schools required careful coordination and a clear understanding of our administrative needs. Sevenroses delivered a platform that helps us manage information and streamline everyday processes.",
    name: "Education Operations Lead",
    organization: "LGEA Ikorodu Portal, Lagos",
  },
  {
    id: "visual-identity",
    quote:
      "Sevenroses understood the importance of creating a digital experience that reflected our creative identity. The result brought together thoughtful design, smooth interactions and a polished presentation of our work.",
    name: "Visual Director",
    organization: "Sore Adebisi Studio, Lagos",
  },
];
