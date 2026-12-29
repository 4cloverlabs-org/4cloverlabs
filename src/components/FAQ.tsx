"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is 4CloverLabs?",
    answers: [
      "4CloverLabs is an AI systems and venture studio based in Hyderabad, India. We identify high-potential market gaps, engineer AI-native products from the ground up, and launch them as independent, revenue-ready businesses.",
      "Unlike traditional agencies, every venture is conceived, built, and operated internally using our shared engineering, automation, and AI infrastructure.",
    ],
  },
  {
    question: "Do you build software or AI systems for external clients?",
    answers: [
      "No. 4CloverLabs operates as an independent venture studio rather than a client services agency. Our engineering, product, and automation teams focus exclusively on building, launching, and scaling our own internal AI businesses.",
    ],
  },
  {
    question: "What ventures has 4CloverLabs built?",
    answers: [
      "Our studio has launched and operates independent ventures including LINKSMEET (AI-powered cold email and outreach automation), EXPANTRA, and ANCLONE, alongside ongoing internal systems in custom AI agents and workflow automation.",
    ],
  },
  {
    question: "How does your studio process work?",
    answers: [
      "Every venture moves through four structured stages: Identify the Opportunity (market gap & thesis validation), Define the Venture (brand, architecture, and first-sprint priorities), Build the MVP (production infrastructure, UI, and AI integrations), and Launch & Scale as an independent business.",
    ],
  },
  {
    question: "What is Shared Infrastructure at 4CloverLabs?",
    answers: [
      "Shared Infrastructure is the single technical foundation across every venture — combining cloud-native architecture, security by design, scalable data pipelines, and reusable LLM/agent tooling so each new product launches faster and scales with less friction.",
    ],
  },
  {
    question: "How can I collaborate or get in touch with 4CloverLabs?",
    answers: [
      "Whether you're exploring a venture collaboration, partnership, or want to discuss what we're building, reach out through our Contact page or email us directly at founder@4cloverlabs.com (Mon–Fri, 10:00 AM – 7:00 PM IST).",
    ],
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative w-full py-20 md:py-28 z-20">
      <div className="w-full px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <h2 className="text-[clamp(2.25rem,4vw,3.5rem)] font-medium text-[#1a1a1a] leading-[1.05] tracking-tight m-0">
              Frequently
              <br />
              asked questions
            </h2>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 border-t border-neutral-900/20">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="border-b border-neutral-900/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="group w-full py-6 md:py-7 flex items-center justify-between gap-6 text-left cursor-pointer bg-transparent border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003D2C]/30 rounded-sm"
                  >
                    <span
                      className={`text-lg md:text-[1.35rem] font-medium tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? "text-[#003D2C]"
                          : "text-[#1a1a1a] group-hover:text-[#003D2C]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full border-[1.5px] shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "border-[#003D2C] bg-[#003D2C] text-white"
                          : "border-[#1a1a1a] text-[#1a1a1a] group-hover:border-[#003D2C] group-hover:text-[#003D2C]"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      >
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pr-12 flex flex-col gap-4">
                          {faq.answers.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className="font-sans text-[15px] md:text-base text-neutral-700 leading-relaxed m-0"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
