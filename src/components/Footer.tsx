"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0a0a0a] text-white border-t border-white/10 pt-20 pb-8 z-20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-grid)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/10">

          {/* Brand & Mission (Col 1-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="inline-flex items-center" style={{ textDecoration: "none" }}>
              <span style={{
                fontSize: "1.25rem",
                fontFamily: "var(--font-sans), sans-serif",
                fontWeight: 600,
                color: "#ffffff",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}>
                4cloverlabs
              </span>
            </Link>
            <p className="font-sans text-sm text-neutral-400 leading-relaxed max-w-sm m-0">
              We build AI systems and launch independent ventures. A focused studio process that takes a raw concept to a live, revenue-ready business.
            </p>
          </div>

          {/* Navigation (Col 5-6) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h3 className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest m-0">
              Pages
            </h3>
            <ul className="flex flex-col gap-3 p-0 m-0 list-none">
              <li><Link href="/" className="font-sans text-sm text-neutral-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="font-sans text-sm text-neutral-300 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/portfolio" className="font-sans text-sm text-neutral-300 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/blog" className="font-sans text-sm text-neutral-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="font-sans text-sm text-neutral-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Information (Col 7-9) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest m-0">
              Contact
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-neutral-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-0.5">
                    Email
                  </span>
                  <a
                    href="mailto:founder@4cloverlabs.com"
                    className="font-sans text-sm text-neutral-300 hover:text-white transition-colors break-all"
                  >
                    founder@4cloverlabs.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-neutral-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-0.5">
                    Based In
                  </span>
                  <span className="font-sans text-sm text-neutral-300">
                    Hyderabad, India
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-neutral-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-0.5">
                    Office Hours
                  </span>
                  <span className="font-sans text-sm text-neutral-300 leading-snug">
                    Mon – Fri: 10:00 AM – 7:00 PM IST
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter (Col 10-12) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest m-0">
              Signal
            </h3>
            <p className="font-sans text-sm text-neutral-400 m-0">
              Updates on what we&apos;re building. No spam.
            </p>
            <form className="flex w-full mt-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email"
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-l-lg px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-white text-black px-5 py-2.5 text-sm font-semibold rounded-r-lg hover:bg-neutral-200 transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
          <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
            © {new Date().getFullYear()} 4CLOVERLABS LLP
          </div>

          <div className="flex items-center gap-6">
          </div>
        </div>

      </div>
    </footer>
  );
}
