import { INDUSTRIES } from "@/content/plans";

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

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
