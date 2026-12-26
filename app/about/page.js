import AboutClient from "@/components/AboutClient";

export const metadata = {
  title: { absolute: "Siddhartha Srivastava — Founder of TechWebSid" },
  description:
    "Meet Siddhartha Srivastava, founder of TechWebSid in India (Uttar Pradesh). Direct Next.js websites, custom software, 3D motion videos, and creative AI ads.",
  alternates: {
    canonical: "https://techwebsid.in/about",
  },
  openGraph: {
    title: "Siddhartha Srivastava — Founder of TechWebSid",
    description:
      "Meet Siddhartha Srivastava, founder of TechWebSid — direct Next.js websites, custom software, 3D motion videos, and creative 3D & AI ads.",
    url: "https://techwebsid.in/about",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Siddhartha Srivastava — Founder of TechWebSid",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhartha Srivastava — Founder of TechWebSid",
    description: "Meet Siddhartha Srivastava, founder of TechWebSid.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
};

const aboutJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://techwebsid.in" },
      { "@type": "ListItem", position: 2, name: "About Siddhartha Srivastava", item: "https://techwebsid.in/about" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: "2025-01-01T00:00:00Z",
    dateModified: "2026-12-26T00:00:00Z",
    mainEntity: {
      "@id": "https://techwebsid.in/#person",
    },
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutClient />
    </>
  );
}
