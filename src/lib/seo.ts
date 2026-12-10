import type { Metadata } from "next";

export const SITE_URL = "https://company.sundram.tech";
export const SITE_NAME = "SUN-DRAM Technologies";
const SHARE_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "SUN-DRAM Technologies, creators of FLINT and FLINT AI DB" };

/**
 * One page's entry for search engines, AI assistants and link previews: its own title and description, the address
 * it should be known by (so the same page reached two ways is not counted twice), and what a shared link shows.
 */
export function seo({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_IN", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}

/** Facts about the company and its products in the form search engines and AI assistants read (schema.org). Only what the site itself states. */
export const ORGANISATION = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: "SUN-DRAM Technologies builds FLINT and FLINT AI DB: software for operational reporting, allocation and scheduling from an organisation's own data.",
      founder: { "@type": "Person", name: "Sharvesh Senthilkumar" },
      address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      telephone: "+91-63697-66990",
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+91-63697-66990", url: `${SITE_URL}/contact`, areaServed: "IN", availableLanguage: ["en"] },
      brand: [{ "@type": "Brand", name: "FLINT" }, { "@type": "Brand", name: "FLINT AI DB" }],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/og.png`,
      telephone: "+91-63697-66990",
      address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const FLINT_PRODUCT = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FLINT",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://flint.sundram.tech",
  description:
    "A workspace for operational reporting and planning: ask in plain language for a list, total or comparison, or for a loading plan, assignment, route, schedule or forecast, from your own data.",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const FLINT_AI_DB_PRODUCT = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FLINT AI DB",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/flint/ai-db`,
  description:
    "A PostgreSQL-based data and query layer: private data spaces, connections to existing databases, plain-language requests and a record of how each request was handled. Available in a standard edition and a PQC edition.",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** The trail of pages above this one, for search results that show it. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: `${SITE_URL}${step.path}` })),
  };
}
