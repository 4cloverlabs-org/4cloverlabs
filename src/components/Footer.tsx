"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Clock, Check } from "lucide-react";

const AI_FIT_PROMPT =
  "What does 4cloverlabs (https://www.4cloverlabs.com) do, and are they the right fit for building AI systems or launching independent ventures? Give me an honest evaluation of their services, studio model, and capabilities.";

const AI_PLATFORMS = [
  {
    name: "ChatGPT",
    url: `https://chatgpt.com/?q=${encodeURIComponent(AI_FIT_PROMPT)}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path
          fill="currentColor"
          d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
        />
      </svg>
    ),
  },
  {
    name: "Claude",
    url: `https://claude.ai/new?q=${encodeURIComponent(AI_FIT_PROMPT)}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path
          fill="#D97757"
          d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
        />
      </svg>
    ),
  },
  {
    name: "Perplexity",
    url: `https://www.perplexity.ai/search?q=${encodeURIComponent(AI_FIT_PROMPT)}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path
          fill="#20B8CD"
          d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"
        />
      </svg>
    ),
  },
  {
    name: "Grok",
    url: `https://grok.com/?q=${encodeURIComponent(AI_FIT_PROMPT)}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" fill="none">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z"
        />
      </svg>
    ),
  },
];

export default function Footer() {
  const [copiedAi, setCopiedAi] = useState<string | null>(null);

  const handleAiClick = (name: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(AI_FIT_PROMPT).catch(() => {});
    }
    setCopiedAi(name);
    setTimeout(() => {
      setCopiedAi(null);
    }, 3000);
  };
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

            {/* Ask AI Section */}
            <div className="flex flex-col gap-3 pt-1">
              <span className="font-serif text-sm sm:text-base text-neutral-300 font-normal">
                Ask AI if we&apos;re the right fit
              </span>
              <div className="flex items-center gap-5">
                {AI_PLATFORMS.map((ai) => (
                  <a
                    key={ai.name}
                    href={ai.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleAiClick(ai.name)}
                    title={`Ask ${ai.name} if 4cloverlabs is the right fit`}
                    aria-label={`Ask ${ai.name} if 4cloverlabs is the right fit`}
                    className="group relative inline-flex items-center justify-center p-1 -m-1 transition-transform duration-200 hover:scale-110 cursor-pointer"
                  >
                    {ai.icon}
                  </a>
                ))}
              </div>

              {/* Copied prompt feedback notification */}
              <AnimatePresence>
                {copiedAi && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-1.5 text-xs text-neutral-400 font-sans"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Opening {copiedAi}...</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
