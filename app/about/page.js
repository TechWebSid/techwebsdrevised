import AboutClient from "@/components/AboutClient";

export const metadata = {
  title: "About Siddharth Srivastava",
  description:
    "Meet Siddharth Srivastava, founder of TechWebSid in Lucknow, India. Direct full-stack websites, custom software, 3D motion videos, and creative AI ads.",
  alternates: {
    canonical: "https://techwebsid.in/about",
  },
  openGraph: {
    title: "About Siddharth Srivastava | TechWebSid",
    description:
      "Meet Siddharth Srivastava, founder of TechWebSid — direct Next.js websites, custom software, 3D motion videos, and creative 3D & AI ads.",
    url: "https://techwebsid.in/about",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "About Siddharth Srivastava | TechWebSid" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Siddharth Srivastava | TechWebSid",
    description: "Meet Siddharth Srivastava, founder of TechWebSid in Lucknow, India.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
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
