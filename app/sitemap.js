import { SERVICE_PAGES, BLOG_POSTS, LAST_UPDATED } from "@/lib/seo-content";

export default function sitemap() {
  const baseUrl = "https://techwebsid.in";
  const lastModified = new Date(`${LAST_UPDATED}T00:00:00.000Z`);

  return [
    { url: `${baseUrl}`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...SERVICE_PAGES.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    { url: `${baseUrl}/work`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    ...BLOG_POSTS.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: new Date(`${p.publishedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/web-developer-hardoi`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
