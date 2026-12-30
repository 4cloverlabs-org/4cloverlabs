"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { FEATURED_POST, GRID_POSTS } from "@/data/blog-posts";
import { DashedBorderWrapper } from "@/components/DashedBorder";

/* ─── PAGE ───────────────────────────────────────────────── */

export default function Blog() {
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    if (isSearchOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen]);

  const allPosts = useMemo(() => [FEATURED_POST, ...GRID_POSTS], []);
  const categories = useMemo(
    () => ["ALL", ...Array.from(new Set(allPosts.map((p) => p.tag)))],
    [allPosts]
  );

  const displayedPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPosts.filter((post) => {
      const matchesTag = selectedTag === "ALL" || post.tag === selectedTag;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tag.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [allPosts, searchQuery, selectedTag]);

  return (
    <div
      className="min-h-screen bg-[#ECEBE9] overflow-x-hidden selection:bg-[#003D2C] selection:text-white"
      style={{
        backgroundImage: "url('/crunch-bg.webp')",
        backgroundRepeat: "repeat",
        backgroundSize: "600px 600px",
      }}
    >
      <Header />

      <DashedBorderWrapper bgColor="transparent">
        {/* ── HERO ───────────────────────────────────────────────── */}
        <section className="pt-10 pb-6 px-6 lg:px-16 overflow-hidden relative">
          <div className="max-w-7xl mx-auto relative z-10">
            <h1 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter leading-[0.95] uppercase text-[#111111] m-0">
              The Latest, from 4CloverLabs
            </h1>
          </div>
        </section>

        {/* ── POST GRID & CATEGORY SIDEBAR ───────────────────────── */}
        <section className="px-6 lg:px-16 pb-32 bg-transparent relative">
          <div className="max-w-7xl mx-auto relative z-10 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sidebar: Search Pill + Explore by Category */}
              <aside className="lg:col-span-3 lg:sticky lg:top-28">
                {/* Compact Search Trigger Pill */}
                <div className="flex flex-wrap items-center gap-2 mb-8">
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(true)}
                    className="w-full inline-flex items-center justify-start gap-2.5 px-5 py-2.5 bg-[#FAF9F6] hover:bg-white text-[#1a1a1a] text-base font-medium rounded-lg border-0 focus:outline-none transition-colors cursor-pointer"
                  >
                    <Search className="w-[18px] h-[18px] text-[#1a1a1a]" />
                    <span>Search</span>
                  </button>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#003D2C] text-white text-xs font-medium rounded-md cursor-pointer border-0"
                    >
                      <span>&ldquo;{searchQuery}&rdquo;</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Explore by Category List (Matching Reference UI) */}
                <div>
                  <span className="block text-sm md:text-base text-neutral-600 font-medium mb-2">
                    Explore by Category
                  </span>
                  <div className="border-t border-dashed border-neutral-400/60">
                    {categories.map((tag) => {
                      const active = selectedTag === tag;
                      const label =
                        tag === "ALL"
                          ? "All"
                          : tag === "AI AGENTS"
                            ? "AI Agents"
                            : tag.replace(
                              /\w\S*/g,
                              (w) =>
                                w.charAt(0).toUpperCase() +
                                w.slice(1).toLowerCase()
                            );
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setSelectedTag(tag)}
                          className={`group w-full py-2 border-b border-dashed border-neutral-400/60 flex items-center text-left bg-transparent border-x-0 border-t-0 cursor-pointer transition-colors ${active
                            ? "text-[#003D2C] font-bold"
                            : "text-[#1a1a1a] hover:text-[#003D2C] font-normal"
                            }`}
                        >
                          <span className="text-lg md:text-[1.2rem] tracking-tight">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>

              {/* Right Content: 3-column editorial grid */}
              <div className="lg:col-span-9">
                {displayedPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">
                    {displayedPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col items-start text-left no-underline"
                      >
                        {/* 16:10 Crisp Landscape Thumbnail */}
                        <div className="w-full aspect-[16/10] overflow-hidden bg-neutral-200 mb-5 relative">
                          <Image
                            src={post.img}
                            alt={post.title}
                            width={640}
                            height={400}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        {/* Category Pill */}
                        <span className="inline-block px-2.5 py-1 bg-neutral-200/80 text-neutral-700 text-xs font-medium rounded-sm mb-3">
                          {post.tag}
                        </span>

                        {/* Title */}
                        <h3 className="text-xl md:text-[1.45rem] font-bold text-[#1a1a1a] group-hover:text-[#003D2C] leading-[1.2] tracking-tight mb-3 transition-colors duration-200">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-base md:text-[17px] text-neutral-600 leading-relaxed mb-5 line-clamp-3 m-0">
                          {post.excerpt}
                        </p>

                        {/* Author & Date Row */}
                        <div className="mt-auto flex items-center gap-2.5 text-sm text-neutral-700">
                          <span className="w-5 h-5 rounded-full overflow-hidden bg-[#003D2C] inline-flex items-center justify-center shrink-0">
                            <img
                              src="/White%20abstract%20logo%20on%20dark%20green.png"
                              alt="4CloverLabs"
                              className="w-full h-full object-cover"
                            />
                          </span>
                          <span className="font-medium text-neutral-800">4CloverLabs Team</span>
                          <span className="text-neutral-400">·</span>
                          <span className="text-neutral-500 text-xs">{post.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center bg-[#FAF9F6] border border-neutral-200/80 p-8">
                    <p className="text-lg text-neutral-700 mb-4 m-0">
                      No articles match your search or filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTag("ALL");
                        setSearchQuery("");
                      }}
                      className="px-5 py-2.5 bg-[#003D2C] text-white text-sm font-medium rounded-sm hover:bg-[#002b1f] transition-colors cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </DashedBorderWrapper>

      <Footer />

      {/* Search Overlay Modal (Top-Level Above Navbar & Dividers) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-[2px] flex flex-col"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white border-b border-neutral-200 shadow-2xl px-6 md:px-12 lg:px-16 pt-8 pb-12"
            >
              <div className="max-w-7xl mx-auto">
                {/* Top Input Row */}
                <div className="flex items-center gap-4 pb-4 border-b border-neutral-900">
                  <Search className="w-5 h-5 text-[#1a1a1a] shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setIsSearchOpen(false);
                    }}
                    placeholder="What are you looking for?"
                    className="w-full bg-transparent text-lg md:text-xl text-[#1a1a1a] placeholder:text-neutral-400 focus:outline-none border-0 p-0"
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    aria-label="Close search"
                    className="text-neutral-700 hover:text-[#1a1a1a] cursor-pointer bg-transparent border-0 p-1 shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content Below Input */}
                {searchQuery.trim().length > 0 ? (
                  <div className="mt-8">
                    <h4 className="text-base font-medium text-[#1a1a1a] mb-6 m-0">
                      {displayedPosts.length}{" "}
                      {displayedPosts.length === 1 ? "result" : "results"} for &ldquo;{searchQuery}&rdquo;
                    </h4>
                    {displayedPosts.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {displayedPosts.slice(0, 6).map((post) => (
                          <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="group flex items-start gap-4 p-3 rounded-sm hover:bg-[#FAF9F6] transition-colors no-underline"
                          >
                            <div className="w-20 h-14 shrink-0 overflow-hidden bg-neutral-200">
                              <Image
                                src={post.img}
                                alt={post.title}
                                width={160}
                                height={112}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-[#003D2C] mb-1">
                                {post.tag}
                              </span>
                              <h5 className="text-sm font-bold text-[#1a1a1a] group-hover:text-[#003D2C] leading-snug line-clamp-2 m-0">
                                {post.title}
                              </h5>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-neutral-500 m-0">
                        No matching articles found. Try another keyword or topic below.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="mt-8">
                    <h4 className="text-base md:text-lg font-medium text-[#1a1a1a] mb-6 m-0">
                      Explore {allPosts.length} articles
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left 3 Featured Topic Cards */}
                      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {allPosts.slice(0, 3).map((post) => (
                          <button
                            key={post.slug}
                            type="button"
                            onClick={() => {
                              setSelectedTag(post.tag);
                              setIsSearchOpen(false);
                            }}
                            className="group text-left bg-transparent border-0 p-0 cursor-pointer"
                          >
                            <div className="text-sm font-medium text-[#1a1a1a] group-hover:text-[#003D2C] mb-2.5">
                              {post.tag === "AI AGENTS"
                                ? "AI Agents"
                                : post.tag.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())}
                            </div>
                            <div className="w-full aspect-[16/10] overflow-hidden bg-neutral-100 relative">
                              <Image
                                src={post.img}
                                alt={post.tag}
                                width={320}
                                height={200}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Right: More Topics Pills */}
                      <div className="lg:col-span-5">
                        <div className="text-sm font-medium text-[#1a1a1a] mb-3">
                          More topics
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {categories.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => {
                                setSelectedTag(tag);
                                setIsSearchOpen(false);
                              }}
                              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer border-0 ${selectedTag === tag
                                ? "bg-[#003D2C] text-white"
                                : "bg-[#E5E4DF] text-[#1a1a1a] hover:bg-[#003D2C] hover:text-white"
                                }`}
                            >
                              {tag === "ALL"
                                ? "All Articles"
                                : tag === "AI AGENTS"
                                  ? "AI Agents"
                                  : tag.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
