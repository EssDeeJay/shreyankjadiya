import type { PartId } from "@/data/parts";

export type WorkMedia = {
  image: string;
  alt: string;
  width: number;
  height: number;
  video?: string;
};

export type Work = {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  /** Page title and meta description, written for search results. */
  seoTitle: string;
  seoDescription: string;
  summary: string;
  intro: string[];
  built: string[];
  outcome?: { heading: string; text: string };
  stack: string[];
  parts: PartId[];
  link?: { href: string; label: string };
  media: WorkMedia[];
  updated: string;
};

export const WORK: readonly Work[] = [
  {
    slug: "greenworks-parts-finder",
    title: "Greenworks Parts Finder",
    company: "Greenworks Tools Canada",
    role: "Full Stack Developer",
    period: "Live now",
    seoTitle: "Greenworks Parts Finder on Shopify",
    seoDescription:
      "How Shreyank Jadiya built the Greenworks Parts Finder: a Shopify parts search with interactive exploded diagrams, SKU lookup and alternate parts.",
    summary:
      "Type in a model number, open the exploded diagram, order the exact piece that broke.",
    intro: [
      "When a tool breaks, the owner knows what they’re holding. They rarely know the part number of the small plastic piece that snapped off inside it. A normal store search is no help, because it expects you to know what the thing is called.",
      "The Parts Finder starts from what people do have: the model number on the label, a part number from an old invoice, or just the kind of tool and its voltage.",
    ],
    built: [
      "Search by model number, part number or SKU, with filters for product group and voltage",
      "A page for each model that splits the tool into assemblies, each with its own exploded diagram",
      "Numbered markers on the diagram that match the rows of the parts list, with zoom",
      "Price, availability and add to cart for each part, right in the list",
      "Alternate and replacement parts when the original isn’t available",
      "A guide to finding the model label on each type of tool",
    ],
    outcome: {
      heading: "Behind the page",
      text: "Parts, diagrams and alternates arrive through API integrations and are matched to products in Shopify, so a marker on a drawing can lead to something you can buy. The interface works the same way on a phone, which matters when you’re standing next to the mower.",
    },
    stack: [
      "Shopify Plus",
      "Liquid",
      "JavaScript",
      "REST APIs",
    ],
    parts: [3, 1, 6],
    link: {
      href: "https://greenworkstools.ca/pages/parts-finder",
      label: "Open the Parts Finder",
    },
    media: [
      {
        image: "/work/greenworks-parts-diagram.webp",
        alt: "Greenworks Parts Finder showing an exploded diagram of a blower handle, with numbered markers for each part",
        width: 930,
        height: 523,
      },
      {
        image: "/work/greenworks-parts-search.webp",
        alt: "Greenworks Parts Finder search page with a box for a model or part number",
        width: 1280,
        height: 738,
      },
    ],
    updated: "2026-12-30",
  },
  {
    slug: "greenworks-tools-canada",
    title: "Greenworks Tools Canada storefront",
    company: "Greenworks Tools Canada",
    role: "Full Stack Developer",
    period: "November 2023 to present",
    seoTitle: "Greenworks Canada: Shopify Plus Redesign",
    seoDescription:
      "Shreyank Jadiya redesigned and maintains the Greenworks Tools Canada Shopify Plus store: custom theme, discount functions, Salesforce and SAP integrations.",
    summary:
      "A full redesign of the Canadian retail store, with every module written in-house, and the work of running it since.",
    intro: [
      "The redesign was my first project at Greenworks, from November 2023 to February 2024. The store sells everything from batteries to ride-on mowers, across several voltage platforms that don’t mix, so navigation had to make the platform obvious before the product.",
      "We built every module ourselves instead of adding third-party apps to the theme. That keeps the pages light and means we can fix anything on them.",
    ],
    built: [
      "A custom Shopify Plus theme with a mega menu organised by battery platform and by tool",
      "Product pages, search, and content in more than one language",
      "A service centre locator that searches by voltage, postal code and distance",
      "Shopify Functions for product discounts and eligibility rules",
      "Checkout, pickup and shipping-rate customization",
      "Private Remix apps that collect custom data from the storefront",
    ],
    outcome: {
      heading: "Keeping it running",
      text: "Orders and customer data move between Shopify, Salesforce and SAP. I work with the system architects to keep those connections healthy, and I look after accessibility, performance and marketing integrations on the storefront.",
    },
    stack: [
      "Shopify Plus",
      "Liquid",
      "JavaScript",
      "Web Components",
      "Shopify Functions",
      "Remix",
      "Prisma",
      "SQL",
    ],
    parts: [1, 4, 5, 6],
    link: { href: "https://greenworkstools.ca/", label: "Visit greenworkstools.ca" },
    media: [
      {
        image: "/work/greenworks-retail.webp",
        video: "/work/greenworks-retail.mp4",
        alt: "Greenworks Tools Canada home page after the redesign",
        width: 1280,
        height: 606,
      },
    ],
    updated: "2026-12-30",
  },
  {
    slug: "greenworks-mobile-app",
    title: "Greenworks Canada mobile app",
    company: "Greenworks Tools Canada",
    role: "Full Stack Developer",
    period: "Live now",
    seoTitle: "Greenworks Canada App: React Native, Expo",
    seoDescription:
      "The Greenworks Canada shopping app, built by Shreyank Jadiya with React Native and Expo and connected to Shopify for products, cart and checkout.",
    summary:
      "A React Native shopping app for iPhone and Android that runs on the same Shopify store as the website.",
    intro: [
      "The app gives Greenworks customers in Canada the whole store on their phone: sign in, browse, add to cart and check out. It’s built with React Native and Expo, so one codebase covers both iPhone and Android.",
      "Shopify stays the single source for products, prices and orders. The app adds the things a website can’t do as well, such as notifications and links that open straight to a product.",
    ],
    built: [
      "Customer sign-in, product browsing, cart and checkout connected to Shopify",
      "Localization for Canadian customers",
      "Push notifications and deep links into the app",
      "Firebase analytics",
      "App updates and distribution on the App Store and Google Play",
    ],
    stack: [
      "React Native",
      "Expo",
      "Shopify",
      "Firebase",
    ],
    parts: [2, 4],
    link: {
      href: "https://greenworkstools.ca/apps/greenworks/mobile-app",
      label: "Get the app",
    },
    media: [],
    updated: "2026-12-30",
  },
  {
    slug: "greenworks-commercial",
    title: "Greenworks Commercial storefront",
    company: "Greenworks Tools Canada",
    role: "Full Stack Developer",
    period: "July to October 2024",
    seoTitle: "Greenworks Commercial: B2B Shopify Site",
    seoDescription:
      "Shreyank Jadiya built the Greenworks Commercial Canada website on Shopify Plus from scratch, for landscapers, campuses, government buyers and dealers.",
    summary:
      "A second Shopify Plus site, built from scratch for landscapers, campuses, government buyers and dealers.",
    intro: [
      "Commercial buyers don’t shop the way homeowners do. They compare running costs, ask for a demo and buy through a dealer. After the retail redesign, I built a separate site for them.",
      "It follows the same standards as the retail store, with its own look and its own paths for contractors, campuses and grounds teams, and government.",
    ],
    built: [
      "A custom Shopify Plus theme, developed from scratch with performance in mind",
      "Product lines for professional equipment, including the OPTIMUS range",
      "Separate sections for contractors, campuses and government buyers",
      "Dealer pages, demo requests and a route to the nearest dealer",
    ],
    stack: [
      "Shopify Plus",
      "Liquid",
      "JavaScript",
      "Web Components",
      "Remix",
      "Prisma",
      "SQL",
    ],
    parts: [1, 5],
    link: {
      href: "https://www.greenworkscommercial.ca/",
      label: "Visit greenworkscommercial.ca",
    },
    media: [
      {
        image: "/work/greenworks-commercial.webp",
        alt: "Greenworks Commercial Canada home page featuring the OPTIMUS mower range",
        width: 1280,
        height: 660,
      },
    ],
    updated: "2026-12-30",
  },
  {
    slug: "umbra",
    title: "Umbra storefront redesign",
    company: "Umbra",
    role: "Web Developer (Shopify)",
    period: "July to November 2023",
    seoTitle: "Umbra: Shopify Plus Storefront Redesign",
    seoDescription:
      "Shreyank Jadiya’s redesign of the Umbra Shopify Plus storefront in 2023, focused on page speed and conversion for the homeware brand.",
    summary:
      "A faster, clearer store for the Canadian homeware brand, after three years of working on its international storefronts.",
    intro: [
      "I joined Umbra in August 2020 and worked on Shopify Plus storefronts across its international markets. By 2023 the Canadian store needed more than small improvements.",
      "The redesign was my last project there. The goal was simple to state: load faster and make it easier to buy.",
    ],
    built: [
      "A redesigned Shopify Plus theme for the Canadian store",
      "Customer photos, reviews and press on the home page",
      "Performance and conversion improvements across the store",
    ],
    outcome: {
      heading: "The wider role",
      text: "Over three years I also built B2B and B2C features, custom apps and integrations at Umbra, using Boomi and SAP to connect Shopify with the rest of the business.",
    },
    stack: [
      "Shopify Plus",
      "Liquid",
      "JavaScript",
      "Web Components",
      "Remix",
      "MySQL",
      "Boomi",
      "SAP",
    ],
    parts: [1, 5, 6],
    link: { href: "https://ca.umbra.com/", label: "Visit ca.umbra.com" },
    media: [
      {
        image: "/work/umbra-storefront.webp",
        video: "/work/umbra-storefront.mp4",
        alt: "Umbra home page from the 2023 redesign, showing collection tiles and press logos",
        width: 1280,
        height: 576,
      },
    ],
    updated: "2026-12-30",
  },
  {
    slug: "village-juicery",
    title: "Village Juicery theme redesign",
    company: "Village Juicery",
    role: "Web Developer",
    period: "July 2019 to August 2020",
    seoTitle: "Village Juicery: Shopify Theme Redesign",
    seoDescription:
      "Shreyank Jadiya redesigned the Village Juicery Shopify theme in Toronto, adding shipping availability and a store pickup locator to collection pages.",
    summary:
      "Where my Shopify work began: a new theme for a Toronto juice company, with delivery and pickup built into the shopping pages.",
    intro: [
      "Fresh juice only sells if you can get it to someone in time. The most useful question on the site isn’t “what flavours do you have?” but “do you deliver here?”",
      "I worked with the designers on the mockups in Adobe XD and Photoshop, then built the theme to match and looked after it for the next year.",
    ],
    built: [
      "A full theme redesign, from mockup to live store",
      "A shipping availability check on collection pages",
      "A store pickup locator on collection pages",
      "A later refactor that cut image sizes and sped up the pages",
    ],
    stack: ["Shopify", "Liquid", "JavaScript", "CSS", "Adobe XD", "Photoshop"],
    parts: [1, 3],
    media: [],
    updated: "2026-12-30",
  },
] as const;

export function getWork(slug: string) {
  return WORK.find((item) => item.slug === slug);
}
