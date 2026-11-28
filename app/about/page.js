import AboutClient from "@/components/AboutClient";

export const metadata = {
  title: "About Siddharth Srivastava — Founder of TechWebSid",
  description:
    "Meet Siddharth Srivastava, founder and principal engineer of TechWebSid in India. Direct founder-led Next.js engineering, sub-second Core Web Vitals, and 100% IP ownership.",
  alternates: {
    canonical: "https://techwebsid.in/about",
  },
  openGraph: {
    title: "About Siddharth Srivastava | TechWebSid",
    description:
      "Meet Siddharth Srivastava, founder and principal engineer of TechWebSid. Zero agency fluff — direct full-stack Next.js engineering for global clients.",
    url: "https://techwebsid.in/about",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://techwebsid.in/about" },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AboutClient />
    </>
  );
}
