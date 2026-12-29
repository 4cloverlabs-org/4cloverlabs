"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import AsciiWaveBackground from "./AsciiWaveBackground";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#004D38] to-[#003D2C] py-20 md:py-28 px-6 flex flex-col items-center justify-center text-center z-20"
    >
      {/* Animated ASCII wave background */}
      <AsciiWaveBackground />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.7,
              ease: "easeOut",
              staggerChildren: 0.08,
              delayChildren: 0.1,
            },
          },
        }}
        className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center"
      >
        {/* 2-Line Display Headline */}
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: "easeOut" },
            },
          }}
          className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium text-white leading-[1.03] tracking-tight mb-10 m-0"
        >
          Stop sitting on ideas.
          <br />
          Start building.
        </motion.h2>

        {/* Studio & Venture Collage Strip: LINKSMEET, ANCLONE, EXPANTRA */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.97 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { duration: 0.6, ease: "easeOut" },
            },
          }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-10"
        >
          {/* ANCLONE Landing Page */}
          <div className="relative w-40 h-26 md:w-56 md:h-36 overflow-hidden bg-white/10 shadow-xl">
            <img
              src="/business/anclone-hero.png"
              alt="ANCLONE Landing Page"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* ANCLONE Logo */}
          <div className="relative w-14 h-14 md:w-20 md:h-20 bg-white flex items-center justify-center p-3 shadow-xl">
            <img
              src="/Anclone.png"
              alt="ANCLONE Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* LINKSMEET Landing Page */}
          <div className="relative w-40 h-26 md:w-56 md:h-36 overflow-hidden bg-white/10 shadow-xl">
            <img
              src="/business/linksmeet.jpg"
              alt="LINKSMEET Landing Page"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* LINKSMEET Logo */}
          <div className="relative w-14 h-14 md:w-20 md:h-20 bg-white flex items-center justify-center p-3 shadow-xl">
            <img
              src="/linksmeet.png"
              alt="LINKSMEET Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* EXPANTRA Landing Page */}
          <div className="relative w-40 h-26 md:w-56 md:h-36 overflow-hidden bg-white/10 shadow-xl">
            <img
              src="/business/expantra.png"
              alt="EXPANTRA Landing Page"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* EXPANTRA Logo */}
          <div className="relative w-14 h-14 md:w-20 md:h-20 bg-white flex items-center justify-center p-2.5 shadow-xl">
            <img
              src="/logo-mail.jpg"
              alt="EXPANTRA Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: "easeOut" },
            },
          }}
          className="font-sans text-base md:text-lg text-white/85 font-normal leading-relaxed max-w-xl mb-10 m-0"
        >
          If you have a bold idea, we have the engineering team, the shared
          tools, and the drive to build it.
        </motion.p>

        {/* Large Underlined CTA Link with Circular Arrow */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: "easeOut" },
            },
          }}
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 text-white no-underline"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white text-white group-hover:bg-white group-hover:text-[#003D2C] transition-all duration-200 shrink-0">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="text-[clamp(2rem,4vw,3.5rem)] font-medium tracking-tight leading-none border-b-[3px] border-white pb-1 group-hover:text-white/90 transition-colors">
              Get Started
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
