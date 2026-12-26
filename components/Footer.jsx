"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";

export default function Footer() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Siddhartha", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Client Work", href: "/work" },
    { label: "Insights / Blog", href: "/blog" },
    { label: "Get Free Quote", href: "/contact" },
  ];

  const capabilities = [
    { label: "Websites & E-Commerce", href: "/services/website-development" },
    { label: "Custom Software & Web Apps", href: "/services/custom-software-development" },
    { label: "3D Motion Videos", href: "/services/3d-motion-videos" },
    { label: "Creative 3D & AI Ads", href: "/services/ai-video-ads" },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/techwebsid",
      svg: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/techwebsid",
      svg: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      label: "Twitter / X",
      href: "https://twitter.com/techwebsid",
      svg: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "https://instagram.com/techwebsid",
      svg: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      label: "Behance",
      href: "https://www.behance.net/siddharsrivast38",
      svg: <ExternalLink className="w-3.5 h-3.5" />,
    },
    {
      label: "Crunchbase",
      href: "https://www.crunchbase.com/organization/techwebsid",
      svg: <ExternalLink className="w-3.5 h-3.5" />,
    },
    {
      label: "Clutch",
      href: "https://clutch.co/profile/techwebsid",
      svg: <ExternalLink className="w-3.5 h-3.5" />,
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/918957035412?text=Hi%20Siddharth,%20I'd%20like%20to%20chat%20about%20a%20website%20project.",
      svg: (
        <MessageCircle className="w-4 h-4" />
      ),
    },
  ];

  return (
    <footer className="relative bg-[#080910] text-white border-t border-slate-800 overflow-hidden pt-16 pb-12">
      {/* Background Soft Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Top Pitch Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-14 border-b border-slate-800/80 gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available For New Projects
              </span>
              {currentTime && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 text-slate-300 text-xs font-mono font-medium border border-slate-700">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  India (IST / UTC+5:30): {currentTime}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Ready to grow your business online?
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              prefetch={true}
              className="px-7 py-3.5 rounded-full bg-white text-slate-950 hover:bg-purple-400 hover:text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-lg shadow-white/10"
            >
              Get A Free Quote
            </Link>
            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full border border-slate-700 bg-slate-900/80 hover:bg-purple-600 hover:border-purple-500 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-14 border-b border-slate-800/80 text-sm">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" prefetch={true} className="inline-flex items-center gap-2.5 text-2xl font-black tracking-tight text-white">
              <span className="w-8 h-8 rounded-xl bg-[#090b12] border border-white/15 flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src="/tws-logo.png"
                  alt="TechWebSid Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </span>
              <span>
                TechWeb<span className="text-[#6938ef]">Sid</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              High-performance websites and digital products crafted directly by Siddhartha Srivastava in India. Partnering with ambitious businesses and founders worldwide.
            </p>
            <div className="text-xs text-slate-400 pt-1 font-medium">
              Siddhartha Srivastava • Founder & Lead Engineer
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400">Navigation</div>
            <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} prefetch={true} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Capabilities */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400">What We Build</div>
            <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
              {capabilities.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} prefetch={true} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Direct Channels */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400">Direct Contact</div>
            <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span className="text-slate-400 hover:text-purple-400 transition-colors">
                      {s.svg}
                    </span>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:techwebsid@gmail.com"
                  className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-purple-400" />
                  <span>techwebsid@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>© {new Date().getFullYear()} TechWebSid. Built with care in India • Serving Global Clients.</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <time dateTime="2026-12-26" className="text-slate-400">Updated Dec 26, 2026</time>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="https://www.crunchbase.com/person/siddhartha-srivastava-e296" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">Founder on Crunchbase</a>
            <Link href="/web-developer-hardoi" className="hover:text-slate-300 transition-colors">Uttar Pradesh</Link>
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms</Link>
            <Link href="/feed.xml" className="hover:text-slate-300 transition-colors">RSS</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
