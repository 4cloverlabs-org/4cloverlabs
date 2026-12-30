"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Link2 } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";

interface SectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
}

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("tldr");

  const rawParagraphs = post.body.split("\n\n").filter(Boolean);

  // Build clean numbered sections from the post body so every article
  // gets an editorial Table of Contents matching the reference layout.
  const sectionTitles = [
    "The Core Challenge",
    "System Architecture",
    "Key Takeaways",
  ];

  const sections: SectionItem[] = [];
  if (rawParagraphs.length <= 2) {
    sections.push({
      id: "section-1",
      heading: `1. ${sectionTitles[0]}`,
      paragraphs: rawParagraphs,
    });
  } else {
    const chunkSize = Math.ceil(rawParagraphs.length / 3);
    for (let i = 0; i < 3; i++) {
      const slice = rawParagraphs.slice(i * chunkSize, (i + 1) * chunkSize);
      if (slice.length > 0) {
        sections.push({
          id: `section-${i + 1}`,
          heading: `${i + 1}. ${sectionTitles[i]}`,
          paragraphs: slice,
        });
      }
    }
  }

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const shareUrl =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : "";
  const shareTitle = encodeURIComponent(post.title);

  // Format tag cleanly
  const formattedTag =
    post.tag === "AI AGENTS"
      ? "AI Agents"
      : post.tag.replace(
          /\w\S*/g,
          (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        );

  // Format title cleanly without forced ALL CAPS shouting
  const formattedTitle =
    post.title === post.title.toUpperCase()
      ? post.title.replace(
          /\w\S*/g,
          (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
      : post.title;

  return (
    <div
      className="min-h-screen bg-[#ECEBE9] text-[#1a1a1a] overflow-x-hidden selection:bg-[#003D2C] selection:text-white"
      style={{
        backgroundImage: "url('/crunch-bg.webp')",
        backgroundRepeat: "repeat",
        backgroundSize: "600px 600px",
      }}
    >
      {/* ── TOP SPLIT HERO ─────────────────────────────────────── */}
      <section className="w-full pt-12 pb-12 md:pt-16 md:pb-16 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Category, Title, Author, Listen & Share */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="inline-block px-3 py-1 bg-[#DDDCD7] text-neutral-800 text-xs font-medium rounded-sm mb-5">
              {formattedTag}
            </span>

            <h1 className="text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold text-[#1a1a1a] leading-[1.08] tracking-tight mb-7 m-0">
              {formattedTitle}
            </h1>

            {/* Author & Published Date */}
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-11 h-11 rounded-sm overflow-hidden bg-[#003D2C] shrink-0">
                <img
                  src="/White%20abstract%20logo%20on%20dark%20green.png"
                  alt="4CloverLabs Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#1a1a1a]">
                  4CloverLabs Team
                </span>
                <span className="text-xs text-neutral-600">
                  Published {post.date} · {post.readTime}
                </span>
              </div>
            </div>

            {/* Share Row */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 text-xs text-neutral-600">
                <span>Share on</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="text-[#1a1a1a] hover:text-[#003D2C] transition-colors font-bold text-sm no-underline"
                >
                  in
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="text-[#1a1a1a] hover:text-[#003D2C] transition-colors font-bold text-sm no-underline"
                >
                  𝕏
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy link"
                  className="inline-flex items-center text-[#1a1a1a] hover:text-[#003D2C] bg-transparent border-0 p-0 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#003D2C]" />
                  ) : (
                    <Link2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: 16:10 Crisp Cover Image */}
          <div className="lg:col-span-6">
            <div className="w-full aspect-[16/10] overflow-hidden bg-neutral-200 relative">
              <Image
                src={post.img}
                alt={post.title}
                width={1000}
                height={625}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN ARTICLE BODY & STICKY SIDEBAR ─────────────────── */}
      <section className="w-full pb-24 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Sidebar: Contents + Studio CTA Card */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-4">
            {/* Table of Contents */}
            <div className="bg-[#E3E2DD] p-6">
              <span className="block text-xs text-neutral-600 font-medium mb-4">
                Contents
              </span>
              <nav className="flex flex-col gap-3">
                <a
                  href="#tldr"
                  onClick={() => setActiveSection("tldr")}
                  className={`flex items-center gap-2.5 text-sm no-underline transition-colors ${
                    activeSection === "tldr"
                      ? "text-[#1a1a1a] font-bold"
                      : "text-neutral-600 hover:text-[#003D2C]"
                  }`}
                >
                  <span
                    className={`w-3 h-[2px] shrink-0 ${
                      activeSection === "tldr"
                        ? "bg-[#003D2C]"
                        : "bg-neutral-400"
                    }`}
                  />
                  <span>TL;DR</span>
                </a>
                {sections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={() => setActiveSection(sec.id)}
                      className={`flex items-center gap-2.5 text-sm no-underline transition-colors ${
                        isActive
                          ? "text-[#1a1a1a] font-bold"
                          : "text-neutral-600 hover:text-[#003D2C]"
                      }`}
                    >
                      <span
                        className={`w-3 h-[2px] shrink-0 ${
                          isActive ? "bg-[#003D2C]" : "bg-neutral-400"
                        }`}
                      />
                      <span>{sec.heading}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Studio CTA Card (#003D2C) */}
            <div className="relative overflow-hidden bg-[#003D2C] p-6 text-white">
              <div
                className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage: "url('/crunch-bg.webp')",
                  backgroundRepeat: "repeat",
                  backgroundSize: "600px 600px",
                }}
              />
              <div className="relative z-10">
                <p className="text-lg font-bold leading-snug mb-5 m-0">
                  Stop sitting on ideas.
                  <br />
                  Start building.
                </p>
                <Link
                  href="/contact"
                  className="block w-full py-2.5 bg-white text-[#1a1a1a] hover:bg-neutral-100 text-sm font-medium text-center rounded-sm transition-colors no-underline"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Article Body */}
          <article className="lg:col-span-8 lg:col-start-5">
            <p className="text-sm text-neutral-600 mb-8 m-0">
              By 4CloverLabs Team
            </p>

            {/* TL;DR Block */}
            <div id="tldr" className="scroll-mt-28 mb-12">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-[#003D2C] text-white font-mono text-xs font-bold rounded-[2px]">
                  [ ]
                </span>
                <h2 className="text-2xl md:text-[1.75rem] font-bold text-[#1a1a1a] tracking-tight m-0">
                  TL;DR
                </h2>
              </div>

              <p className="text-base md:text-[17px] text-neutral-800 leading-[1.7] mb-6">
                {post.excerpt}
              </p>

              <ul className="flex flex-col gap-3 p-0 m-0 list-none">
                {sections.map((sec) => (
                  <li
                    key={sec.id}
                    className="flex items-start gap-3 text-[15px] md:text-base text-neutral-800 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 bg-[#003D2C] shrink-0 mt-2.5" />
                    <span>{sec.paragraphs[0]?.split(".")[0]}.</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Numbered Sections */}
            <div className="flex flex-col gap-12">
              {sections.map((sec) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-28">
                  <h2 className="text-2xl md:text-[1.85rem] font-bold text-[#1a1a1a] tracking-tight leading-snug mb-5">
                    {sec.heading}
                  </h2>
                  <div className="flex flex-col gap-5">
                    {sec.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base md:text-[17px] text-neutral-800 leading-[1.75] m-0"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Back to all posts */}
            <div className="mt-16 pt-8 border-t border-neutral-900/20">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#003D2C] hover:underline no-underline"
              >
                ← Back to all posts
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
