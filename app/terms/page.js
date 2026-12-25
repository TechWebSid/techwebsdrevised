import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms of service governing website usage, project scoping, ownership, and payment expectations at TechWebSid.",
  alternates: { canonical: "https://techwebsid.in/terms" },
  openGraph: {
    title: "Terms of Service | TechWebSid",
    description: "Project scope, IP ownership, and terms at TechWebSid.",
    url: "https://techwebsid.in/terms",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TechWebSid Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | TechWebSid",
    description: "Project scope, IP ownership, and terms at TechWebSid.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://techwebsid.in/terms" },
  ],
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <article className="max-w-3xl mx-auto px-6 sm:px-10 pt-36 sm:pt-44 pb-24 space-y-8">
        <header className="pb-6 border-b border-slate-200">
          <p className="text-xs font-black uppercase tracking-widest text-[#6938ef] mb-2">Legal</p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-950">Terms of Service</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-25</p>
        </header>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Scope & Estimates</h2>
          <p className="text-slate-600 leading-relaxed">
            Pricing and timelines displayed on techwebsid.in are starting estimates as of December 2026. Final deliverables, revision counts, and payment milestones are confirmed in writing before work starts.
          </p>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Ownership & Deliverables</h2>
          <p className="text-slate-600 leading-relaxed">
            Upon full payment, clients own 100% of custom website/software source code and final exported 3D motion video or AI ad masters created specifically for their project.
          </p>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Contact</h2>
          <p className="text-slate-600 leading-relaxed">
            Questions about these terms? Email{" "}
            <a href="mailto:techwebsid@gmail.com" className="text-[#6938ef] font-bold underline">
              techwebsid@gmail.com
            </a>
            .
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}
