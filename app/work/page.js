import WorkClient from "@/components/WorkClient";

export const metadata = {
  title: "Client Work, Web Apps & 3D Commercial Ads",
  description:
    "Watch our unofficial Monster Energy 3D spec ad and explore live client websites built by TechWebSid for clients in India and the United States.",
  alternates: {
    canonical: "https://techwebsid.in/work",
  },
  openGraph: {
    title: "Client Work, Web Apps & 3D Commercial Ads | TechWebSid",
    description:
      "Unofficial Monster Energy 3D spec ad, Amoke Luxe Spa (Miami), Chef Henry Rivera Consulting (NYC), Astro Ashutosh, and more by TechWebSid.",
    url: "https://techwebsid.in/work",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TechWebSid Work & 3D Ads" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Work, Web Apps & 3D Commercial Ads | TechWebSid",
    description: "Watch the unofficial Monster Energy 3D spec ad and explore live client builds by TechWebSid.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const monsterVideoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Monster Energy — Unofficial 3D Spec Ad by TechWebSid",
  description:
    "Unofficial 37-second vertical 3D spec ad created by Siddhartha Srivastava at TechWebSid to showcase 3D CGI product animation, kinetic typography, and sound design. Not affiliated with or endorsed by Monster Energy.",
  thumbnailUrl: "https://techwebsid.in/videos/monster-ad-poster.jpg",
  uploadDate: "2026-12-22T00:00:00Z",
  duration: "PT37S",
  contentUrl: "https://techwebsid.in/videos/monster-ad.mp4",
  publisher: {
    "@id": "https://techwebsid.in/#organization",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(monsterVideoJsonLd) }}
      />
      <WorkClient />
    </>
  );
}
