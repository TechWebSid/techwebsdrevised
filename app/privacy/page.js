import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for techwebsid.in explaining how TechWebSid handles project inquiry details and external links.",
  alternates: { canonical: "https://techwebsid.in/privacy" },
  openGraph: {
    title: "Privacy Policy | TechWebSid",
    description: "How TechWebSid handles inquiry information and privacy.",
    url: "https://techwebsid.in/privacy",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TechWebSid Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | TechWebSid",
    description: "How TechWebSid handles inquiry information and privacy.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://techwebsid.in/privacy" },
  ],
};

export default function PrivacyPage() {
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
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-950">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-25</p>
        </header>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Information You Share</h2>
          <p className="text-slate-600 leading-relaxed">
            TechWebSid does not store contact form submissions in a website database. Submitting the inquiry form opens a draft in your email app addressed to techwebsid@gmail.com. Details sent over email or WhatsApp are used solely to respond and deliver requested services.
          </p>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Data Sharing & Retention</h2>
          <p className="text-slate-600 leading-relaxed">
            Your contact details are never sold, rented, or shared with third-party advertisers. Correspondence is kept only as long as needed for project delivery or legal records.
          </p>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-7 space-y-2">
          <h2 className="text-xl font-black text-slate-950">Contact</h2>
          <p className="text-slate-600 leading-relaxed">
            For privacy inquiries or deletion requests, email{" "}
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
