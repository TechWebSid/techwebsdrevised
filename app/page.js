import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustMetricsBar from "@/components/TrustMetricsBar";
import ServicesSection from "@/components/ServicesSection";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import TheGapComparison from "@/components/TheGapComparison";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingAndModels from "@/components/PricingAndModels";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "TechWebSid — Web Design & Full-Stack Development Studio | India",
  description:
    "TechWebSid by Siddharth Srivastava builds lightning-fast Next.js websites, e-commerce stores, and custom web platforms that rank on Google and turn visitors into paying clients.",
  alternates: {
    canonical: "https://techwebsid.in",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you work with international clients outside India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, absolutely! TechWebSid regularly partners with founders, businesses, and agencies across the United States, UK, Europe, Australia, UAE, and Canada via WhatsApp, Slack, and Google Meet.",
      },
    },
    {
      "@type": "Question",
      name: "How fast will my website be completed and launched?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most business websites are designed, built, and launched in 2 to 3 weeks. Online stores and custom booking platforms typically take 3 to 5 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Do I own my website completely, or are there hidden monthly agency fees?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You own 100% of your website, your domain name, and all your content. There are zero hidden monthly retainers or lock-ins.",
      },
    },
    {
      "@type": "Question",
      name: "Will my website load fast on mobile phones and rank on Google?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, guaranteed. We build mobile-first for sub-second loading globally and configure Google SEO metadata and structured schema markup so customers can discover you easily.",
      },
    },
    {
      "@type": "Question",
      name: "Who will I be talking to during the project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You communicate 100% directly with Siddharth Srivastava, founder and principal engineer at TechWebSid, via WhatsApp, Slack, phone calls, or Google Meet.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <HeroSection />
      <TrustMetricsBar />
      <ServicesSection />
      <ArchitectureFlow />
      <TheGapComparison />
      <CaseStudiesSection />
      <TestimonialsSection />
      <PricingAndModels />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
