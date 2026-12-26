"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Code2, 
  Palette, 
  Rocket, 
  Check, 
  ArrowUpRight, 
  Layers, 
} from "lucide-react";

export default function ServicesClient() {
  const serviceDetails = [
    {
      id: "01",
      href: "/services/website-development",
      title: "Websites, Landing Pages & E-Commerce Stores",
      tagline: "Ultra-fast Next.js websites built to rank on Google and turn visitors into inquiries.",
      desc: "We design and build custom business websites, high-converting landing pages, and mobile-first online stores from scratch. No bloated themes or fragile page builders — clean engineering optimized for sub-second loading and technical SEO.",
      icon: Code2,
      deliverables: [
        "Custom responsive UI designed for phone, tablet, and desktop",
        "Next.js App Router codebase with sub-second edge delivery",
        "E-commerce catalog with Stripe, card, and UPI checkout flows",
        "1-click WhatsApp, phone, and inquiry lead capture setup",
        "Technical SEO metadata, sitemap, robots, and JSON-LD schema",
      ],
      tags: ["Next.js", "E-Commerce", "Tailwind CSS", "Technical SEO", "Speed Optimization"],
    },
    {
      id: "02",
      href: "/services/custom-software-development",
      title: "Custom Software, SaaS Platforms & Web Apps",
      tagline: "Full-stack software engineered around your exact business workflow.",
      desc: "When off-the-shelf tools hold you back, TechWebSid builds custom web software, SaaS MVPs, booking portals, dashboards, real-time WebRTC apps, and OpenAI/Gemini AI automations with clean, documented source code.",
      icon: Layers,
      deliverables: [
        "System architecture, database schema, and API design",
        "Full-stack Next.js / React / Node.js implementation",
        "Authentication, role-based access, and secure API endpoints",
        "Database integration (PostgreSQL / Supabase / Redis)",
        "AI API pipelines, webhooks, WhatsApp & CRM automations",
      ],
      tags: ["Custom Software", "SaaS MVP", "PostgreSQL", "WebRTC", "AI API Pipelines"],
    },
    {
      id: "03",
      href: "/services/3d-motion-videos",
      title: "3D Motion Videos & Product Launch Films",
      tagline: "Code-driven 3D animations and kinetic reels crafted for sharp modern brands.",
      desc: "Stand out with bespoke 3D product animations, launch films, brand explainers, and vertical reels built using Blender, Three.js, WebGL, and Remotion — with custom lighting, camera pacing, and synced sound design.",
      icon: Palette,
      deliverables: [
        "Creative concept, script pacing, and storyboard direction",
        "3D product modeling, lighting, materials, and camera choreography",
        "Kinetic typography and motion-graphics sequences",
        "Synced sound effects and audio pacing",
        "Masters exported in 9:16 Reels/Shorts and 16:9 widescreen",
      ],
      tags: ["3D Motion Videos", "Blender", "Three.js", "Remotion", "WebGL"],
    },
    {
      id: "04",
      href: "/services/ai-video-ads",
      title: "Creative 3D Ads, AI Video Ads & Growth SEO",
      tagline: "Scroll-stopping paid-social ad creatives and search visibility that drive leads.",
      desc: "We produce creative 3D commercial ads (like our Monster Energy 3D concept ad) and AI video ad sets tailored for Instagram Reels, Meta, YouTube Shorts, and TikTok — paired with technical SEO so customers find you organically too.",
      icon: Rocket,
      deliverables: [
        "Hook-first ad scripting designed to stop scrolling in 2 seconds",
        "3D commercial visuals and AI-assisted cinematic ad scenes",
        "Multi-hook A/B variations for Meta, YouTube, and TikTok testing",
        "Captioned, sound-designed exports in 9:16, 4:5, and 16:9 formats",
        "Comprehensive technical SEO audit and structured schema setup",
      ],
      tags: ["Creative 3D Ads", "AI Video Ads", "Reels & Shorts", "Meta Ads", "Technical SEO"],
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      name: "Discover & Scope",
      desc: "Direct interview with Siddhartha to dissect your business objectives, competitor landscape, and technical specifications.",
    },
    {
      step: "02",
      name: "Architect & Wireframe",
      desc: "System structure, database schema, and conversion wireframes designed before a single line of code is committed.",
    },
    {
      step: "03",
      name: "Engineered Sprint",
      desc: "Rapid, agile Next.js development with cinematic micro-interactions, responsive design, and daily code commits.",
    },
    {
      step: "04",
      name: "Performance Tuning",
      desc: "Rigorous GPU optimization, Lighthouse Core Web Vitals auditing, and security hardening.",
    },
    {
      step: "05",
      name: "Deploy & IP Handoff",
      desc: "Live launch to global edge infrastructure, complete repository transfer, and 30-day post-launch warranty.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 sm:pt-48 pb-20 flex flex-col items-center">
        {/* Soft Ambient Mesh */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-purple-200/50 via-violet-100/30 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-sky-100/40 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center relative z-10">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-purple-200 text-[#6938ef] text-xs font-black uppercase tracking-widest mb-6 shadow-sm"
          >
            Capabilities & Deliverables
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-950 leading-[1.04]"
          >
            Capabilities Designed To <br />
            <span className="text-[#6938ef]">Outclass The Competition.</span>
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Websites, e-commerce stores, custom software, 3D motion videos, and creative 3D & AI ads — every capability at TechWebSid is built directly for speed, visual impact, and real conversions.
          </motion.p>
        </div>
      </section>

      {/* Services Detailed Breakdown */}
      <section className="relative py-12 max-w-7xl mx-auto px-6 sm:px-10 z-10">
        <div className="space-y-12">
          {serviceDetails.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="group relative rounded-3xl p-8 sm:p-14 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(105,56,239,0.08)] hover:border-purple-300 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  
                  {/* Left Column: Index & Meta */}
                  <div className="lg:col-span-4 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl font-black text-purple-600">
                          {svc.id}
                        </span>
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#6938ef] flex items-center justify-center border border-purple-100 shadow-sm">
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-snug">
                        {svc.title}
                      </h2>
                      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#6938ef]">
                        {svc.tagline}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {svc.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Description & Deliverables */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {svc.desc}
                    </p>

                    <div className="rounded-2xl p-6 sm:p-7 bg-[#fafafa] border border-slate-200/80 space-y-3">
                      <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Tangible Production Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {svc.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium">
                            <Check className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <Link
                        href={svc.href || "/contact"}
                        prefetch={true}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111319] text-white hover:bg-[#6938ef] font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
                      >
                        <span>Explore {svc.title.split(" ")[0]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5-Step Sprint Workflow */}
      <section className="relative py-28 sm:py-36 bg-[#0e1019] text-white border-t border-slate-800 mt-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-black uppercase tracking-widest text-purple-400 mb-3 inline-block">
              Battle-Tested Pipeline
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              The 5-Step Agile Sprint Methodology
            </h2>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              How we take your product from raw idea to sub-second production deployment in weeks, not quarters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {workflowSteps.map((w) => (
              <div
                key={w.step}
                className="p-6 rounded-2xl bg-[#161826] border border-slate-800 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black text-purple-400 mb-4 block">
                    {w.step}
                  </span>
                  <h3 className="text-base font-extrabold text-white mb-2">
                    {w.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {w.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Row */}
          <div className="mt-16 text-center">
            <Link
              href="/contact"
              prefetch={true}
              className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-white text-slate-950 hover:bg-purple-400 hover:text-slate-950 font-bold text-sm uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-xl"
            >
              <span>Book Your Sprint Slot</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
