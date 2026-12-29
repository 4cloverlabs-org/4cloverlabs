import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ImageCards from "@/components/OurProcess";
import BeyondLaunch from "@/components/BeyondLaunch";
import FAQ from "@/components/FAQ";
import Contact from "@/components/CTA";
import Footer from "@/components/Footer";
import { DashedBorderWrapper, SectionDivider } from "@/components/DashedBorder";
import { SectionWatermark } from "@/components/AbstractPatterns";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] overflow-x-clip selection:bg-[#003D2C] selection:text-white">
      <Header />

      <main className="relative w-full">
        {/* HERO - Crunch Texture */}
        <section
          className="relative bg-[#ECEBE9] overflow-hidden"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        >
          <Hero />
        </section>

        <SectionDivider bgColor="#ECEBE9" />

        {/* FEATURES - Crunch Texture */}
        <section
          className="relative bg-[#ECEBE9] overflow-hidden"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        >
          <DashedBorderWrapper>
            <Features />
          </DashedBorderWrapper>
        </section>

        <SectionDivider bgColor="#ECEBE9" />

        {/* PROCESS - Crunch Texture */}
        <section
          className="relative bg-[#ECEBE9] overflow-clip"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        >
          <SectionWatermark text="SYSTEMS" className="bottom-10 right-10" />
          <DashedBorderWrapper>
            <ImageCards />
          </DashedBorderWrapper>
        </section>
        <SectionDivider bgColor="#ECEBE9" />

        {/* BEYOND LAUNCH - Crunch Texture + Atmospheric Banner */}
        <section
          className="relative bg-[#ECEBE9] overflow-hidden"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        >
          <DashedBorderWrapper>
            <BeyondLaunch />
          </DashedBorderWrapper>
        </section>

        <SectionDivider bgColor="#ECEBE9" />

        {/* FAQ - Solid #ECEBE9 */}
        <section className="relative bg-[#ECEBE9] overflow-clip">
          <FAQ />
        </section>

        <SectionDivider bgColor="#ECEBE9" />

        {/* CTA - Crunch Texture */}
        <section
          className="relative bg-[#ECEBE9] overflow-hidden"
          style={{
            backgroundImage: "url('/crunch-bg.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "600px 600px",
          }}
        >
          <SectionWatermark text="VENTURE" className="top-0 left-1/2 -translate-x-1/2 opacity-30" />
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}
