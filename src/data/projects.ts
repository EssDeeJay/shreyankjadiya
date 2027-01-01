export type FlowNode = {
  id: string;
  icon:
    | "store" | "plug" | "people" | "boxes" | "workflow" | "tag"
    | "search" | "repeat" | "megaphone" | "shopper" | "agent" | "reply";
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

export type Project = {
  slug: string;
  title: string;
  /** Where it stands or where it was built. */
  status: string;
  text: string;
  points: string[];
  tech: string[];
  link?: { url: string; label: string };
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
    link: { url: "https://greenworkstools.ca/pages/parts-finder", label: "Open the Parts Finder" },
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
