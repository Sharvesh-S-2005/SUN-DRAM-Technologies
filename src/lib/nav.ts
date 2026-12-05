import { INDUSTRIES } from "@/content/plans";

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

/** Where the product itself lives. "Try FLINT" goes here from every page. */
export const FLINT_APP_URL = "https://flint.sundram.tech/";

export const FLINT_LINKS = [
  { label: "Product overview", href: "/flint" },
  { label: "FLINT AI DB", href: "/flint/ai-db" },
  { label: "ERP design preview", href: "/flint/erp-design-preview" },
];

export const INDUSTRY_LINKS = INDUSTRIES.map((industry) => ({ label: industry.name, href: `/industries/${industry.slug}` }));

export const NAV_LINKS: NavItem[] = [
  { label: "FLINT", href: "/flint", children: FLINT_LINKS },
  { label: "Industries", href: "/industries", children: INDUSTRY_LINKS },
  { label: "About", href: "/about" },
];
