import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { INDUSTRIES } from "@/lib/content/industries";
import { LEARNING_CENTER } from "@/lib/content/learningCenter";
import { BLOG_POSTS } from "@/lib/content/blog";
import { CASE_STUDIES } from "@/lib/content/caseStudies";
import { GUIDES } from "@/lib/content/guides";

const STATIC_ROUTES = [
  "",
  "/about",
  "/how-it-works",
  "/how-it-works/what-is-invoice-factoring",
  "/how-it-works/benefits",
  "/industries",
  "/funding-calculator",
  "/qualification-wizard",
  "/resources",
  "/resources/learning-center",
  "/resources/blog",
  "/resources/case-studies",
  "/testimonials",
  "/faq",
  "/contact",
  "/apply",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  for (const i of INDUSTRIES) {
    entries.push({ url: `${SITE_URL}/industries/${i.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
  }
  for (const a of LEARNING_CENTER) {
    entries.push({ url: `${SITE_URL}/resources/learning-center/${a.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const p of BLOG_POSTS) {
    entries.push({ url: `${SITE_URL}/resources/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly", priority: 0.5 });
  }
  for (const c of CASE_STUDIES) {
    entries.push({ url: `${SITE_URL}/resources/case-studies/${c.slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.5 });
  }
  for (const g of GUIDES) {
    entries.push({ url: `${SITE_URL}/resources/guides/${g.slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.5 });
  }

  return entries;
}
