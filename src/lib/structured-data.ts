import { siteConfig } from "@/lib/site-config";

/**
 * Structured data (JSON-LD) that tells search engines who this site belongs to.
 * The Person, WebSite and ProfessionalService entries share stable @id values,
 * so Google can join them up into one entity: Faizan Khokhar.
 */

const baseUrl = siteConfig.url.replace(/\/$/, "");

export const schemaIds = {
  person: `${baseUrl}/#person`,
  website: `${baseUrl}/#website`,
  business: `${baseUrl}/#business`,
} as const;

const sameAs = siteConfig.socialProfiles.map((profile) => profile.url);

const knowsAbout = [
  "Performance marketing",
  "Google Ads",
  "Meta Ads",
  "Conversion tracking",
  "Google Analytics 4",
  "Google Tag Manager",
  "Meta Conversions API",
  "Marketing automation",
  "Lead generation",
  "Shopify",
];

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": schemaIds.person,
    name: siteConfig.name,
    givenName: "Faizan",
    familyName: "Khokhar",
    jobTitle: siteConfig.title,
    description: siteConfig.tagline,
    url: `${baseUrl}/`,
    image: {
      "@type": "ImageObject",
      url: `${baseUrl}${siteConfig.portraitImage}`,
      caption: `${siteConfig.name}, ${siteConfig.title}`,
    },
    ...(siteConfig.contactEmailActive ? { email: siteConfig.contactEmail } : {}),
    homeLocation: { "@type": "Country", name: siteConfig.location },
    knowsAbout,
    sameAs,
  };
}

/** Gives Google the site name "Faizan Khokhar" to show above search results. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": schemaIds.website,
    name: siteConfig.name,
    alternateName: siteConfig.domain,
    url: `${baseUrl}/`,
    inLanguage: "en",
    publisher: { "@id": schemaIds.person },
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": schemaIds.business,
    name: siteConfig.name,
    description: siteConfig.tagline,
    url: `${baseUrl}/`,
    image: `${baseUrl}${siteConfig.portraitImage}`,
    founder: { "@id": schemaIds.person },
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    knowsAbout,
    sameAs,
  };
}

/** About page: marks it as Faizan's profile page. */
export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${baseUrl}/about/`,
    name: `About ${siteConfig.name}`,
    isPartOf: { "@id": schemaIds.website },
    mainEntity: personSchema(),
  };
}

/** Insights article: credits Faizan (the Person entity) as author and publisher. */
export function articleSchema(article: {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  const url = `${baseUrl}/insights/${article.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.summary,
    url,
    mainEntityOfPage: url,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: "en",
    image: `${baseUrl}${siteConfig.portraitImage}`,
    author: { "@id": schemaIds.person, "@type": "Person", name: siteConfig.name, url: `${baseUrl}/about/` },
    publisher: { "@id": schemaIds.person },
    isPartOf: { "@id": schemaIds.website },
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
