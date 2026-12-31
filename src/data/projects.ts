export type Project = {
  slug: string;
  title: string;
  url: string;
  period: string;
  text: string;
  tech: string[];
  /** Screen recording and its still frame, in /public/projects. */
  width: number;
  height: number;
  alt: string;
  /** Glow behind the recording, taken from the site's own colours. */
  glow: string;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "greenworks-canada",
    title: "Greenworks Canada",
    url: "https://greenworkstools.ca/",
    period: "Nov 2023 to Feb 2024",
    text: "Completely redesigned, revamped and boosted with the latest functionality on the web today. The best part: no third-party apps or plugins were used to develop any of its modules.",
    tech: ["Shopify", "Liquid", "Remix", "Prisma", "JavaScript", "SQL", "Web Components"],
    width: 1280,
    height: 606,
    alt: "Greenworks Canada storefront with its battery platform menu",
    glow: "#0b7a45",
  },
  {
    slug: "greenworks-commercial",
    title: "Greenworks Commercial",
    url: "https://www.greenworkscommercial.ca/",
    period: "Jul 2024 to Oct 2024",
    text: "After the retail site launched, my next big project at Greenworks was to develop the commercial site from scratch, to the same standards as the retail website and with performance in mind.",
    tech: ["Shopify", "Liquid", "Remix", "Prisma", "JavaScript", "SQL", "Web Components"],
    width: 1280,
    height: 636,
    alt: "Greenworks Commercial home page for professional landscapers",
    glow: "#6d9a12",
  },
  {
    slug: "umbra",
    title: "Umbra",
    url: "https://ca.umbra.com/",
    period: "Jul 2023 to Nov 2023",
    text: "My primary goal at Umbra was to revamp the site to boost its performance and conversion rate, and to improve sales across the site. This design was built to achieve that.",
    tech: ["Shopify", "Liquid", "Remix", "Prisma", "JavaScript", "SQL", "Web Components"],
    width: 1280,
    height: 576,
    alt: "Umbra storefront showing its collections and press features",
    glow: "#8d8478",
  },
  {
    slug: "umbra-b2b",
    title: "Umbra B2B",
    url: "https://b2b-ca.umbra.com/",
    period: "Mar 2024 to Jun 2024",
    text: "Custom B2B functionality built on top of the Dawn theme with the latest Shopify B2B updates. Developed exclusively for Umbra.",
    tech: ["Shopify", "Liquid", "JavaScript", "Web Components"],
    width: 1280,
    height: 628,
    alt: "Umbra B2B storefront introducing a product collection",
    glow: "#5f7f9c",
  },
  {
    slug: "gemme-moi",
    title: "Gemme Moi",
    url: "https://gemmemoi.ca/",
    period: "Nov 2023 to Dec 2023",
    text: "A side project with a new startup brand that was excellent to work on. The website builds on an existing Shopify theme, enhanced with extra features that support customers and boost sales.",
    tech: ["Shopify", "Liquid", "JavaScript", "Web Components"],
    width: 1280,
    height: 624,
    alt: "Gemme Moi storefront for children’s affirmation cards",
    glow: "#5a78d1",
  },
];

export type HobbyProject = {
  title: string;
  period: string;
  text: string;
  /** Missing when the repository isn't public. */
  url?: string;
};

export const HOBBY_PROJECTS: readonly HobbyProject[] = [
  {
    title: "Shopify Features App, RedRuby",
    period: "Aug 2024 to present",
    text: "A Shopify application that uses MongoDB as its database and Prisma for the schema. Remix is the full-stack framework it’s built on.",
    url: "https://github.com/EssDeeJay/shopify-features-app",
  },
  {
    title: "Radiant Shopify Theme",
    period: "May 2024 to present",
    text: "A performance-first custom Shopify theme for blazing-fast storefronts. Code splitting and well-organized JavaScript and CSS keep the site from blocking rendering.",
  },
  {
    title: "Shopify Checkout App",
    period: "Jan 2024 to present",
    text: "A Shopify application for checkout extensibility, with extra features such as custom banners and checkout blocking rules like a PO box blocker.",
    url: "https://github.com/EssDeeJay/shopify-checkout-test-app",
  },
  {
    title: "Next.js Shopify Headless Storefront",
    period: "Sep 2023 to Dec 2023",
    text: "A headless storefront using Next.js, Tailwind CSS and Shopify’s GraphQL APIs, with product pages, advanced search and a dynamic cart. Speed scores are above 80 on desktop and mobile.",
    url: "https://github.com/EssDeeJay/shopify-next-headless",
  },
  {
    title: "Chatme App",
    period: "Feb 2018 to Apr 2018",
    text: "A chat application similar to Twitter, made while I was learning web development. It runs on Node.js with Firebase, and the front end uses React, React Router and Redux.",
    url: "https://github.com/EssDeeJay/chatmeapp",
  },
  {
    title: "Country Guessing React App",
    period: "Oct 2017",
    text: "A React app where you guess the country from its flag. It gives you a few options and shows the correct answer when you choose.",
    url: "https://github.com/EssDeeJay/country_guessing_reactapp",
  },
];
