import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Video } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICE_PAGES, getServicePage, PRICING_AS_OF } from "@/lib/seo-content";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  const url = `https://techwebsid.in/services/${service.slug}`;
  const fullTitle = `${service.seoTitle} | TechWebSid`;
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: service.seoDescription,
      url,
      siteName: "TechWebSid",
      locale: "en_US",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: service.seoDescription,
      creator: "@techwebsid",
      images: ["/twitter-image"],
    },
  };
}

export default async function DedicatedServicePage({ params }) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== service.slug);
  const serviceUrl = `https://techwebsid.in/services/${service.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://techwebsid.in/services" },
        { "@type": "ListItem", position: 3, name: service.shortTitle, item: serviceUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${serviceUrl}#service`,
      name: service.seoTitle,
      serviceType: service.shortTitle,
      description: service.seoDescription,
      url: serviceUrl,
      provider: { "@id": "https://techwebsid.in/#organization" },
      areaServed: ["India", "United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates"].map(
        (name) => ({ "@type": "Country", name })
      ),
      offers: {
        "@type": "Offer",
        url: serviceUrl,
        priceCurrency: "USD",
        description: `${service.startingUsd} (${service.startingInr}) — ${service.timeline}`,
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  if (service.showMonsterAd) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Monster Energy — Unofficial 3D Spec Ad by TechWebSid",
      description:
        "Unofficial 37-second vertical 3D spec ad created by Siddhartha Srivastava at TechWebSid. Not affiliated with or endorsed by Monster Energy.",
      thumbnailUrl: "https://techwebsid.in/videos/monster-ad-poster.jpg",
      uploadDate: "2026-12-22T00:00:00Z",
      duration: "PT37S",
      contentUrl: "https://techwebsid.in/videos/monster-ad.mp4",
      publisher: { "@id": "https://techwebsid.in/#organization" },
    });
  }

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 sm:pt-44 pb-16 sm:pb-20 px-6 sm:px-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-purple-200/50 via-violet-100/25 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#6938ef] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-purple-200 text-[#6938ef] text-xs font-black uppercase tracking-widest mb-5 shadow-sm">
                {service.index} · {service.badge}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 leading-[1.06]">
                {service.h1} <br />
                <span className="text-[#6938ef]">{service.highlight}</span>
              </h1>
              <p className="mt-6 text-base sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
                {service.heroSub}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111319] hover:bg-[#6938ef] text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg"
                >
                  <span>Get Free Estimate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/918957035412?text=Hi%20Siddharth,%20I%20would%20like%20a%20quote%20for%20"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-emerald-400 text-slate-900 font-bold text-xs sm:text-sm transition-all"
                >
                  WhatsApp (+91 89570 35412)
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-3xl bg-[#0d0e1a] text-white p-7 border border-slate-800 shadow-2xl space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
                  Starting Range ({PRICING_AS_OF})
                </p>
                <p className="mt-1 text-3xl font-black text-white">{service.startingInr}</p>
                <p className="text-sm text-slate-400">{service.startingUsd} for global clients</p>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Typical Turnaround
                </p>
                <p className="mt-1 text-base font-bold text-emerald-400">{service.timeline}</p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-1.5">
                {service.stack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monster Unofficial Spec Ad Showcase for Motion & Ads Pages */}
      {service.showMonsterAd && (
        <section className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
          <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-[#071a0e] via-[#0c2615] to-[#07120b] border border-emerald-500/40 shadow-[0_24px_60px_rgba(16,185,129,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[280px] rounded-[28px] overflow-hidden border border-emerald-400/35 bg-black shadow-2xl aspect-[9/16]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/videos/monster-ad-poster.jpg"
                  className="w-full h-full object-cover"
                  aria-label="Monster Energy Unofficial 3D Spec Ad by TechWebSid"
                >
                  <source src="/videos/monster-ad.mp4" type="video/mp4" />
                  <track kind="captions" src="/videos/monster-ad.vtt" srcLang="en" label="English captions" />
                </video>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/15 border border-lime-400/35 text-lime-300 text-xs font-black uppercase tracking-wider">
                <Video className="w-3.5 h-3.5" /> Unofficial Spec Ad · 37s 9:16
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                Monster Energy — Unofficial 3D Spec Ad
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Produced end-to-end by TechWebSid to demonstrate 3D CGI product animation, kinetic typography, dramatic tunnel lighting, and synced sound design for vertical paid-social feeds.
              </p>
              <p className="text-xs text-emerald-200/75">
                Unofficial spec ad — not affiliated with or endorsed by Monster Energy.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Deliverables & Best Fit */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-6">
            What You Receive
          </h2>
          <ul className="space-y-3.5">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-[#6938ef] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-6">
            Ideal For
          </h2>
          <ul className="space-y-3">
            {service.idealFor.map((item) => (
              <li
                key={item}
                className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 text-sm text-slate-800 font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mb-6">
          TechWebSid vs. Typical Alternative
        </h2>
        <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-[#0d0e1a] text-white">
              <tr>
                <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-slate-400">Factor</th>
                <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-purple-300">TechWebSid (Direct)</th>
                <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-slate-400">Typical Agency / Vendor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
              {service.comparisonRows.map((row) => (
                <tr key={row.factor}>
                  <th className="py-4 px-6 font-bold text-slate-950">{row.factor}</th>
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-purple-50/40">{row.techwebsid}</td>
                  <td className="py-4 px-6 text-slate-600">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14">
        <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {service.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm"
            >
              <h3 className="text-lg font-black text-slate-950">{faq.q}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#0d0e1a] text-white py-16 sm:py-20 px-6 sm:px-10 mt-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-8">
            Explore Other TechWebSid Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="rounded-3xl bg-[#161826] border border-slate-800 hover:border-purple-500/60 p-6 flex flex-col justify-between gap-5 transition-all"
              >
                <div>
                  <span className="text-xs font-black text-purple-400">{o.index} · {o.timeline}</span>
                  <h3 className="mt-2 text-xl font-black text-white">{o.shortTitle}</h3>
                  <p className="mt-2 text-sm text-slate-400">{o.seoDescription}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-300">
                  <span>View Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
