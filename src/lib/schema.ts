import { EDUCATION, LAYERS, ROLES, SKILLS } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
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
  const current = ROLES.find((role) => role.current);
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
    alumniOf: EDUCATION.filter((item) => item.degree).map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.school,
      url: item.url,
    })),
    hasCredential: EDUCATION.filter((item) => item.degree).map(
      (item) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: item.credential,
      }),
    ),
    knowsAbout: [
      "Shopify Plus development",
      "Ecommerce integrations",
      "Web performance",
      ...LAYERS.map((layer) => layer.name),
      ...SKILLS,
    ],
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

export function projectListNode() {
  return {
    "@type": "ItemList",
    "@id": `${SITE.url}/#projects`,
    name: `Projects by ${SITE.name}`,
    itemListElement: PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        url: project.url,
        description: project.text,
        keywords: project.tech.join(", "),
        image: absoluteUrl(`/projects/${project.slug}.webp`),
        contributor: { "@id": PERSON_ID },
      },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
