import ServicesClient from "@/components/ServicesClient";

export const metadata = {
  title: "Services — Next.js Development, UI/UX & Technical SEO",
  description:
    "Explore TechWebSid services: bespoke Next.js & SaaS platforms, cinematic WebGL motion, conversion UI/UX systems, e-commerce catalogs, and Google technical SEO.",
  alternates: {
    canonical: "https://techwebsid.in/services",
  },
  openGraph: {
    title: "Web Design & Full-Stack Engineering Services | TechWebSid",
    description:
      "Bespoke Next.js websites, e-commerce platforms, AI workflows, and Core Web Vitals speed optimization by TechWebSid.",
    url: "https://techwebsid.in/services",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://techwebsid.in/services" },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServicesClient />
    </>
  );
}
