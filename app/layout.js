import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AIChatbot from "@/components/AIChatbot";
import TopProgressBar from "@/components/TopProgressBar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://techwebsid.in"),
  applicationName: "TechWebSid",
  title: {
    default: "TechWebSid — Web Design & Full-Stack Development Studio | India",
    template: "%s | TechWebSid",
  },
  description:
    "TechWebSid is a boutique web design and full-stack development studio founded by Siddharth Srivastava in Lucknow, India. We build lightning-fast Next.js websites, online stores, and custom web platforms for businesses worldwide.",
  keywords: [
    "techwebsid",
    "TechWebSid",
    "techwebsid.in",
    "TechWebSid Studio",
    "Siddharth Srivastava",
    "Siddharth Srivastava Web Developer",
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
  authors: [{ name: "Siddharth Srivastava", url: "https://techwebsid.in/about" }],
  creator: "Siddharth Srivastava",
  publisher: "TechWebSid",
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "TechWebSid — High-Performance Web Design & Engineering Studio",
    description:
      "Modern, ultra-fast business websites, e-commerce stores, and custom web platforms built directly by Siddharth Srivastava at TechWebSid for clients worldwide.",
    url: "https://techwebsid.in",
    siteName: "TechWebSid",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TechWebSid — Web Design & Full-Stack Development Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechWebSid — Web Design & Full-Stack Development Studio",
    description:
      "High-converting Next.js websites, online stores, and digital products engineered directly by Siddharth Srivastava at TechWebSid.",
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
        name: "Siddharth Srivastava",
        url: "https://techwebsid.in/about",
        jobTitle: "Founder & Principal Full-Stack Engineer",
        worksFor: {
          "@id": "https://techwebsid.in/#organization",
        },
        knowsAbout: [
          "Next.js",
          "React",
          "Full-Stack Web Development",
          "Technical SEO",
          "E-Commerce Architecture",
          "UI/UX Design",
        ],
        sameAs: [
          "https://www.linkedin.com/in/techwebsid",
          "https://github.com/techwebsid",
          "https://twitter.com/techwebsid",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://techwebsid.in/#organization",
        name: "TechWebSid",
        alternateName: ["techwebsid", "techwebsid.in", "TechWebSid Digital Studio"],
        url: "https://techwebsid.in",
        description:
          "Boutique web design and full-stack Next.js development studio founded by Siddharth Srivastava in India, working directly with international clients in the United States, UK, Canada, Australia, and UAE.",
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
          url: "https://techwebsid.in/logo.png",
          width: 1024,
          height: 1024,
        },
        founder: {
          "@id": "https://techwebsid.in/#person",
        },
        sameAs: [
          "https://www.linkedin.com/in/techwebsid",
          "https://github.com/techwebsid",
          "https://twitter.com/techwebsid",
          "https://instagram.com/techwebsid",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://techwebsid.in/#service",
        name: "TechWebSid — Web Design & Development Studio",
        url: "https://techwebsid.in",
        image: "https://techwebsid.in/opengraph-image",
        description:
          "Custom business websites, e-commerce stores, SaaS platforms, and technical SEO engineered with Next.js by Siddharth Srivastava.",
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
          name: "TechWebSid Web Engineering Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Bespoke Next.js Website & SaaS Development",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-Commerce & Commercial Catalog Platforms",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Speed Optimization & Technical SEO",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://techwebsid.in/#website",
        url: "https://techwebsid.in",
        name: "TechWebSid",
        alternateName: ["techwebsid", "techwebsid.in", "TechWebSid Studio"],
        description:
          "Official website of TechWebSid — web design and full-stack development studio by Siddharth Srivastava.",
        inLanguage: "en-US",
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
