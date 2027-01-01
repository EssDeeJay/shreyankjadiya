export type FlowNode = {
  id: string;
  icon:
    | "store" | "plug" | "people" | "boxes" | "workflow" | "tag"
    | "search" | "repeat" | "megaphone" | "shopper" | "agent" | "reply"
    | "phone" | "tablet" | "code" | "chart";
  title: string;
  note?: string;
  color: string;
  /** Dark icon, for light tiles. */
  dark?: boolean;
  /** `pill` is a row with the name inside, `round` is a tool an agent can use. */
  kind?: "pill" | "round";
  /** Centre of the tile, or the left edge and middle of a pill. */
  wide: [x: number, y: number];
  tall: [x: number, y: number];
};

export type Flow = {
  alt: string;
  size: { wide: [number, number]; tall: [number, number] };
  nodes: FlowNode[];
  /** `both`: data goes both ways. `tool`: the agent asks and gets an answer. */
  links: Array<[from: string, to: string, kind?: "both" | "tool"]>;
};

/** A longer page at /projects/[slug]. Only for projects with enough to say. */
export type ProjectPage = {
  /** Page title and description in search results. */
  seoTitle: string;
  seoDescription: string;
  heading: string;
  /** Answers "what is it?" straight away. */
  lead: string;
  facts: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; text?: string[]; points?: string[] }>;
  releases?: Array<{ version: string; date: string; text: string }>;
  app?: {
    type: "MobileApplication" | "WebApplication";
    name: string;
    operatingSystem: string;
    version?: string;
  };
  published: string;
  updated: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Where it stands or where it was built. */
  status: string;
  text: string;
  points: string[];
  tech: string[];
  links?: Array<{ url: string; label: string }>;
  /** Set when the project has its own page. */
  page?: ProjectPage;
  image?: { src: string; width: number; height: number; alt: string };
  flow?: Flow;
  /** Glow behind the picture. */
  glow: string;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "shopify-salesforce-sap",
    title: "Shopify, Salesforce and SAP integration",
    status: "Greenworks Tools, in use",
    text: "Connects the Greenworks stores to the systems the business runs on, so data stays in sync across all of them. I work alongside the system architects to keep every connection running.",
    points: [
      "Joins the storefront, the CRM and the ERP",
      "Custom apps and APIs where no ready-made connector does the job",
    ],
    tech: ["Shopify Plus", "Salesforce", "SAP", "Node.js", "Remix", "SQL"],
    glow: "#1f4fd0",
    flow: {
      alt: "Shopify connects to a custom integration, which exchanges data both ways with Salesforce and SAP.",
      size: { wide: [720, 470], tall: [360, 560] },
      nodes: [
        { id: "shopify", icon: "store", title: "Shopify", note: "Stores and apps", color: "#1f9d61", wide: [112, 205], tall: [180, 64] },
        { id: "custom", icon: "plug", title: "Custom integration", note: "APIs and webhooks", color: "#f4f5f8", dark: true, wide: [350, 205], tall: [180, 250] },
        { id: "salesforce", icon: "people", title: "Salesforce", note: "CRM", color: "#2a72ff", wide: [606, 92], tall: [88, 442] },
        { id: "sap", icon: "boxes", title: "SAP", note: "ERP", color: "#ff5a1f", wide: [606, 322], tall: [272, 442] },
      ],
      links: [["shopify", "custom", "both"], ["custom", "salesforce", "both"], ["custom", "sap", "both"]],
    },
  },
  {
    slug: "greenworks-app",
    title: "Greenworks shopping app",
    status: "Greenworks Tools, live on iPhone, iPad and Android",
    text: "A React Native app that puts the Greenworks Canada store on your phone. One codebase covers both platforms, and it runs on the same Shopify store as the website.",
    points: [
      "Browse, compare, check out and track orders",
      "Sale, order and back-in-stock notifications",
      "Live chat, product FAQs and the Parts Finder",
    ],
    tech: ["React Native", "Expo", "Shopify", "Firebase", "Push notifications"],
    links: [
      { url: "https://apps.apple.com/ca/app/greenworks-tools-canada/id6752257294", label: "App Store" },
      { url: "https://play.google.com/store/apps/details?id=com.anonymous.greenworks", label: "Google Play" },
    ],
    page: {
      seoTitle: "Greenworks Shopping App in React Native",
      seoDescription:
        "How the Greenworks Tools Canada shopping app is built: React Native and Expo, connected to Shopify, with notifications, live chat and a parts finder.",
      heading: "Building the Greenworks shopping app in React Native",
      lead: "Greenworks Tools Canada is a shopping app for iPhone, iPad and Android. I develop it at Greenworks with React Native and Expo, and it runs on the same Shopify store as the website.",
      facts: [
        { label: "Platforms", value: "iPhone, iPad and Android" },
        { label: "Built with", value: "React Native, Expo, Shopify, Firebase" },
        { label: "My role", value: "Full Stack Developer at Greenworks" },
        { label: "Releases", value: "On the App Store since late 2025. Version 1.5 came out in December 2026" },
      ],
      sections: [
        {
          heading: "One codebase, two stores",
          text: [
            "The app is written once in React Native and Expo, then released to the App Store and Google Play. A feature or a fix reaches iPhone and Android customers from the same code, so the two don’t drift apart.",
            "Releasing it is part of the work too: app updates and distribution through both stores.",
          ],
        },
        {
          heading: "Shopify stays in charge",
          text: [
            "Products, prices, carts and orders all come from Shopify, the same store that runs the website. The team updates a product once, and it’s right in both places.",
            "The app handles sign-in, browsing, search, cart and checkout on top of that, with localization built in.",
          ],
        },
        {
          heading: "What an app does better",
          text: ["A website waits for you to come back. An app can reach you when something you care about changes."],
          points: [
            "Order updates, sale alerts and back-in-stock notifications",
            "Links that open straight to a product, and are easy to share",
            "Live chat with support, in the app",
            "One-tap order cancellation while an order can still be changed",
            "Product comparison and product FAQs",
            "The Parts Finder, for replacement parts for tools you already own",
          ],
        },
        {
          heading: "Keeping it fast",
          text: [
            "Most releases have included performance work alongside the new features, and the latest one improved search. Firebase analytics shows how people use the app.",
          ],
        },
      ],
      releases: [
        { version: "1.5", date: "2026-12-16", text: "Parts Finder, product comparison, product FAQs, link sharing, improved search" },
        { version: "1.4", date: "2026-08-18", text: "Order and sale notifications, one-tap cancellation, new home screen, better chat" },
        { version: "1.1", date: "2026-03-14", text: "Back-in-stock notifications and live chat with support" },
      ],
      app: {
        type: "MobileApplication",
        name: "Greenworks Tools Canada",
        operatingSystem: "iOS, iPadOS, Android",
        version: "1.5",
      },
      published: "2027-01-01",
      updated: "2027-01-01",
    },
    glow: "#2c8a3c",
    flow: {
      alt: "One React Native codebase runs on iPhone, iPad and Android, and connects to Shopify for products and checkout and to Firebase for analytics.",
      size: { wide: [720, 470], tall: [360, 560] },
      nodes: [
        { id: "ios", icon: "tablet", title: "iPhone, iPad", note: "App Store", color: "#f4f5f8", dark: true, wide: [112, 92], tall: [88, 64] },
        { id: "android", icon: "phone", title: "Android", note: "Google Play", color: "#ffc02e", dark: true, wide: [112, 322], tall: [272, 64] },
        { id: "app", icon: "code", title: "React Native", note: "One codebase", color: "#2a72ff", wide: [360, 205], tall: [180, 252] },
        { id: "shopify", icon: "store", title: "Shopify", note: "Products, cart", color: "#1f9d61", wide: [608, 92], tall: [88, 442] },
        { id: "firebase", icon: "chart", title: "Firebase", note: "Analytics", color: "#ff5a1f", wide: [608, 322], tall: [272, 442] },
      ],
      links: [["ios", "app", "both"], ["android", "app", "both"], ["app", "shopify", "both"], ["app", "firebase"]],
    },
  },
  {
    slug: "n8n-workflows",
    title: "n8n workflows for store operations",
    status: "In use, self-hosted",
    text: "Workflows that take over the repeat jobs behind a Shopify store. I build and maintain them, and I run the self-hosted n8n servers they live on.",
    points: [
      "Creates and tags customers, and handles product subscriptions",
      "Looks up SKUs and documents, and runs marketing steps",
      "Writes the replies a chatbot sends back",
    ],
    tech: ["n8n", "Shopify Admin API", "Webhooks", "GraphQL", "Docker"],
    glow: "#b83a5e",
    flow: {
      alt: "A Shopify event starts an n8n workflow, which tags customers, updates subscriptions, looks up SKUs and documents, or runs marketing steps.",
      size: { wide: [720, 470], tall: [360, 690] },
      nodes: [
        { id: "event", icon: "store", title: "Shopify event", note: "Starts the run", color: "#1f9d61", wide: [96, 205], tall: [180, 64] },
        { id: "n8n", icon: "workflow", title: "n8n workflow", note: "Self-hosted", color: "#e8447a", wide: [304, 205], tall: [180, 246] },
        { id: "tag", icon: "tag", title: "Tag customer", color: "#ffc02e", dark: true, kind: "pill", wide: [462, 88], tall: [84, 426] },
        { id: "subscription", icon: "repeat", title: "Subscriptions", color: "#2a72ff", kind: "pill", wide: [462, 180], tall: [84, 500] },
        { id: "lookup", icon: "search", title: "SKU lookup", color: "#f4f5f8", dark: true, kind: "pill", wide: [462, 272], tall: [84, 574] },
        { id: "marketing", icon: "megaphone", title: "Marketing", color: "#ff5a1f", kind: "pill", wide: [462, 364], tall: [84, 648] },
      ],
      links: [["event", "n8n"], ["n8n", "tag"], ["n8n", "subscription"], ["n8n", "lookup"], ["n8n", "marketing"]],
    },
  },
  {
    slug: "ai-shopping-assistant",
    title: "AI shopping assistant",
    status: "Prototype, in testing",
    text: "A storefront chat agent that answers shoppers from the store’s own product data. It looks things up through Shopify MCP, and n8n runs the steps behind each reply.",
    points: [
      "Drops into any theme as an app extension",
      "Calls go through an app proxy, so keys stay on the server",
    ],
    tech: ["OpenAI", "Shopify MCP", "n8n", "Remix", "Theme app extensions"],
    glow: "#5a3fd6",
    flow: {
      alt: "A shopper’s question goes to an AI agent. The agent uses product data through Shopify MCP and n8n workflows, then replies.",
      size: { wide: [720, 470], tall: [360, 560] },
      nodes: [
        { id: "shopper", icon: "shopper", title: "Shopper asks", note: "Store chat", color: "#f4f5f8", dark: true, wide: [112, 82], tall: [88, 64] },
        { id: "agent", icon: "agent", title: "AI agent", note: "OpenAI", color: "#6a4dff", wide: [360, 82], tall: [180, 252] },
        { id: "reply", icon: "reply", title: "Reply", note: "Back in the chat", color: "#1f9d61", wide: [608, 82], tall: [272, 64] },
        { id: "products", icon: "search", title: "Product data", note: "Shopify MCP", color: "#2a72ff", kind: "round", wide: [232, 330], tall: [88, 442] },
        { id: "workflows", icon: "workflow", title: "Workflows", note: "n8n", color: "#e8447a", kind: "round", wide: [488, 330], tall: [272, 442] },
      ],
      links: [["shopper", "agent"], ["agent", "reply"], ["agent", "products", "tool"], ["agent", "workflows", "tool"]],
    },
  },
  {
    slug: "parts-finder",
    title: "Greenworks Parts Finder",
    status: "Greenworks Tools, live",
    text: "Helps people find the exact part they need in a large catalogue. Parts, diagrams and alternates arrive through API integrations and are matched to products in Shopify.",
    points: [
      "Search by model, part number or type of tool",
      "Numbered diagrams that match the parts list",
      "Alternates and replacements for older parts",
    ],
    tech: ["Shopify", "API integrations", "JavaScript", "Liquid"],
    links: [{ url: "https://greenworkstools.ca/pages/parts-finder", label: "Open the Parts Finder" }],
    page: {
      seoTitle: "Greenworks Parts Finder on Shopify",
      seoDescription:
        "How Shreyank Jadiya built the Greenworks Parts Finder: a Shopify parts search with numbered diagrams, SKU lookup and replacement parts.",
      heading: "Greenworks Parts Finder",
      lead: "The Parts Finder helps owners find and order the exact part that broke, starting from a model number. I built it at Greenworks on Shopify, with API integrations that bring in parts, diagrams and alternates.",
      facts: [
        { label: "Where", value: "greenworkstools.ca, and the Greenworks app" },
        { label: "Built with", value: "Shopify, Liquid, JavaScript, API integrations" },
        { label: "My role", value: "Full Stack Developer at Greenworks" },
      ],
      sections: [
        {
          heading: "The problem",
          text: [
            "When a tool breaks, the owner knows what they’re holding. They rarely know the part number of the small plastic piece that snapped off inside it. A normal store search is no help, because it expects you to know what the thing is called.",
            "The Parts Finder starts from what people do have: the model number on the label, a part number from an old invoice, or just the kind of tool and its voltage.",
          ],
        },
        {
          heading: "What it does",
          points: [
            "Searches by model number, part number or SKU, with filters for product group and voltage",
            "Splits each tool into assemblies, each with its own exploded diagram",
            "Matches the numbered markers on a diagram to the rows of the parts list",
            "Shows price, availability and add to cart for each part, right in the list",
            "Offers alternates and replacements when the original isn’t available",
          ],
        },
        {
          heading: "How it works",
          text: [
            "Parts, diagrams and alternates arrive through API integrations and are matched to products in Shopify. That way a marker on a drawing leads to something you can buy.",
            "It works the same way on a phone, which matters when you’re standing next to the mower. In December 2026 it also came to the Greenworks app.",
          ],
        },
      ],
      app: { type: "WebApplication", name: "Greenworks Parts Finder", operatingSystem: "Any web browser" },
      published: "2027-01-01",
      updated: "2027-01-01",
    },
    image: {
      src: "/projects/parts-finder.webp",
      width: 930,
      height: 523,
      alt: "Numbered exploded diagram beside its parts list in the Greenworks Parts Finder",
    },
    glow: "#0b7a45",
  },
];

export type Experiment = {
  title: string;
  text: string;
  tech: string;
  /** Missing when the code isn't public. */
  url?: string;
};

export const EXPERIMENTS: readonly Experiment[] = [
  {
    title: "Product sync between stores",
    text: "Keeps a development store’s products matched to production, using webhooks for changes and a daily bulk run to catch anything missed.",
    tech: "Shopify GraphQL, webhooks, bulk operations",
  },
  {
    title: "Bulk data exporter",
    text: "Pick the records, fields and filters you want, then export products, orders, collections and custom data from Shopify.",
    tech: "Next.js, FastAPI, Python",
  },
  {
    title: "Stock market dashboard",
    text: "Real-time prices, candlestick charts and market news, with AI-assisted explanations.",
    tech: "Real-time market data, AI",
  },
  {
    title: "Checkout rules app",
    text: "Adds custom banners to Shopify checkout and blocks orders that break a rule, such as deliveries to a PO box.",
    tech: "Checkout extensibility, Shopify Functions, Remix",
    url: "https://github.com/EssDeeJay/shopify-checkout-test-app",
  },
];

export const PROJECT_PAGES = PROJECTS.filter(
  (project): project is Project & { page: ProjectPage } => Boolean(project.page),
);
