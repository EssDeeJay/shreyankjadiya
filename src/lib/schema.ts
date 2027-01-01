import { ANSWERS, EDUCATION, LAYERS, ROLES, SKILLS, SPECIALTIES } from "@/data/profile";
import { PROJECTS, type Project, type ProjectPage } from "@/data/projects";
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
    telephone: SITE.phone.schema,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Work enquiries",
      telephone: SITE.phone.schema,
      email: SITE.email,
      availableLanguage: "English",
    },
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
    hasOccupation: {
      "@type": "Occupation",
      name: SITE.jobTitle,
      skills: SKILLS.join(", "),
      occupationLocation: { "@type": "City", name: SITE.location.city },
    },
    // The title he holds at his employer is its own fact.
    worksFor: current && {
      "@type": "OrganizationRole",
      roleName: current.title,
      worksFor: { "@type": "Organization", name: current.company, url: current.url },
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
      // Named as things with an address, so "Shopify" can't be mistaken.
      ...SPECIALTIES.map((name) => ({
        "@type": "Thing",
        name,
        sameAs: `https://en.wikipedia.org/wiki/${name.replace(" ", "_")}`,
      })),
      "Systems integration",
      "Business process automation",
      "AI automation",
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
        url: project.page
          ? absoluteUrl(`/projects/${project.slug}`)
          : `${SITE.url}/#${project.slug}`,
        description: project.text,
        keywords: project.tech.join(", "),
        ...(project.image && { image: absoluteUrl(project.image.src) }),
        ...(project.links && { sameAs: project.links.map((link) => link.url) }),
        contributor: { "@id": PERSON_ID },
      },
    })),
  };
}

export function answersNode() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#answers`,
    url: `${SITE.url}/#answers`,
    name: `Questions about ${SITE.name}`,
    about: { "@id": PERSON_ID },
    mainEntity: ANSWERS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** A project page, and the app it describes. */
export function projectNodes(project: Project & { page: ProjectPage }) {
  const { page } = project;
  const url = absoluteUrl(`/projects/${project.slug}`);
  return [
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: page.heading,
      description: page.seoDescription,
      url,
      mainEntityOfPage: url,
      image: `${url}/opengraph-image`,
      datePublished: page.published,
      dateModified: page.updated,
      inLanguage: SITE.language,
      keywords: project.tech.join(", "),
      author: personRef,
      publisher: personRef,
      isPartOf: { "@id": WEBSITE_ID },
      ...(page.app && { about: { "@id": `${url}#app` } }),
    },
    ...(page.app
      ? [
          {
            "@type": page.app.type,
            "@id": `${url}#app`,
            name: page.app.name,
            description: project.text,
            applicationCategory: "ShoppingApplication",
            operatingSystem: page.app.operatingSystem,
            ...(page.app.version && { softwareVersion: page.app.version }),
            offers: { "@type": "Offer", price: 0, priceCurrency: "CAD" },
            sameAs: project.links?.map((link) => link.url),
            publisher: {
              "@type": "Organization",
              name: "Greenworks Tools Canada",
              url: "https://greenworkstools.ca/",
            },
            contributor: personRef,
          },
        ]
      : []),
    breadcrumbs([{ name: project.title, path: `/projects/${project.slug}` }]),
  ];
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
