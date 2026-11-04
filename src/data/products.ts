export interface Product {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  details?: string;
  tags?: string[];
  client?: string;
  duration?: string;
  year?: string;
  industry?: string;
  liveUrl?: string;
  secondaryImages?: string[];
  subservices?: {
    title: string;
    items: string[];
  }[];
  problem?: string;
  whatWeDid?: string;
}

export const products: Product[] = [
  {
    id: "01",
    name: "ANCLONE",
    slug: "anclone",
    image: "/business/anclone-hero.png",
    description: "Create videos with a face that feels real.",
    details: "AnClone is an AI-powered synthetic media platform and NVIDIA Inception Program member that generates hyper-realistic video avatars and voice clones. Produce lifelike interactive digital twins and scale personalized video content in minutes.",
    client: "ANCLONE",
    duration: "3 Months",
    year: "2026",
    industry: "Generative AI & Synthetic Media",
    liveUrl: "https://avatar-production-3eee.up.railway.app/",
    tags: ["AI Avatars", "Voice Synthesis", "Digital Twins", "NVIDIA Inception"],
    secondaryImages: [
      "/business/anclone-hero.png",
      "/business/anclone-avatar.png",
      "/Anclone.png"
    ],
    subservices: [
      {
        title: "Model Architecture",
        items: ["Voice Synthesis Pipeline", "Facial Motion Mapping", "Low-latency Inference Engine"]
      },
      {
        title: "Platform Infrastructure",
        items: ["Real-time Audio Processing", "Multilingual Localization", "Security & Voice Watermarking"]
      },
      {
        title: "Integration & Delivery",
        items: ["REST & Streaming APIs", "Enterprise Dashboard", "Custom Avatar Studio"]
      }
    ],
    problem: "Scaling personalized video and audio content for global audiences is time-consuming, expensive, and limited by human studio recording hours.",
    whatWeDid: "We engineered an end-to-end synthetic avatar and voice cloning engine that generates photorealistic digital twins with accurate lip sync and natural intonation in dozens of languages."
  },
  {
    id: "02",
    name: "LINKSMEET",
    slug: "linksmeet",
    image: "/business/linksmeet.jpg",
    description: "AI-powered cold email automation platform.",
    details: "LINKSMEET enables businesses to automate personalized cold outreach without losing control. Create intelligent email sequences, schedule follow-ups, track engagement, and let AI optimize your campaigns-all while keeping every interaction fully customizable and managed by your team.",
    client: "LINKSMEET",
    duration: "3 Months",
    year: "2026",
    industry: "Marketing & Sales Automation",
    liveUrl: "https://linksmeet.com",
    tags: ["AI Automation", "Cold Outreach", "Email Marketing", "Lead Generation"],
    secondaryImages: [
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
    ],
    subservices: [
      {
        title: "Product Strategy",
        items: ["User Experience Map", "Technical Feasibility Study", "Campaign Automation Workflows"]
      },
      {
        title: "Core Platform",
        items: ["AI Personalization Engine", "Multichannel Sequencing", "Deliverability Guardrails"]
      },
      {
        title: "Analytics & Integration",
        items: ["Bespoke API Connectors", "Real-time Engagement Dashboards", "A/B Testing Framework"]
      }
    ],
    problem: "Cold email campaigns often feel cold and robotic, leading to low response rates, or require tedious manual customization that scales poorly for high-volume sales teams.",
    whatWeDid: "We built a next-generation automation system that uses custom personalization engines to dynamically adjust body copy and follow-ups. The result is a platform that maintains high deliverability while scaling personalized messages to hundreds of leads."
  },
  {
    id: "03",
    name: "EXPANTRA",
    slug: "expantra",
    image: "/business/expantra.png",
    description: "Custom websites, SaaS, AI & digital products.",
    details: "Expantra helps businesses transform ideas into scalable digital products. From high-performance websites and SaaS platforms to eCommerce solutions, AI agents, and custom software, we design, build, and launch tailored technology that drives growth.",
    client: "Expantra",
    duration: "2 Months",
    year: "2026",
    industry: "SaaS & AI Development",
    liveUrl: "https://expantra.me",
    tags: ["Web Design", "Development", "AI Integration", "SaaS"],
    secondaryImages: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
    ],
    subservices: [
      {
        title: "Digital Strategy",
        items: ["Market Positioning", "Product Architecture", "Growth Planning"]
      },
      {
        title: "Custom Development",
        items: ["High-performance Websites", "SaaS Web Apps", "eCommerce Platforms"]
      },
      {
        title: "AI & Automation",
        items: ["AI Agent Integration", "Workflow Automation", "LLM APIs Integration"]
      }
    ],
    problem: "Many businesses struggle to find a single partner capable of handling both high-performance custom development and cutting-edge artificial intelligence integrations, leading to disjointed products and delayed launches.",
    whatWeDid: "We designed a unified system that bridges custom web development and intelligent agents. By utilizing modern web stacks and seamless AI model integrations, we created scalable digital tools that deliver high performance and real business automation."
  }
];
