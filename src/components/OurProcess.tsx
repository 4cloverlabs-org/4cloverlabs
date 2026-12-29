"use client";
import React from "react";
import { motion } from "framer-motion";

const processSteps = [
  {
    id: "step-1",
    title: "Identify the Opportunity",
    desc: "We scan market gaps at the intersection of AI, automation, and emerging tech - then pressure-test the concept against our portfolio, resources, and long term thesis.",
  },
  {
    id: "step-2",
    title: "Define the Venture",
    desc: "We scope the product, name the business, and lock the go-to-market angle. Brand, architecture, and first-sprint priorities get defined before a single line of code is written.",
  },
  {
    id: "step-3",
    title: "Build the MVP",
    desc: "Our internal engineering team ships a working product - real infrastructure, real UI, and direct AI integrations. Everything is engineered for scalability from day one.",
  },
  {
    id: "step-4",
    title: "Launch & Scale",
    desc: "The venture goes live as an independent business with its own identity, domain, and market presence - backed by 4CloverLabs' robust core infrastructure.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative w-full z-20">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Panel: Solid #003D2C Editorial Block with Grunge Texture */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden lg:col-span-6 bg-[#003D2C] text-white px-8 pt-16 pb-20 md:px-14 md:pt-20 md:pb-24 lg:px-20 lg:pt-24 lg:pb-28 flex flex-col justify-center"
        >
          {/* Tactile Grunge / Crunch Texture Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
            style={{
              backgroundImage: "url('/crunch-bg.webp')",
              backgroundRepeat: "repeat",
              backgroundSize: "600px 600px",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-20 mix-blend-soft-light"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
            }}
          />

          <div className="relative z-10 w-full max-w-2xl">
            <span className="font-mono text-sm font-semibold text-white/80 tracking-widest mb-6 block">
              [ OUR PROCESS ]
            </span>

            <h2 className="text-[clamp(2.85rem,5.2vw,5.25rem)] font-medium text-white leading-[0.98] tracking-[-0.03em] mb-8">
              A simple process built for complex systems.
            </h2>

            <p className="font-sans text-xl md:text-[1.4rem] text-white/85 font-normal leading-relaxed m-0">
              A focused studio process that takes a raw concept to a live,
              revenue-ready venture through structured development steps.
            </p>
          </div>
        </motion.div>

        {/* Right Panel: Clean Divided Steps on Crunch Background */}
        <div className="lg:col-span-6 px-6 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20 flex flex-col justify-center">
          <div className="w-full divide-y divide-neutral-900/25">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className="group py-7 md:py-8 first:pt-0 last:pb-0 cursor-default"
              >
                <div className="inline-flex items-center gap-3.5 mb-3">
                  <h3 className="text-2xl md:text-[2rem] font-medium text-[#1a1a1a] group-hover:text-[#003D2C] tracking-tight leading-none transition-colors duration-200 m-0">
                    {step.title}
                  </h3>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border-[1.5px] border-[#1a1a1a] group-hover:border-[#003D2C] group-hover:bg-[#003D2C] group-hover:text-white group-hover:translate-x-1 text-[#1a1a1a] transition-all duration-200 shrink-0 translate-y-[-1px]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>

                <p className="font-sans text-base md:text-[1.125rem] text-neutral-700 leading-relaxed max-w-2xl m-0">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
