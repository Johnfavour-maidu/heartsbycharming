import type { MetadataRoute } from "next";
import { site, programmes } from "@/content/site";
import { pathways } from "@/content/involve";
import { posts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/about/story", "/about/mission", "/about/team", "/programmes", "/mentorship", "/get-involved",
    "/donate", "/stories", "/gallery", "/blog", "/contact", "/privacy", "/safeguarding",
    ...programmes.map((p) => `/programmes/${p.slug}`),
    ...pathways.map((p) => `/get-involved/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
