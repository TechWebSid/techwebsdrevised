import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/lib/seo-content";

export const metadata = {
  title: "Insights & Guides — Web, Software, 3D & AI Ads",
  description:
    "Practical guides on 3D product ad costs, Next.js vs WordPress, AI video ads vs studio shoots, and custom software decisions by TechWebSid.",
  alternates: { canonical: "https://techwebsid.in/blog" },
  openGraph: {
    title: "Insights & Guides | TechWebSid",
    description:
      "Practical buyer guides on websites, custom software, 3D motion videos, and AI video ads.",
    url: "https://techwebsid.in/blog",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TechWebSid Blog & Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insights & Guides | TechWebSid",
    description: "Practical guides on websites, software, 3D motion videos, and AI ads.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://techwebsid.in/blog" },
  ],
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <section className="relative pt-36 sm:pt-44 pb-16 px-6 sm:px-10 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-purple-200 text-[#6938ef] text-xs font-black uppercase tracking-widest mb-5 shadow-sm">
            Insights & Buyer Guides
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 leading-[1.06]">
            Practical Guides For <span className="text-[#6938ef]">Web, Software & 3D Ads.</span>
          </h1>
          <p className="mt-5 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Straight breakdowns of real pricing, timelines, tech stacks, and ad formats written by Siddhartha Srivastava at TechWebSid.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-3xl bg-white border border-slate-200/90 hover:border-purple-300 shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(105,56,239,0.09)] transition-all p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-purple-50 text-[#6938ef] border border-purple-100 text-xs font-bold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} · {post.publishedAt}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-slate-950 tracking-tight leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#6938ef] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {post.seoDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/services/${post.relatedServiceSlug}`}
                  className="text-xs font-bold text-slate-500 hover:text-[#6938ef]"
                >
                  Related Service
                </Link>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-black text-[#6938ef] hover:text-slate-950 transition-colors"
                >
                  <span>Read Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
