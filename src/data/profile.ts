import { SITE } from "@/lib/site";

export const INTRO =
  "I’m a full-stack developer in Toronto. At Greenworks Tools Canada I look after two Shopify Plus stores, a React Native app and the tools around them. Before that I spent three years on Umbra’s storefronts.";

export const BIO: readonly string[] = [
  "I trained as an electrical engineer in Vadodara, India, and came to Canada in 2017 for a master’s at the University of Windsor. I learned to code there because a part-time employer asked if I could update the photos on her website. I said yes and worked out the rest afterwards.",
  "That turned into ten-hour days at the library, then freelance work, then a job at a Toronto juice company running on Shopify. I’ve worked on Shopify stores ever since: three years at Umbra, and since November 2023 at Greenworks Tools Canada.",
  "Most of my work sits where a store meets the rest of a business. A product page on its own is simple. One that knows about a battery platform, a service centre, a discount rule and a warehouse is the interesting part.",
];

export const PRINCIPLES: readonly { title: string; text: string }[] = [
  {
    title: "Build tools the team can run",
    text: "If a marketing change needs a developer, the first version isn’t finished. I put settings where the people doing the work can reach them.",
  },
  {
    title: "Fewer apps, less weight",
    text: "Every third-party script on a store costs speed and control. When a module is central to the business, I’d rather write it.",
  },
  {
    title: "Ship small, then test hard",
    text: "I like simple first releases with real testing behind them: regression, stress and type checks, so a fix in one place doesn’t break another.",
  },
];

export type Role = {
  company: string;
  url: string;
  title: string;
  start: string;
  end: string | null;
  period: string;
  location: string;
  summary: string;
};

export const ROLES: readonly Role[] = [
  {
    company: "Greenworks Tools Canada",
    url: "https://greenworkstools.ca",
    title: "Full Stack Developer",
    start: "2023-11",
    end: null,
    period: "Nov 2023 to present",
    location: "Holland Landing, Ontario",
    summary:
      "Retail and commercial Shopify Plus storefronts, the Parts Finder, the React Native app, private apps, discount functions, and integrations with Salesforce and SAP.",
  },
  {
    company: "Umbra",
    url: "https://ca.umbra.com",
    title: "Web Developer (Shopify)",
    start: "2020-08",
    end: "2023-11",
    period: "Aug 2020 to Nov 2023",
    location: "Toronto, Ontario",
    summary:
      "B2B and B2C Shopify Plus storefronts for an international homeware brand: custom themes, apps, performance work and integrations through Boomi and SAP.",
  },
  {
    company: "Village Juicery",
    url: "https://www.villagejuicery.com",
    title: "Web Developer",
    start: "2019-07",
    end: "2020-08",
    period: "Jul 2019 to Aug 2020",
    location: "Toronto, Ontario",
    summary:
      "Redesigned and maintained the Shopify theme, with custom modules for shipping availability and store pickup.",
  },
];

export type Education = {
  school: string;
  url?: string;
  credential: string;
  period: string;
  kind: "degree" | "certificate";
};

export const EDUCATION: readonly Education[] = [
  {
    school: "University of Windsor",
    url: "https://www.uwindsor.ca",
    credential: "Master of Engineering, Electrical and Computer Engineering",
    period: "2017 to 2019",
    kind: "degree",
  },
  {
    school: "Babaria Institute of Technology, Vadodara",
    credential: "Bachelor of Engineering, Electrical Engineering",
    period: "2012 to 2016",
    kind: "degree",
  },
  {
    school: "Udemy",
    url: "https://www.udemy.com",
    credential: "Advanced Web Developer Bootcamp",
    period: "2019 to 2020",
    kind: "certificate",
  },
  {
    school: "Udemy",
    url: "https://www.udemy.com",
    credential: "Web Developer Bootcamp",
    period: "2018 to 2019",
    kind: "certificate",
  },
];

export const SKILLS: readonly { group: string; items: string[] }[] = [
  {
    group: "Shopify",
    items: [
      "Shopify Plus",
      "Liquid",
      "Shopify Functions",
      "Checkout UI extensions",
      "Theme app extensions",
      "Hydrogen",
      "Polaris",
      "Storefront and Admin GraphQL APIs",
      "Metafields and metaobjects",
    ],
  },
  {
    group: "Front end",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Remix and React Router",
      "Tailwind CSS",
      "Web Components",
      "Accessibility",
    ],
  },
  { group: "Mobile", items: ["React Native", "Expo", "Firebase"] },
  {
    group: "Back end and data",
    items: [
      "Node.js",
      "REST and GraphQL",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Python",
    ],
  },
  {
    group: "Integration and automation",
    items: ["Salesforce", "SAP", "Boomi", "n8n", "Webhooks"],
  },
  {
    group: "Delivery",
    items: ["Git", "Docker", "AWS", "Vercel", "Jira", "Google Tag Manager"],
  },
];

export const LANGUAGES = ["English", "Gujarati", "Hindi"] as const;

export type Build = {
  title: string;
  year: string;
  status: string;
  text: string;
  stack: string[];
  href?: string;
};

/** Personal builds. Statuses are literal: nothing here is presented as a launched product. */
export const BUILDS: readonly Build[] = [
  {
    title: "Signal & Substance",
    year: "Current",
    status: "In development",
    text: "A stock market dashboard with live prices, candlestick charts, news, and plain-language explanations written with AI for short and long horizons.",
    stack: ["Market data APIs", "AI"],
  },
  {
    title: "Household finance tracker",
    year: "Current",
    status: "Testing on Android",
    text: "Budgets, savings goals, recurring bills and statement imports that a household can share, with biometric sign-in.",
    stack: ["React Native", "Expo", "Firestore", "NativeWind"],
  },
  {
    title: "Shopify features app",
    year: "2024",
    status: "Open source",
    text: "A Shopify app that runs on MongoDB instead of SQLite, the same setup I explain in my tutorial.",
    stack: ["Remix", "Prisma", "MongoDB"],
    href: "https://github.com/EssDeeJay/shopify-features-app",
  },
  {
    title: "Checkout extension app",
    year: "2024",
    status: "Open source",
    text: "Checkout banners and blocking rules, such as stopping deliveries to PO boxes, built with checkout extensibility.",
    stack: ["Shopify Functions", "Checkout UI extensions"],
    href: "https://github.com/EssDeeJay/shopify-checkout-test-app",
  },
  {
    title: "Headless Shopify storefront",
    year: "2023",
    status: "Open source",
    text: "A Next.js storefront on Shopify’s GraphQL API with product pages, search and a live cart.",
    stack: ["Next.js", "Tailwind CSS", "GraphQL"],
    href: "https://github.com/EssDeeJay/shopify-next-headless",
  },
  {
    title: "Chatme",
    year: "2018",
    status: "Coursework",
    text: "A small social app with profiles, posts, likes and comments, from when I was learning React.",
    stack: ["React", "Redux", "Node.js", "Firebase"],
    href: "https://github.com/EssDeeJay/chatmeapp",
  },
  {
    title: "Country flags quiz",
    year: "2017",
    status: "Coursework",
    text: "Guess the country from its flag. One of my first React apps.",
    stack: ["React"],
    href: "https://github.com/EssDeeJay/country_guessing_reactapp",
  },
];

/** Shown on the home page and published as FAQPage structured data. */
export const FAQ: readonly { q: string; a: string }[] = [
  {
    q: "Who is Shreyank Jadiya?",
    a: "Shreyank Jadiya is a full-stack developer in Toronto, Canada, who specializes in Shopify Plus. He builds storefronts, custom Shopify apps, React Native apps and the integrations behind them, and has worked on Shopify stores since 2019.",
  },
  {
    q: "Where does Shreyank Jadiya work?",
    a: "He has been a Full Stack Developer at Greenworks Tools Canada since November 2023. Before that he was a Shopify web developer at Umbra from August 2020 to November 2023, and a web developer at Village Juicery from July 2019 to August 2020.",
  },
  {
    q: "What has he built?",
    a: "His work includes the Greenworks Parts Finder, the Greenworks Tools Canada and Greenworks Commercial storefronts, the Greenworks Canada mobile app, and Umbra’s 2023 storefront redesign.",
  },
  {
    q: "Which technologies does he use?",
    a: "Mainly Shopify Liquid, Shopify Functions, React, Next.js, Remix, React Router, React Native, Expo, TypeScript, Node.js, GraphQL, Prisma, MongoDB and SQL. He also connects Shopify to Salesforce, SAP and Boomi.",
  },
  {
    q: "What is his background?",
    a: "He has a Master of Engineering in Electrical and Computer Engineering from the University of Windsor and a Bachelor of Engineering in Electrical Engineering from Babaria Institute of Technology in Vadodara, India. He moved from electrical engineering to web development after coming to Canada in 2017.",
  },
  {
    q: "How can I contact him?",
    a: `Email ${SITE.email} or send a message on LinkedIn. His code is on GitHub under the name EssDeeJay.`,
  },
];
