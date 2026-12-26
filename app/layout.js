import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AIChatbot from "@/components/AIChatbot";
import TopProgressBar from "@/components/TopProgressBar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  alternates: {
    types: {
      "application/rss+xml": "https://techwebsid.in/feed.xml",
    },
  },
  metadataBase: new URL("https://techwebsid.in"),
  applicationName: "TechWebSid",
  title: {
    default: "TechWebSid — Websites, Software, 3D Motion & AI Ads",
    template: "%s | TechWebSid",
  },
  description:
    "TechWebSid builds fast Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads directly for brands and businesses worldwide.",
  keywords: [
    "techwebsid",
    "TechWebSid",
    "techwebsid.in",
    "TechWebSid Studio",
    "Siddhartha Srivastava",
    "Siddhartha Srivastava Web Developer",
    "Web Developer India",
    "Web Developer Lucknow",
    "Hire Web Developer India",
    "Next.js Developer India",
    "Full Stack Developer India",
    "Custom Web Design Studio",
    "Freelance Web Developer India",
    "Remote Web Developer for Global Clients",
    "High Performance Website Design",
    "E-commerce Website Developer",
    "Fast Business Websites",
    "React Web Developer India",
    "Modern Web Design India",
  ],
  authors: [{ name: "Siddhartha Srivastava", url: "https://techwebsid.in/about" }],
  creator: "Siddhartha Srivastava",
  publisher: "TechWebSid",
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "TechWebSid — Websites, Software, 3D Motion & AI Ads",
    description:
      "TechWebSid builds fast Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads directly for brands and businesses worldwide.",
    url: "https://techwebsid.in",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TechWebSid — Websites, Software, 3D Motion & AI Ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechWebSid — Websites, Software, 3D Motion & AI Ads",
    description:
      "Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads built directly by Siddhartha Srivastava at TechWebSid.",
    creator: "@techwebsid",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  // Comprehensive Structured Data (JSON-LD) for Brand & Entity Recognition
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://techwebsid.in/#person",
        name: "Siddhartha Srivastava",
        alternateName: ["Siddharth Srivastava", "TechWebSid"],
        url: "https://techwebsid.in/about",
        jobTitle: "Founder & Principal Full-Stack Engineer",
        description:
          "Founder and principal full-stack engineer of TechWebSid, building Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads for clients in India and worldwide.",
        nationality: "Indian",
        homeLocation: {
          "@type": "Place",
          name: "Uttar Pradesh, India",
        },
        worksFor: {
          "@id": "https://techwebsid.in/#organization",
        },
        knowsAbout: [
          "Next.js",
          "React",
          "Custom Software Development",
          "E-Commerce Architecture",
          "3D Motion Videos",
          "Creative 3D Ads",
          "AI Video Ads",
          "Technical SEO",
        ],
        sameAs: [
          "https://www.crunchbase.com/person/siddhartha-srivastava-e296",
          "https://www.linkedin.com/in/techwebsid",
          "https://github.com/techwebsid",
          "https://twitter.com/techwebsid",
          "https://www.behance.net/siddharsrivast38",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://techwebsid.in/#organization",
        name: "TechWebSid",
        alternateName: ["techwebsid", "techwebsid.in", "TechWebSid Digital Studio"],
        url: "https://techwebsid.in",
        description:
          "TechWebSid builds fast Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads directly for brands and businesses worldwide.",
        email: "techwebsid@gmail.com",
        telephone: "+91-8957035412",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        logo: {
          "@type": "ImageObject",
          url: "https://techwebsid.in/tws-logo.png",
          width: 1024,
          height: 1024,
        },
        founder: {
          "@id": "https://techwebsid.in/#person",
        },
        sameAs: [
          "https://www.crunchbase.com/organization/techwebsid",
          "https://clutch.co/profile/techwebsid",
          "https://www.behance.net/siddharsrivast38",
          "https://www.linkedin.com/in/techwebsid",
          "https://github.com/techwebsid",
          "https://twitter.com/techwebsid",
          "https://instagram.com/techwebsid",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://techwebsid.in/#service",
        name: "TechWebSid — Websites, Software, 3D Motion & AI Ads",
        url: "https://techwebsid.in",
        image: "https://techwebsid.in/opengraph-image",
        description:
          "TechWebSid builds fast Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads directly for brands and businesses worldwide.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "City", name: "Hardoi", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Lucknow", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Kanpur", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Sitapur", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Shahjahanpur", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Kannauj", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
          { "@type": "City", name: "Unnao", containedInPlace: { "@type": "State", name: "Uttar Pradesh, India" } },
        ],
        priceRange: "$$",
        openingHours: "Mo-Sa 09:00-20:00",
        telephone: "+91-8957035412",
        email: "techwebsid@gmail.com",
        founder: {
          "@id": "https://techwebsid.in/#person",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "TechWebSid Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Websites & E-Commerce Development",
                url: "https://techwebsid.in/services/website-development",
                description: "Custom Next.js business websites, landing pages, redesigns, and online stores with technical SEO.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Software & Web App Development",
                url: "https://techwebsid.in/services/custom-software-development",
                description: "Full-stack SaaS MVPs, dashboards, booking portals, real-time WebRTC apps, and AI automations.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "3D Motion Videos & Product Launch Films",
                url: "https://techwebsid.in/services/3d-motion-videos",
                description: "Code-driven 3D animations, launch films, and kinetic reels crafted with Blender, Three.js, and Remotion.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Creative 3D Ads & AI Video Ad Production",
                url: "https://techwebsid.in/services/ai-video-ads",
                description: "Scroll-stopping 3D commercial ads and AI video ad sets for Instagram Reels, Meta, YouTube Shorts, and TikTok.",
              },
            },
          ],
        },
        review: [
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Vineet Srivastava" },
            reviewBody:
              "Siddhartha built our complete digital product catalog for Shree Shyam Sales. With his fast mobile catalog and direct 1-tap WhatsApp ordering, our retail and wholesale buyers can review specifications and send inquiries immediately.",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Astro Aashutosh Divyadarshi" },
            reviewBody:
              "Siddhartha crafted a divine, high-trust website that loads in under a second. Devotees and clients can book consultations directly over WhatsApp with just one click. Over 1,500 people have booked through the platform so far.",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://techwebsid.in/#website",
        url: "https://techwebsid.in",
        name: "TechWebSid",
        alternateName: ["techwebsid", "techwebsid.in", "TechWebSid Studio"],
        description:
          "TechWebSid builds fast Next.js websites, custom software, 3D motion videos, and creative 3D & AI video ads directly for brands and businesses worldwide.",
        inLanguage: "en-US",
        datePublished: "2025-01-01",
        dateModified: "2026-12-26",
        publisher: {
          "@id": "https://techwebsid.in/#organization",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="TechWebSid Insights & Guides"
          href="https://techwebsid.in/feed.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#fafafa] text-[#0f111a] selection:bg-[#6938ef] selection:text-white">
        <TopProgressBar />
        <SmoothScroll>
          {children}
          <AIChatbot />
        </SmoothScroll>
      </body>
    </html>
  );
}
