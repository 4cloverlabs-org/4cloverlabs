"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import AsciiWaveBackground from "./AsciiWaveBackground";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#004D38] to-[#003D2C] py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center z-20"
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
          className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold text-white leading-[1.06] tracking-tight mb-6 m-0"
        >
          Stop sitting on ideas.
          <br />
          Start building.
        </motion.h2>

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
          className="font-sans text-base md:text-lg text-white/85 font-normal leading-relaxed max-w-xl mb-8 m-0"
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
            <span className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full border-2 border-white text-white group-hover:bg-white group-hover:text-[#003D2C] transition-all duration-200 shrink-0 translate-y-[1px]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-none border-b-[3px] border-white pb-1.5 group-hover:text-white/90 transition-colors">
              Get Started
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
