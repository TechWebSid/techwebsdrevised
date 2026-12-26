import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS, getBlogPost, getServicePage } from "@/lib/seo-content";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const url = `https://techwebsid.in/blog/${post.slug}`;
  const fullTitle = `${post.seoTitle} | TechWebSid`;
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: post.seoDescription,
      url,
      siteName: "TechWebSid",
      locale: "en_US",
      type: "article",
      publishedTime: `${post.publishedAt}T00:00:00Z`,
      modifiedTime: `${post.publishedAt}T00:00:00Z`,
      authors: ["https://techwebsid.in/about"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: post.seoDescription,
      creator: "@techwebsid",
      images: ["/twitter-image"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedService = getServicePage(post.relatedServiceSlug);
  const url = `https://techwebsid.in/blog/${post.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://techwebsid.in/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.seoDescription,
      image: "https://techwebsid.in/opengraph-image",
      datePublished: `${post.publishedAt}T00:00:00Z`,
      dateModified: `${post.publishedAt}T00:00:00Z`,
      author: { "@id": "https://techwebsid.in/#person" },
      publisher: { "@id": "https://techwebsid.in/#organization" },
      mainEntityOfPage: url,
    },
  ];

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <article className="max-w-4xl mx-auto px-6 sm:px-10 pt-36 sm:pt-44 pb-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#6938ef] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Guides</span>
        </Link>

        <header className="pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-purple-50 text-[#6938ef] border border-purple-100 text-xs font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <time dateTime={post.publishedAt} className="text-xs text-slate-500 font-medium">
              Published {post.publishedAt}
            </time>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-[1.1]">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-slate-600">
            By{" "}
            <Link href="/about" className="font-bold text-[#6938ef] hover:underline">
              Siddhartha Srivastava
            </Link>{" "}
            · Founder, TechWebSid (Lucknow, India)
          </p>
        </header>

        {/* Key Takeaways Box */}
        <section className="my-10 rounded-3xl bg-purple-50 border border-purple-200/80 p-6 sm:p-8">
          <h2 className="text-sm font-black uppercase tracking-wider text-[#6938ef] mb-4">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-slate-800">
            {post.keyTakeaways.map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#6938ef] shrink-0 mt-2" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sections */}
        <div className="space-y-10">
          {post.sections.map((section) => (
            <section key={section.h2} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                {section.h2}
              </h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pl-1">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-base text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-slate-900 shrink-0 mt-2" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm overflow-x-auto mt-4">
                  <table className="w-full text-left border-collapse min-w-[540px]">
                    <thead className="bg-[#0d0e1a] text-white">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="py-3.5 px-5 text-xs font-black uppercase tracking-wider text-purple-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td
                              key={i}
                              className={`py-3.5 px-5 ${i === 0 ? "font-bold text-slate-950" : "text-slate-700"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Service CTA */}
        {relatedService && (
          <div className="mt-14 rounded-3xl bg-[#0d0e1a] text-white p-8 sm:p-10 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-purple-400">
                Ready To Build?
              </p>
              <h2 className="mt-1 text-2xl font-black text-white">
                {relatedService.seoTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {relatedService.startingInr} ({relatedService.startingUsd}) · {relatedService.timeline}
              </p>
            </div>
            <Link
              href={`/services/${relatedService.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-950 hover:bg-purple-300 font-black text-xs sm:text-sm shrink-0 transition-colors"
            >
              <span>Explore Service</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </article>

      <Footer />
    </main>
  );
}
