import type { Section } from "@/components/ui/Prose";

export interface Post {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** ISO date, newest first in the list below. */
  date: string;
  image: string;
  alt: string;
  sections: Section[];
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export const posts: Post[] = [
  {
    slug: "custom-software-or-off-the-shelf",
    title: "Custom software or off the shelf: how to choose",
    summary:
      "Buying a ready-made tool is often the right call. Here is how to tell when it is, and when building your own pays off.",
    topic: "Custom software",
    date: "2026-12-24",
    image: "/images/software.jpg",
    alt: "Workspace dashboard with a schedule and sales leads",
    sections: [
      {
        paragraphs: [
          "Most organisations reach this question the same way. A spreadsheet has grown too big, or a subscription tool almost fits, and someone asks whether it is time to build something.",
          "Sometimes it is. Often it isn’t. The answer depends less on technology than on how unusual your work is.",
        ],
      },
      {
        heading: "Buy when your process is ordinary",
        paragraphs: [
          "Payroll, accounting, email and basic customer records work in much the same way almost everywhere. Established products have had years to handle the awkward cases, and you share the cost of maintaining them with every other customer.",
          "If a ready-made tool covers what you need and the gaps are small, buy it. Adjusting a habit costs less than maintaining software.",
        ],
      },
      {
        heading: "Build when the process is what sets you apart",
        paragraphs: ["Custom software starts to make sense when you notice signs like these:"],
        list: [
          "Staff copy the same information between two or more systems every day.",
          "You pay for several tools and use a small part of each.",
          "The way you work is the reason customers choose you, and no product supports it.",
          "Rules specific to your sector or organisation keep forcing workarounds.",
        ],
      },
      {
        heading: "Count the whole cost",
        paragraphs: [
          "Subscriptions look cheap until you multiply them by every user and every year. Custom software looks expensive until you do the same sum, but it also needs hosting, updates and support after launch. Compare both over several years, not on the first invoice.",
          "Include the cost of doing nothing. If a manual task takes a team an hour a day, that hour belongs in the comparison.",
        ],
      },
      {
        heading: "You can do both",
        paragraphs: [
          "It is rarely all or nothing. A common approach is to buy the ordinary parts and build one small system that connects them or handles the step nobody else supports. That keeps the first version small, and it shows you whether building more is worth it.",
        ],
      },
    ],
  },
  {
    slug: "before-you-talk-to-a-software-team",
    title: "What to prepare before you talk to a software team",
    summary:
      "You don’t need a technical document. A few clear answers will get you a better conversation and a more realistic estimate.",
    topic: "Planning",
    date: "2026-12-24",
    image: "/images/engineering-2000.jpg",
    alt: "An engineer writing code across several screens",
    sections: [
      {
        paragraphs: [
          "People sometimes put off contacting a software company because they feel they should have a full specification first. You don’t need one. Working out the details together is part of the job.",
          "What helps most is clarity about the problem. These are the things worth thinking through beforehand.",
        ],
      },
      {
        heading: "Describe the problem before the solution",
        paragraphs: [
          "“We need an app” tells a team very little. “Our riders call the office for every delivery address, and we lose orders at lunchtime” tells them a lot. The second version might lead to an app, or to something simpler and cheaper.",
        ],
      },
      {
        heading: "Know who will use it",
        paragraphs: [
          "List the groups of people involved and what each one needs to do. Mention practical details too: whether they use phones or computers, and whether their internet connection is reliable. Those facts shape a design early.",
        ],
      },
      {
        heading: "Separate must-haves from nice-to-haves",
        paragraphs: [
          "Imagine the first version could only do three things. Which three would still make it useful? Everything else can wait for a later release, once real people have used the first one.",
        ],
      },
      {
        heading: "Bring your limits",
        paragraphs: ["Constraints make an estimate realistic, so share them at the start:"],
        list: [
          "A budget range, even a rough one.",
          "Any date that can’t move, and the reason for it.",
          "Systems the new software has to work with.",
          "Who will make decisions, and who needs to approve them.",
        ],
      },
      {
        heading: "Questions to ask in return",
        paragraphs: [
          "Ask who will own the code, what happens after launch, how often you will see progress, and how changes are handled. Clear answers to those are a better sign than a long list of technologies.",
        ],
      },
    ],
  },
  {
    slug: "website-web-app-or-mobile-app",
    title: "Website, web app or mobile app: which do you need first?",
    summary: "They solve different problems and cost different amounts. Start with what your customers are trying to do.",
    topic: "Web and mobile",
    date: "2026-12-24",
    image: "/images/mobile.jpg",
    alt: "Hand holding a phone with a mobile app open",
    sections: [
      {
        paragraphs: [
          "The three are easy to mix up, because all of them open on a phone. The difference is what people do once they arrive.",
        ],
      },
      {
        heading: "A website helps people find and trust you",
        paragraphs: [
          "If customers mainly need to learn who you are, see your work and get in touch, a fast and well-written website is enough. It also shows up in search results, which an app on its own does not do well.",
        ],
      },
      {
        heading: "A web app lets people get something done",
        paragraphs: [
          "Once visitors need to log in, place orders, submit forms or manage records, you are building a web app. It runs in the browser, so there is nothing to install, and an update reaches everyone at once. For internal tools and customer portals this is usually the sensible starting point.",
        ],
      },
      {
        heading: "A mobile app suits frequent use",
        paragraphs: ["Installing an app is a commitment, so it needs a good reason. Strong reasons include:"],
        list: [
          "People will use it several times a week.",
          "It must keep working when the connection drops.",
          "It depends on the camera, location or notifications.",
        ],
        after: "Remember that a mobile app also means app store reviews, and updates for both iOS and Android.",
      },
      {
        heading: "A sensible order",
        paragraphs: [
          "For many businesses the path is a website first, then a web app when customers need to do more, then a mobile app once you know people come back often. Each step tells you whether the next one is worth the money.",
        ],
      },
    ],
  },
];
