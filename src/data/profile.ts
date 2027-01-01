import { SITE } from "@/lib/site";

/** Everything about Shreyank that appears on the site. */

export const HEADLINE = "I make things that makes a difference.";

/** The word that gets the highlighter in the headline and the share image. */
export const HEADLINE_HIGHLIGHT = "difference";

export const HERO =
  "I can automate any system your business runs on. I connect the tools, take the repeat work off your team, and build in checks that keep you in control.";

/** The areas he knows best. Shown in the opening text and the structured data. */
export const SPECIALTIES = ["Shopify", "React Native", "Salesforce"] as const;

export const SPECIALTY_LINE = `I specialize in ${SPECIALTIES.slice(0, -1).join(", ")} and ${SPECIALTIES.at(-1)}.`;

export const SUMMARY = [
  "I’m a Lead AI Full Stack Engineer in Toronto. I can automate any system, and I build it so people can see what’s happening and step in.",
  "My specialties are Shopify, React Native and Salesforce. I started in web development and spent years building Shopify Plus stores and apps, and that work led me behind the storefront to Salesforce, SAP and the manual steps between them. Today I build AI agents, n8n workflows and custom integrations, backed by full-stack experience with React, Next.js, Node.js, Remix and SQL.",
] as const;

export type Layer = { name: string; text: string };

/** The six layers of an automated business, top to bottom. Same order as the 3D scene. */
export const LAYERS: readonly Layer[] = [
  {
    name: "AI agents",
    text: "Agents that look things up in your own catalogue and documents before they answer.",
  },
  {
    name: "Workflow automation",
    text: "n8n workflows for the jobs people repeat all day: tagging customers, managing subscriptions, finding SKUs, running campaigns.",
  },
  {
    name: "Custom integrations",
    text: "When no connector does the job, I build one with APIs, webhooks and private apps.",
  },
  {
    name: "Salesforce and SAP",
    text: "Your CRM and ERP kept in sync with your store, so every team works from the same data.",
  },
  {
    name: "Commerce",
    text: "Shopify Plus stores and React Native apps, where your customers meet all of this.",
  },
  {
    name: "Control",
    text: "Logs, validation and clear errors, so you can see every run and step in when something looks wrong.",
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
      "Integrated Shopify with Salesforce and SAP so data stays in sync, working alongside system architects to keep every connection running.",
      "Build and maintain n8n workflows for customer tagging, product subscriptions, SKU and document lookups, marketing and chatbot replies, and run the self-hosted n8n servers behind them.",
      "Built the Parts Finder, private Shopify apps and custom discount functions with API integrations, Remix, React, Next.js, Node.js and SQL.",
      "Develop the React Native shopping app, connected to the same Shopify catalogue, cart and checkout as the website.",
      "Rebuilt the retail store on Shopify Plus and built the commercial store from scratch.",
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
      "Worked on the integrations between Umbra’s stores and its business systems, including SAP and Boomi.",
      "Built, maintained and optimized B2B and B2C Shopify Plus storefronts across Umbra’s international ecommerce portfolio.",
      "Developed custom themes and apps, and improved storefront performance and conversion.",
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
      "Developed custom modules such as shipping availability and a store pickup locator.",
      "Redesigned the Shopify theme with the design team, then maintained it for over a year and made it faster.",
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
  "AI agents",
  "Shopify Plus",
  "React Native",
  "Salesforce",
  "n8n",
  "SAP",
  "OpenAI",
  "MCP",
  "Boomi",
  "Webhooks",
  "REST",
  "GraphQL",
  "TypeScript",
  "Node.js",
  "Python",
  "React",
  "Next.js",
  "Remix",
  "SQL",
  "Postgres",
  "MongoDB",
  "Docker",
  "AWS",
  "Liquid",
  "Git and GitHub",
] as const;

export type Answer = { q: string; a: string; link?: { href: string; label: string } };

/**
 * Short, complete answers to what people and AI assistants ask. They're in the
 * third person so that each one still makes sense when it's quoted by itself.
 */
export const ANSWERS: readonly Answer[] = [
  {
    q: "Who is Shreyank Jadiya?",
    a: "Shreyank Jadiya is a Lead AI Full Stack Engineer in Toronto, Canada. He connects and automates business systems, and specializes in Shopify, React Native and Salesforce.",
  },
  {
    q: "What kind of work is he a good fit for?",
    a: "Getting systems such as Shopify, Salesforce and SAP to share data. Automating repeat jobs with n8n and AI agents. Building Shopify Plus stores, private Shopify apps and React Native shopping apps.",
  },
  {
    q: "Can he automate systems outside his specialties?",
    a: "Yes. If a system has an API, webhooks or a way to export data, he can usually connect it. He uses n8n where a ready-made connector does the job, and writes a custom integration where it doesn’t.",
  },
  {
    q: "Does he build mobile apps?",
    a: "Yes. He develops the Greenworks Tools Canada shopping app for iPhone, iPad and Android with React Native and Expo. It runs on the same Shopify store as the website.",
    link: { href: "/projects/greenworks-app", label: "How the app is built" },
  },
  {
    q: "Does he build AI agents?",
    a: "Yes. He has built a prototype shopping assistant that answers from a store’s own product data, using OpenAI, Shopify MCP and n8n. It’s in testing.",
  },
  {
    q: "Where has he worked?",
    a: "He has been a Full Stack Developer at Greenworks Tools since November 2023. Before that he was a Shopify developer at Umbra from August 2020, and a web developer at Village Juicery from July 2019.",
  },
  {
    q: "What did he study?",
    a: "He has a Master of Engineering in Electrical and Computer Engineering from the University of Windsor, and a Bachelor of Engineering in Electrical Engineering from Babaria Institute of Technology.",
  },
  {
    q: "How can I contact him?",
    a: `Call ${SITE.phone.label} or email ${SITE.email}. He’s also on LinkedIn.`,
    link: { href: SITE.social.linkedin, label: "Shreyank on LinkedIn" },
  },
];
