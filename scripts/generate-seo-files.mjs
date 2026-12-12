import { writeFile } from "node:fs/promises";
import path from "node:path";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

if (!configuredSiteUrl) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be set before generating robots.txt and sitemap.xml.",
  );
}

const parsedSiteUrl = new URL(configuredSiteUrl);

if (!["http:", "https:"].includes(parsedSiteUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
}

const siteUrl = parsedSiteUrl.toString().replace(/\/$/, "");
const lastmod = new Date().toISOString().slice(0, 10);
const publicRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/doctors", changefreq: "daily", priority: "0.9" },
  { path: "/specialties", changefreq: "weekly", priority: "0.8" },
  { path: "/health-tips", changefreq: "daily", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.5" },
  { path: "/faq", changefreq: "monthly", priority: "0.6" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
];

const sitemapEntries = publicRoutes
  .map(
    ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${siteUrl}${routePath === "/" ? "/" : routePath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /auth/
Disallow: /patient/
Disallow: /doctor/
Disallow: /admin/
Disallow: /booking/
Disallow: /payment/
Disallow: /doctors/*$
Disallow: /health-tips/*$

Sitemap: ${siteUrl}/sitemap.xml
`;

const publicDirectory = path.resolve(process.cwd(), "public");

await Promise.all([
  writeFile(path.join(publicDirectory, "robots.txt"), robots, "utf8"),
  writeFile(path.join(publicDirectory, "sitemap.xml"), sitemap, "utf8"),
]);

console.log("Generated public/robots.txt and public/sitemap.xml.");
