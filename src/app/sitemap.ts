import type { MetadataRoute } from "next";

const BASE_URL = "https://company.sundram.tech";
const ROUTES = [
  "/",
  "/flint",
  "/flint/ai-db",
  "/flint/erp-design-preview",
  "/industries",
  "/industries/colleges",
  "/industries/manufacturing",
  "/industries/logistics",
  "/industries/it-planning",
  "/industries/e-commerce",
  "/answers",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
