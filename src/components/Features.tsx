"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Features() {
  const cards = [
    {
      title: "Venture Building",
      description:
        "We conceive, build, and operate AI businesses — fully owned and internal, from validation to launch.",
      ctaLabel: "Explore Ventures",
      ctaHref: "/portfolio",
    },
    {
      title: "AI Development",
      description:
        "We engineer AI products built for real-world impact — custom agents, workflow automation, and LLM integration.",
      ctaLabel: "See Our Process",
      ctaHref: "/#process",
    },
    {
      title: "Shared Infrastructure",
      description:
        "One foundation across every venture — cloud native, security by design, and scalable data for faster scale.",
      ctaLabel: "Start Building",
      ctaHref: "/contact",
    },
  ];

  return (
    <section id="capabilities" className="relative w-full py-24 z-20">
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="flex flex-col items-start text-left mb-12 md:mb-14"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
            className="font-mono text-xs font-semibold text-[#003D2C] tracking-widest mb-3"
          >
            [ WHAT WE DO ]
          </motion.span>
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="text-[clamp(2rem,4vw,3.25rem)] font-medium text-neutral-900 leading-[1.08] tracking-tight mb-4 max-w-3xl"
          >
            Everything you need to build what&apos;s next.
          </motion.h2>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="font-sans text-base md:text-lg text-neutral-600 font-normal max-w-2xl leading-relaxed"
          >
            Venture creation, product engineering, and intelligent automation.
            All operating under one roof.
          </motion.p>
        </motion.div>

        {/* 3-Column Reference Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
              className="group relative overflow-hidden flex flex-col justify-between bg-[#FAF9F6] border border-b-0 border-neutral-200/70 p-8 md:p-10 pb-10 md:pb-12 min-h-[390px] md:min-h-[420px] transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Left-to-right hover fill */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[#003D2C] transition-all duration-300 ease-out z-0" />

              {/* Static 10px bottom accent bar */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[10px] bg-[#003D2C] z-0" />

              {/* Top: Clean Title */}
              <h3 className="relative z-10 text-[1.75rem] md:text-[2rem] font-medium text-[#1a1a1a] group-hover:text-white tracking-tight leading-tight transition-colors duration-300">
                {card.title}
              </h3>

              {/* Bottom: Description & CTA Button */}
              <div className="relative z-10 mt-auto pt-24 flex flex-col items-start gap-6">
                <p className="font-sans text-[17px] md:text-[18px] text-neutral-700 group-hover:text-white/90 leading-relaxed m-0 md:min-h-[3.5rem] transition-colors duration-300">
                  {card.description}
                </p>
                <Link
                  href={card.ctaHref}
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-[#222222] text-white text-sm font-medium rounded-md transition-colors duration-200 hover:bg-black"
                >
                  {card.ctaLabel}
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
