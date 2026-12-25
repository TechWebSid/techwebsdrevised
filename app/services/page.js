import ServicesClient from "@/components/ServicesClient";

export const metadata = {
  title: "Services — Web, Software, 3D Motion & AI Ads",
  description:
    "Explore TechWebSid services: custom Next.js websites, e-commerce, full-stack software, 3D motion videos, and creative 3D & AI video ads.",
  alternates: {
    canonical: "https://techwebsid.in/services",
  },
  openGraph: {
    title: "Services — Web, Software, 3D Motion & AI Ads | TechWebSid",
    description:
      "Next.js websites, custom software, 3D motion videos, creative 3D commercials, and AI video ads by TechWebSid.",
    url: "https://techwebsid.in/services",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TechWebSid Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Web, Software, 3D Motion & AI Ads | TechWebSid",
    description: "Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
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
