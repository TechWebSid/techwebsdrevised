import WorkClient from "@/components/WorkClient";

export const metadata = {
  title: "Client Work & Live Projects Portfolio",
  description:
    "Explore live websites and full-stack web applications built by TechWebSid & Siddharth Srivastava — including Astro Ashutosh, VisionTalk, Shree Shyam Sales, and Obys Agency.",
  alternates: {
    canonical: "https://techwebsid.in/work",
  },
  openGraph: {
    title: "Client Work & Live Projects | TechWebSid",
    description:
      "Verified live client websites, e-commerce platforms, and real-time WebRTC apps engineered by TechWebSid.",
    url: "https://techwebsid.in/work",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
    { "@type": "ListItem", position: 2, name: "Work", item: "https://techwebsid.in/work" },
  ],
};

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <WorkClient />
    </>
  );
}
