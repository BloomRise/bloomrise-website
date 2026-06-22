import {
  Globe,
  Paintbrush,
  Bot,
  Megaphone,
  Bug,
  LayoutDashboard,
  Plug,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  group: "growth" | "engineering";
  description: string;
  benefits: string[];
  deliverables: string[];
  examples?: string[];
  price: string;
};

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    icon: Globe,
    group: "growth",
    description:
      "Custom, conversion-focused websites built for businesses that want to look like a modern SaaS, not a template.",
    benefits: [
      "Premium, brand-aligned design",
      "Fast, SEO-optimised and responsive",
      "Built to convert visitors into leads",
    ],
    deliverables: [
      "Custom multi-page website",
      "Mobile-first responsive build",
      "SEO + performance optimisation",
      "Lead capture / contact integration",
    ],
    price: "₹15,000 – ₹75,000+",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    icon: Paintbrush,
    group: "growth",
    description:
      "Transform an outdated website into a modern, high-performing experience that earns trust instantly.",
    benefits: [
      "Modern, credible first impression",
      "Improved speed and accessibility",
      "Higher engagement and conversions",
    ],
    deliverables: [
      "UX + visual redesign",
      "Performance & SEO upgrade",
      "Responsive rebuild",
      "Content restructuring",
    ],
    price: "₹10,000 – ₹50,000",
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    icon: Bot,
    group: "growth",
    description:
      "Automate the repetitive work — capture leads, answer customers and book appointments around the clock.",
    benefits: [
      "24/7 lead capture and response",
      "Less manual work for your team",
      "Faster customer turnaround",
    ],
    deliverables: [
      "AI chatbots & assistants",
      "WhatsApp & lead automation",
      "CRM & workflow automation",
      "Appointment booking systems",
    ],
    examples: [
      "AI Chatbots",
      "WhatsApp Automation",
      "Lead Automation",
      "CRM Automation",
      "Workflow Automation",
      "Appointment Booking Systems",
    ],
    price: "₹10,000 – ₹1,00,000+",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    icon: Megaphone,
    group: "growth",
    description:
      "Consistent, on-brand content and strategy that grows your audience and keeps your business top of mind.",
    benefits: [
      "Cohesive, premium brand presence",
      "Consistent publishing cadence",
      "Content built around growth",
    ],
    deliverables: [
      "Content strategy",
      "Reels & creative",
      "Branding & templates",
      "Ongoing content management",
    ],
    price: "₹8,000 – ₹25,000 / month",
  },
  {
    slug: "bug-fixing",
    title: "Bug Fixing",
    icon: Bug,
    group: "engineering",
    description:
      "Fast, reliable resolution of frontend, backend and production issues — so your product just works.",
    benefits: [
      "Quick turnaround on critical issues",
      "Stable, reliable production",
      "Clear root-cause fixes",
    ],
    deliverables: [
      "Frontend bug fixes",
      "Backend bug fixes",
      "Production incident resolution",
      "Regression-safe patches",
    ],
    examples: ["Frontend Bugs", "Backend Bugs", "Production Issues"],
    price: "₹2,000 – ₹30,000",
  },
  {
    slug: "feature-development",
    title: "Feature Development",
    icon: LayoutDashboard,
    group: "engineering",
    description:
      "New modules, screens and dashboards that extend your product without slowing your team down.",
    benefits: [
      "Ship new value faster",
      "Clean, maintainable code",
      "Designed to scale with you",
    ],
    deliverables: [
      "New modules & screens",
      "Dashboard development",
      "Product enhancements",
      "Tested, production-ready code",
    ],
    examples: ["New Modules", "New Screens", "Dashboard Development", "Product Enhancements"],
    price: "₹5,000 – ₹40,000+",
  },
  {
    slug: "api-integration",
    title: "API Integration",
    icon: Plug,
    group: "engineering",
    description:
      "Connect payments, auth, CRMs and third-party services into a seamless, secure system.",
    benefits: [
      "Reliable third-party connectivity",
      "Secure data flow",
      "Less custom maintenance",
    ],
    deliverables: [
      "Payment gateway integration",
      "Authentication setup",
      "CRM integrations",
      "Third-party service hooks",
    ],
    examples: ["Payment Gateways", "Authentication", "CRM Integrations", "Third-Party Services"],
    price: "₹5,000 – ₹30,000",
  },
  {
    slug: "software-modernization",
    title: "Software Modernization",
    icon: RefreshCw,
    group: "engineering",
    description:
      "Upgrade legacy applications — frameworks, security and performance — and cut technical debt.",
    benefits: [
      "Improved security & performance",
      "Lower long-term maintenance cost",
      "Future-ready architecture",
    ],
    deliverables: [
      "Framework & dependency upgrades",
      "Legacy modernisation",
      "Security improvements",
      "Performance & tech-debt reduction",
    ],
    examples: [
      "Framework Upgrades",
      "Dependency Upgrades",
      "Legacy Application Modernization",
      "Security Improvements",
      "Performance Optimization",
      "Technical Debt Reduction",
    ],
    price: "₹10,000 – ₹50,000+",
  },
];

export const CONSULTING = [
  { title: "Technical Consultation", price: "₹2,000 / hour" },
  { title: "Architecture Review", price: "₹3,000 / hour" },
  { title: "Code Review", price: "₹2,500 / hour" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  purpose: string;
  features: string[];
  link: string;
  accent: "blue" | "purple" | "cyan";
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "anytime-fitness",
    title: "Anytime Fitness",
    category: "Gym Website Redesign",
    purpose:
      "A modern, lead-generation fitness website built to turn visitors into members.",
    features: [
      "Membership Plans",
      "Trainers",
      "Success Stories",
      "Contact Form",
      "WhatsApp CTA",
    ],
    link: "https://anytime-fitness-nine.vercel.app/",
    accent: "blue",
    image: "/Anytime-Fitness.png",
  },
  {
    slug: "bloomrise-dental-ai-assistant",
    title: "BloomRise Dental AI Assistant",
    category: "AI Automation Platform",
    purpose:
      "An AI assistant that automates FAQs, appointment booking and lead collection for clinics.",
    features: [
      "AI Assistant",
      "FAQ Automation",
      "Appointment Booking",
      "Lead Collection",
      "Workflow Automation",
    ],
    link: "https://bloomrise-dental-ai-assistant-demo.vercel.app/",
    accent: "purple",
    image: "/Bloomrise-Dentail.png",
  },
  {
    slug: "bloomrise-restaurant",
    title: "BloomRise Restaurant",
    category: "Restaurant Website Experience",
    purpose:
      "A rich local-business website experience designed to drive reservations and orders.",
    features: [
      "Interactive Menu",
      "Reservations",
      "Gallery",
      "Contact",
      "WhatsApp Ordering",
    ],
    link: "https://bloomrise-restaurant.vercel.app/",
    accent: "cyan",
    image: "/Bloomrise-Restaurant.png",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We start with a free consultation to understand your goals, audience and the problem worth solving.",
  },
  {
    step: "02",
    title: "Design & Plan",
    description:
      "We map the architecture, scope and a clear plan — so you know exactly what you're getting.",
  },
  {
    step: "03",
    title: "Build & Automate",
    description:
      "We engineer the solution and automate the busywork, with clean, scalable, production-ready code.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description:
      "We ship, measure and refine — turning your product into a growth engine for the business.",
  },
];

export const WHY = [
  {
    title: "One partner, full stack",
    description:
      "Engineering, AI automation and growth under one premium brand — no juggling multiple vendors.",
  },
  {
    title: "Built like a SaaS",
    description:
      "Premium, modern and enterprise-quality work — not a freelancer portfolio or a generic template.",
  },
  {
    title: "Automation-first",
    description:
      "We don't just build — we automate the repetitive work so your business runs leaner.",
  },
  {
    title: "Growth-focused",
    description:
      "Every decision is measured against one thing: does it help your business scale?",
  },
];

export const BUDGET_OPTIONS = [
  "Under ₹15,000",
  "₹15,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
];

export const PROJECT_TYPES = [
  "Website Development",
  "Website Redesign",
  "AI Automation",
  "Social Media Management",
  "Bug Fixing",
  "Feature Development",
  "API Integration",
  "Software Modernization",
  "Technical Consulting",
  "Other",
];
