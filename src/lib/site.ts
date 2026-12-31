/**
 * Site-wide identity. Every page, the structured data, llms.txt and the
 * markdown versions read from here, so a fact only needs changing once.
 *
 * `url` uses www because shreyankjadiya.com redirects there. Canonical
 * URLs must point at the address that answers, not one that redirects.
 */
export const SITE = {
  name: "Shreyank Jadiya",
  firstName: "Shreyank",
  lastName: "Jadiya",
  handle: "EssDeeJay",
  url: "https://www.shreyankjadiya.com",
  locale: "en_CA",
  language: "en-CA",
  location: { city: "Toronto", region: "Ontario", country: "Canada" },
  locationLabel: "Toronto, Ontario, Canada",
  jobTitle: "Full-Stack Developer and Shopify Plus Specialist",
  title: "Shreyank Jadiya | Shopify Plus & Full-Stack Developer",
  description:
    "Shreyank Jadiya is a Toronto-based full-stack developer and Shopify Plus specialist building fast ecommerce storefronts, apps, and integrations.",
  email: "shreyankjadiya120@gmail.com",
  image: { path: "/me.jpg", width: 1200, height: 1200 },
  /** Change this when the profile facts change. It feeds the sitemap and schema. */
  updated: "2026-12-30",
  social: {
    linkedin: "https://www.linkedin.com/in/shreyank-jadiya",
    github: "https://github.com/EssDeeJay",
    x: "https://x.com/shreyankjadiya",
  },
  xHandle: "@shreyankjadiya",
} as const;

export const SAME_AS = [
  SITE.social.linkedin,
  SITE.social.github,
  SITE.social.x,
] as const;

export function absoluteUrl(path = "/") {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}
