/** Everything about Shreyank that appears on the site. */

export const HERO =
  "Toronto-based full-stack developer specializing in Shopify Plus storefronts, custom apps, ecommerce integrations, and web performance.";

export const SUMMARY = [
  "I am a mission-driven full-stack developer focused on thoughtful UI, maintainable code, and high-performing ecommerce experiences.",
  "Since beginning my web development career in Toronto, I have built and managed Shopify and Shopify Plus storefronts using Liquid, Node.js, React, Next.js, Remix, and SQL. My work includes storefront redesigns, custom Shopify apps, B2B experiences, and integrations with systems such as Salesforce and SAP.",
] as const;

export type Layer = { name: string; text: string };

/** The six layers of a store, top to bottom. Same order as the 3D scene. */
export const LAYERS: readonly Layer[] = [
  {
    name: "Storefronts",
    text: "Shopify and Shopify Plus storefronts in Liquid, redesigned from mockup to launch and tuned for speed and conversion.",
  },
  {
    name: "Mobile apps",
    text: "React Native shopping apps connected to the same Shopify catalogue, cart and checkout as the website.",
  },
  {
    name: "Search and product data",
    text: "Product pages, advanced search and filters that help people find one item in a large catalogue.",
  },
  {
    name: "Checkout",
    text: "Checkout extensions with custom banners and blocking rules, such as stopping deliveries to PO boxes.",
  },
  {
    name: "Custom apps",
    text: "Private Shopify apps that capture custom data on the front end, built with Remix, React, Next.js, Node.js and SQL.",
  },
  {
    name: "Business systems",
    text: "Shopify integrated with Salesforce and SAP, so data stays in sync across all of them.",
  },
];

export type Role = {
  company: string;
  url: string;
  title: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  text: string[];
};

export const ROLES: readonly Role[] = [
  {
    company: "Greenworks Tools",
    url: "https://greenworkstools.ca/",
    title: "Full Stack Developer",
    location: "Holland Landing, Ontario",
    start: "Nov 2023",
    end: "present",
    current: true,
    text: [
      "Completely revamped the Shopify Plus website with a modern design, new features and better performance, then built the commercial website on Shopify Plus.",
      "Integrated Shopify with business systems such as Salesforce and SAP so data stays in sync, working alongside system architects to keep every connection running.",
      "Developed private Shopify apps that capture custom data on the front end, using Remix, React, Next.js, SQL and Node.js.",
    ],
  },
  {
    company: "Umbra",
    url: "https://ca.umbra.com/",
    title: "Web Developer (Shopify)",
    location: "Toronto, Ontario",
    start: "Aug 2020",
    end: "Nov 2023",
    text: [
      "Built, maintained and optimized Shopify Plus storefronts across Umbra’s international ecommerce portfolio.",
      "Developed custom themes and features, improved storefront performance and conversion, and supported reliable development and testing workflows.",
    ],
  },
  {
    company: "Village Juicery",
    url: "https://www.villagejuicery.com/",
    title: "Web Developer",
    location: "Toronto, Ontario",
    start: "Jul 2019",
    end: "Aug 2020",
    text: [
      "Completely redesigned the old Shopify theme, working with designers in Adobe XD and Photoshop so the mockup matched the brand, then built the site to match.",
      "Developed custom modules such as shipping availability and a store pickup locator on the collection pages.",
      "Maintained the theme for over a year and refactored it to cut image sizes and speed up the site.",
    ],
  },
];

export type Education = {
  school: string;
  url: string;
  credential: string;
  period: string;
  degree: boolean;
};

export const EDUCATION: readonly Education[] = [
  {
    school: "University of Windsor",
    url: "https://uwindsor.ca",
    credential: "Master of Engineering, Electrical and Computer Engineering",
    period: "2018 to 2020",
    degree: true,
  },
  {
    school: "Babaria Institute of Technology",
    url: "https://bitstechnology.org/",
    credential: "Bachelor of Engineering, Electrical Engineering",
    period: "2012 to 2016",
    degree: true,
  },
  {
    school: "Udemy",
    url: "https://www.udemy.com/",
    credential: "Advanced Web Developer Bootcamp",
    period: "2019 to 2020",
    degree: false,
  },
  {
    school: "Udemy",
    url: "https://www.udemy.com/",
    credential: "Web Developer Bootcamp",
    period: "2018 to 2019",
    degree: false,
  },
];

export const SKILLS = [
  "Shopify",
  "Shopify Plus",
  "Liquid",
  "REST",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "Python",
  "Remix",
  "Postgres",
  "Docker",
  "SQL",
  "JavaScript",
  "HTML",
  "CSS",
  "Jira",
  "Git and GitHub",
  "AWS",
] as const;
