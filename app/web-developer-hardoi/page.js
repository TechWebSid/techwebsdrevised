import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICE_PAGES } from "@/lib/seo-content";

export const metadata = {
  title: "Web, Software & 3D Ad Studio — Hardoi & UP",
  description:
    "TechWebSid by Siddhartha Srivastava serves Hardoi, Lucknow, Sitapur, Shahjahanpur, Kannauj, Unnao & Kanpur with websites, software, 3D motion & AI ads.",
  alternates: {
    canonical: "https://techwebsid.in/web-developer-hardoi",
  },
  openGraph: {
    title: "Web, Software & 3D Ad Studio — Hardoi & UP | TechWebSid",
    description:
      "Direct Next.js websites, custom software, 3D motion videos, and creative AI ads for businesses in Hardoi, Lucknow, and across Uttar Pradesh.",
    url: "https://techwebsid.in/web-developer-hardoi",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TechWebSid — Web, Software & 3D Ad Studio serving Hardoi & Uttar Pradesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web, Software & 3D Ad Studio — Hardoi & UP | TechWebSid",
    description:
      "Websites, custom software, 3D motion videos, and AI video ads by Siddhartha Srivastava.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const UP_CITIES = [
  "Hardoi",
  "Lucknow",
  "Sitapur",
  "Shahjahanpur",
  "Kannauj",
  "Unnao",
  "Kanpur",
  "Bareilly",
];

const LOCAL_FAQS = [
  {
    q: "Do you work with businesses in Hardoi and nearby Uttar Pradesh cities?",
    a: "Yes. TechWebSid is founded by Siddhartha Srivastava and works with clients across Hardoi, Lucknow, Sitapur, Shahjahanpur, Kannauj, Unnao, and Kanpur — alongside international clients in the United States, UK, Canada, Australia, and UAE.",
  },
  {
    q: "What services can businesses in Hardoi or Lucknow hire TechWebSid for?",
    a: "We build fast Next.js business websites, e-commerce stores, custom web software and billing/booking portals, 3D motion videos, and creative 3D & AI video ads for Instagram Reels, YouTube Shorts, and Meta campaigns.",
  },
  {
    q: "How do we start a project or get pricing?",
    a: "Message Siddhartha Srivastava directly on WhatsApp (+91 89570 35412) or submit a brief on the Contact page for a fixed quote and realistic delivery timeline within 4 to 8 hours.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
      { "@type": "ListItem", position: 2, name: "Hardoi & Uttar Pradesh", item: "https://techwebsid.in/web-developer-hardoi" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "TechWebSid — Web, Software & 3D Ad Studio (Hardoi & UP)",
    url: "https://techwebsid.in/web-developer-hardoi",
    image: "https://techwebsid.in/opengraph-image",
    telephone: "+91-8957035412",
    email: "techwebsid@gmail.com",
    priceRange: "$$",
    founder: { "@id": "https://techwebsid.in/#person" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hardoi",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: UP_CITIES.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" },
    })),
    description:
      "Custom Next.js websites, e-commerce stores, software development, 3D motion videos, and creative AI video ads delivered directly by Siddhartha Srivastava across Hardoi, Lucknow, and nearby Uttar Pradesh cities.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LOCAL_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function HardoiServiceAreaPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <section className="relative pt-36 sm:pt-44 pb-16 sm:pb-20 px-6 sm:px-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-purple-200/50 via-violet-100/25 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-purple-200 text-[#6938ef] text-xs font-black uppercase tracking-widest mb-5 shadow-sm">
            <MapPin className="w-3.5 h-3.5" /> Hardoi, Lucknow &amp; Uttar Pradesh
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 leading-[1.06] max-w-4xl">
            Websites, Custom Software &amp;{" "}
            <span className="text-[#6938ef]">3D Ads Near Hardoi &amp; UP.</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            TechWebSid is an independent digital studio led directly by{" "}
            <Link href="/about" className="font-bold text-slate-950 hover:text-[#6938ef] underline underline-offset-4">
              Siddhartha Srivastava
            </Link>{" "}
            — serving global clients in the US, UK, and UAE as well as businesses in Hardoi, Lucknow, Sitapur, Shahjahanpur, Kannauj, Unnao, and Kanpur.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111319] hover:bg-[#6938ef] text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg"
            >
              <span>Request a Free Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/918957035412?text=Hi%20Siddhartha,%20I%20am%20reaching%20out%20from%20Hardoi%20/%20UP%20for%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-emerald-400 text-slate-900 font-bold text-xs sm:text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp (+91 89570 35412)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mb-8">
          Digital Services Available Across UP
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_PAGES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="rounded-3xl bg-white border border-slate-200 hover:border-purple-300 p-7 sm:p-8 shadow-sm hover:shadow-[0_16px_40px_rgba(105,56,239,0.09)] transition-all flex flex-col justify-between gap-5"
            >
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#6938ef]">
                  {s.index} · {s.timeline}
                </span>
                <h3 className="mt-2 text-2xl font-black text-slate-950">{s.shortTitle}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.seoDescription}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold">
                <span className="text-slate-900">{s.startingInr}</span>
                <span className="inline-flex items-center gap-1 text-[#6938ef]">
                  Explore <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Cities Covered */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        <div className="rounded-3xl bg-[#0d0e1a] text-white p-8 sm:p-10 border border-slate-800 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3">
            Cities Served Around Hardoi &amp; Lucknow
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mb-6">
            Remote-first delivery with fast WhatsApp, phone, and Google Meet communication for founders and businesses across central Uttar Pradesh — and worldwide.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {UP_CITIES.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-sm font-semibold text-white"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{city}, UP</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12 pb-24">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {LOCAL_FAQS.map((faq) => (
            <div key={faq.q} className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm">
              <h3 className="text-lg font-black text-slate-950">{faq.q}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
