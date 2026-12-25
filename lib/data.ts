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
  diagram?: "command";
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
    slug: "lgea-ikorodu",
    name: "LGEA Ikorodu",
    sector: "Public education",
    type: "Website and school portal",
    description:
      "The official website of the Local Government Education Authority in Ikorodu, Lagos, with searchable directories of its schools and vocational centres.",
    overview: [
      "LGEA Ikorodu looks after 69 public primary schools and 20 vocational centres. Its website gives parents, teachers and the public one place to find a school, follow the news and understand how the authority works.",
      "School staff reach the separate administration portal from the same site.",
    ],
    featuresTitle: "What the site offers",
    features: [
      { title: "Searchable directories", text: "Visitors look up a school or vocational centre by name, location or administrative zone." },
      { title: "News and notices", text: "Announcements, events and stories from across the division are published on the site." },
      { title: "Clear structure", text: "Each administrative section has its own summary, so people know who handles what." },
    ],
    color: "#F6D365",
    screens: [
      {
        src: "/images/case-studies/lgea-schools.webp",
        alt: "Primary Schools Directory with a search box, a zone filter and school cards",
        caption: "The directory of primary schools, with search and a filter for each zone.",
      },
      {
        src: "/images/case-studies/lgea-home.webp",
        alt: "LGEA Ikorodu home page with a search bar and figures for schools, centres and staff",
        caption: "The home page puts search and the authority’s key figures first.",
      },
      {
        src: "/images/case-studies/lgea-centres.webp",
        alt: "Vocational Centres Directory with search and centre cards",
        caption: "Vocational centres have a directory of their own.",
      },
      {
        src: "/images/case-studies/lgea-sections.webp",
        alt: "Administrative Sections page with a card for each department",
        caption: "Each section’s responsibilities, in plain terms.",
      },
    ],
    mobile: {
      src: "/images/case-studies/lgea-mobile.webp",
      alt: "The schools directory on a phone",
      caption: "Finding a school on a phone.",
    },
    url: "https://lgeaikorodu.org.ng",
    testimonialId: "school-portal",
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
    slug: "vamoovego",
    name: "VamooveGo",
    sector: "Food technology",
    type: "Marketplace",
    description:
      "A student-powered food ordering platform connecting student customers with student vendors and student riders for convenient ordering and delivery.",
    overview: [
      "VamooveGo is built around one idea: students can run the whole chain themselves. The people ordering, cooking and delivering all belong to the same community.",
    ],
    featuresTitle: "Three groups, one platform",
    features: [
      { title: "Student customers", text: "Browse vendors, open a menu and add meals to a cart, on a phone or a laptop." },
      { title: "Student vendors", text: "Manage their menu, follow incoming orders and request payouts from one dashboard." },
      { title: "Student riders", text: "Set themselves as available, then carry orders from the vendor to the customer." },
    ],
    color: "#7557DE",
    screens: [
      {
        src: "/images/case-studies/vamoovego-home.webp",
        alt: "VamooveGo home page with the headline Good Food, Delivered By Students beside a delivery rider",
        caption: "The home page, with one way in for hungry students and one for new riders.",
      },
      {
        src: "/images/case-studies/vamoovego-restaurants.webp",
        alt: "Discover Restaurants page with a search box and cards for campus vendors",
        caption: "Vendors on campus, each with an expected delivery time.",
      },
      {
        src: "/images/case-studies/vamoovego-add-to-cart.webp",
        alt: "Window for adding jollof rice and plantain to the cart, with price and quantity",
        caption: "Choosing a quantity before adding a meal to the cart.",
      },
      {
        src: "/images/case-studies/vamoovego-vendor-orders.webp",
        alt: "Vendor orders table with items, prices, statuses and a button to mark orders completed",
        caption: "The vendor’s order list, where finished orders are marked as completed.",
      },
    ],
    mobile: {
      src: "/images/case-studies/vamoovego-mobile.webp",
      alt: "A vendor’s menu on a phone",
      caption: "Browsing a vendor’s menu on a phone.",
    },
    note: "Screens show sample vendors, prices and orders.",
  },
  {
    slug: "omnitest",
    name: "OmniTest",
    sector: "Education technology",
    type: "In-house product",
    description:
      "Our own computer-based testing platform, where organisations set and supervise exams and candidates sit them online.",
    overview: [
      "OmniTest has two sides. Administrators prepare exams, register candidates and watch a sitting as it happens. Candidates confirm who they are with a photo, then work through a calm, timed exam screen.",
    ],
    featuresTitle: "How it works",
    features: [
      { title: "Photo check before the exam", text: "Candidates take a photo with their camera before they can start." },
      { title: "A focused exam screen", text: "One question at a time, with the time left and every question number in view." },
      { title: "Live supervision", text: "Supervisors see each candidate’s progress, connection and warnings during the exam." },
      { title: "Exam management", text: "Organisations keep their exams, question bank and candidates in one place." },
    ],
    color: "#CDEFD8",
    screens: [
      {
        src: "/images/case-studies/omnitest-exam.webp",
        alt: "OmniTest exam screen with a multiple-choice question, a countdown and a question list",
        caption: "The exam screen: one question, the time left and a way to move around.",
      },
      {
        src: "/images/case-studies/omnitest-monitoring.webp",
        alt: "Live monitoring screen with candidate cards, progress bars and an activity feed",
        caption: "Live monitoring, with a feed of anything a supervisor should look at.",
      },
      {
        src: "/images/case-studies/omnitest-dashboard.webp",
        alt: "Admin dashboard with totals, recent exams and shortcuts",
        caption: "The administrator’s overview of candidates and exams.",
      },
      {
        src: "/images/case-studies/omnitest-exams.webp",
        alt: "Exam list with status, duration, questions and candidates for each",
        caption: "Every exam, from draft to completed.",
      },
    ],
    mobile: {
      src: "/images/case-studies/omnitest-mobile.webp",
      alt: "An exam question on a phone",
      caption: "The same exam on a phone.",
    },
    note: "Screens are from the product prototype and show sample data.",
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
      { title: "Transfer records", text: "Each record holds the officer’s rank, name, division and date of transfer." },
      { title: "Division dashboards", text: "A division’s admin officer adds new records and sees the ones they have entered." },
      { title: "Area Command view", text: "The command sees the transfers from all of its divisions in one table." },
    ],
    color: "#DCE4F5",
    screens: [
      {
        src: "/images/case-studies/police-command.webp",
        alt: "Area Command dashboard with transfer totals and a table of records from several divisions",
        caption: "The Area Command’s view, with transfers from every division.",
      },
      {
        src: "/images/case-studies/police-division.webp",
        alt: "Division dashboard with a button to add a record and a table of transferred personnel",
        caption: "A division’s dashboard, showing its own transfer records.",
      },
      {
        src: "/images/case-studies/police-add.webp",
        alt: "Form for a new transfer record with rank, full name, division and date",
        caption: "Adding a transfer takes four details.",
      },
    ],
    note: "Screens show sample officers and figures, not real records.",
    diagram: "command",
  },
  {
    slug: "afrik-tastybites",
    name: "Afrik TastyBites",
    sector: "Food and catering",
    type: "Online store",
    description:
      "A website and online ordering experience for a West African food, cake and catering business in Belleville, Canada.",
    overview: [
      "Afrik TastyBites cooks Nigerian dishes, bakes cakes and caters for events in Ontario. The site lets its food do the talking, then takes customers from the menu to a paid order.",
    ],
    featuresTitle: "What the site does",
    features: [
      { title: "Services at a glance", text: "African dishes, cakes, small chops and catering are each shown with the business’s own photos." },
      { title: "Cart and checkout", text: "Customers add dishes to a cart, give delivery details and pay by card on one page." },
      { title: "Direct contact", text: "A WhatsApp button stays within reach for questions and event orders." },
    ],
    color: "#F4DFC8",
    screens: [
      {
        src: "/images/case-studies/afrik-taste.webp",
        alt: "Red banner reading Crave the True Taste of Africa beside a plate of stew",
        caption: "A bold invitation to order, in the brand’s own red.",
      },
      {
        src: "/images/case-studies/afrik-home.webp",
        alt: "Home page with the headline The Best Food, Cake and Pastry in Belleville",
        caption: "The home page opens on what the business makes, and where.",
      },
      {
        src: "/images/case-studies/afrik-services.webp",
        alt: "Photo tiles for African dishes, cakes, small chops and catering",
        caption: "Four services, shown through the food itself.",
      },
      {
        src: "/images/case-studies/afrik-checkout.webp",
        alt: "Checkout page with delivery details, card payment and an order summary",
        caption: "Delivery, payment and the order on a single page.",
      },
    ],
    mobile: {
      src: "/images/case-studies/afrik-mobile.webp",
      alt: "The home page on a phone",
      caption: "The home page on a phone.",
    },
    note: "The order in the checkout screen is a sample.",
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
