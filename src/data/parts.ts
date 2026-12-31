/**
 * The six parts of a store. The hero diagram, the parts list and the numbered
 * markers on every project all use this list, so a number always means the
 * same thing wherever it appears.
 */
export type PartId = 1 | 2 | 3 | 4 | 5 | 6;

export type Part = {
  id: PartId;
  name: string;
  summary: string;
};

export const PARTS: readonly Part[] = [
  {
    id: 1,
    name: "Storefront themes",
    summary:
      "Custom Liquid themes built from reusable sections, with accessible markup, several languages and fast pages.",
  },
  {
    id: 2,
    name: "Mobile apps",
    summary:
      "React Native and Expo shopping apps that share a catalogue, cart and checkout with the Shopify store.",
  },
  {
    id: 3,
    name: "Search and product data",
    summary:
      "Parts finders, SKU lookup, filters and interactive diagrams for catalogues that a plain search box can’t handle.",
  },
  {
    id: 4,
    name: "Checkout and discounts",
    summary:
      "Shopify Functions and checkout extensions for discounts, eligibility, pickup and shipping rules.",
  },
  {
    id: 5,
    name: "Custom apps",
    summary:
      "Private Shopify apps in Remix, React Router, Node.js and Prisma, with admin screens the store team can run themselves.",
  },
  {
    id: 6,
    name: "Business systems",
    summary:
      "The connections that keep Shopify in step with systems such as Salesforce and SAP.",
  },
] as const;

export function getPart(id: PartId) {
  return PARTS.find((part) => part.id === id)!;
}
