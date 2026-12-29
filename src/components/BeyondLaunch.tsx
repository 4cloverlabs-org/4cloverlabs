"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BeyondLaunch() {
  const cards = [
    {
      title: "Independent\nVentures",
      description:
        "Every product is built to stand on its own — dedicated domain, brand identity, and full-stack AI infrastructure engineered for long-term ownership.",
      href: "/portfolio",
    },
    {
      title: "AI-Native\nOperations",
      description:
        "Custom agents, automated workflows, and real-time telemetry power every venture from day one — keeping teams lean and execution fast.",
      href: "/about",
    },
    {
      title: "Compounding\nScale",
      description:
        "Shared engineering, distribution playbooks, and unified cloud infrastructure let each new venture launch faster and scale with less friction.",
      href: "/contact",
    },
  ];

  return (
    <section className="relative w-full z-20">
      {/* Top Header on Crunch Background */}
      <div className="w-full px-6 md:px-12 lg:px-16 pt-20 pb-12 md:pt-24 md:pb-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="w-full"
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
            className="font-sans text-base md:text-lg text-neutral-700 font-normal mb-3"
          >
            Built-in studio systems to scale after launch
          </motion.p>
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="text-[clamp(1.35rem,2.1vw,2rem)] font-medium text-[#1a1a1a] leading-[1.2] tracking-tight m-0"
          >
            4CloverLabs doesn&apos;t stop when a product ships. We operate,
            <br className="hidden lg:block" /> scale, and compound every venture
            from within our studio.
          </motion.h2>
        </motion.div>
      </div>

      {/* Full-Width Blurred Hero Image Banner with Crunch Texture & 3 Cards */}
      <div className="relative w-full overflow-hidden py-14 md:py-20 px-6 md:px-12 lg:px-16 bg-[#18241e]">
        {/* Softened / Blurred & Deepened Hero Background Image */}
        <div
          className="pointer-events-none absolute inset-0 bg-[url('/bg_hero.png')] bg-cover bg-center scale-110 blur-xl brightness-[0.55] contrast-125 saturate-150"
        />
        {/* Rich #003D2C & Moody Vignette Depth */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(0, 61, 44, 0.55) 0%, rgba(15, 22, 18, 0.35) 50%, rgba(0, 61, 44, 0.55) 100%)",
          }}
        />
        {/* Tactile Crunch Grain Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45 mix-blend-overlay"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        />

        {/* 3 Floating Off-White Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="relative z-10 w-full max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: "easeOut" },
                },
              }}
            >
              <Link
                href={card.href}
                className="group flex flex-col justify-between bg-[#FAF9F6] p-9 md:p-11 min-h-[380px] md:min-h-[420px] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl no-underline"
              >
                <h3 className="text-[1.75rem] md:text-[2.15rem] font-medium text-[#1a1a1a] leading-[1.15] tracking-tight whitespace-pre-line m-0">
                  {card.title}
                </h3>

                <p className="font-sans text-[17px] md:text-[19px] text-neutral-700 leading-relaxed my-8">
                  {card.description}
                </p>

                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1a1a1a] text-white group-hover:bg-[#003D2C] transition-colors duration-200">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
