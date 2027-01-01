/** Everything about Shreyank that appears on the site. */

export const HEADLINE = "I teach systems to run themselves.";

export const HERO =
  "I connect Salesforce, SAP, Shopify and n8n with AI agents and custom integrations, and build in the checks that keep you in control.";

export const SUMMARY = [
  "I’m a Lead AI Engineer in Toronto. I automate the work between systems, and I build it so people can see what’s happening and step in.",
  "I started in web development and spent years building Shopify Plus storefronts, apps and B2B stores. That work led me behind the storefront, to Salesforce, SAP and the manual steps between them. It’s now my focus: AI agents, n8n workflows and custom integrations, backed by full-stack experience with React, Next.js, Node.js, Remix and SQL.",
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
    text: "Shopify Plus stores, mobile apps and checkout rules, where your customers meet all of this.",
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
      "Rebuilt the retail store on Shopify Plus, built the commercial store from scratch, and develop the React Native shopping app.",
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
  "OpenAI",
  "MCP",
  "n8n",
  "Salesforce",
  "SAP",
  "Boomi",
  "Webhooks",
  "REST",
  "GraphQL",
  "Shopify Plus",
  "TypeScript",
  "Node.js",
  "Python",
  "React",
  "Next.js",
  "Remix",
  "React Native",
  "SQL",
  "Postgres",
  "MongoDB",
  "Docker",
  "AWS",
  "Liquid",
  "Git and GitHub",
] as const;
