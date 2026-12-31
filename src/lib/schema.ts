import { EDUCATION, LANGUAGES, ROLES, SKILLS } from "@/data/profile";
import type { Work } from "@/data/work";
import { SAME_AS, SITE, absoluteUrl } from "@/lib/site";

/**
 * Structured data. Everything hangs off one Person with a stable @id, so
 * search engines read the profile, projects and articles as one entity.
 * Only facts that are visible on the site belong here.
 */
export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: SITE.url,
} as const;

export function personNode() {
  const current = ROLES.find((role) => role.end === null);
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    givenName: SITE.firstName,
    familyName: SITE.lastName,
    alternateName: SITE.handle,
    url: SITE.url,
    mainEntityOfPage: SITE.url,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.image.path),
      width: SITE.image.width,
      height: SITE.image.height,
    },
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.location.city,
        addressRegion: SITE.location.region,
        addressCountry: "CA",
      },
    },
    worksFor: current && {
      "@type": "Organization",
      name: current.company,
      url: current.url,
    },
    alumniOf: EDUCATION.filter((item) => item.kind === "degree").map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.school,
      ...(item.url && { url: item.url }),
    })),
    hasCredential: EDUCATION.filter((item) => item.kind === "degree").map(
      (item) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: item.credential,
      }),
    ),
    knowsAbout: [
      "Shopify Plus development",
      "Shopify app development",
      "Ecommerce architecture",
      ...SKILLS.slice(0, 4).flatMap((group) => group.items),
    ],
    knowsLanguage: LANGUAGES,
    sameAs: SAME_AS,
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      }),
    ),
  };
}

export function workNode(work: Work) {
  const url = absoluteUrl(`/work/${work.slug}`);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: work.title,
    url,
    description: work.summary,
    keywords: work.stack.join(", "),
    ...(work.media[0] && { image: absoluteUrl(work.media[0].image) }),
    contributor: {
      "@type": "Role",
      roleName: work.role,
      contributor: personRef,
    },
    sourceOrganization: { "@type": "Organization", name: work.company },
    ...(work.link && { sameAs: work.link.href }),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
