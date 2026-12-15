import {
  Globe,
  Layout,
  Code,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceSlug =
  | "website-design"
  | "web-app-development"
  | "software-development"
  | "mobile-app-development";

export interface ServiceCard {
  slug: ServiceSlug;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  color: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  tagline: string;
  cardFeatures: string[];
  heroDescription: string;
  fullDescription: string;
  whyChoose: { title: string; description: string }[];
  process: { step: number; title: string; description: string }[];
  deliverables: string[];
  ctaTitle: string;
  ctaDescription: string;
  color: string;
  icon: LucideIcon;
}

export const serviceSlugs: ServiceSlug[] = [
  "website-design",
  "web-app-development",
  "software-development",
  "mobile-app-development",
];

const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "website-design": {
    slug: "website-design",
    title: "Website Design",
    tagline: "Minimalist, responsive websites that convert visitors into customers",
    cardFeatures: [
      "Responsive Design",
      "User Experience (UX)",
      "Modern UI/UX",
      "SEO Optimization",
      "Performance Optimization",
    ],
    heroDescription:
      "We craft fast, user-focused websites that reflect your brand with clarity and drive real business results.",
    fullDescription:
      "Your website is often the first impression customers have of your business. We design and build responsive, accessible websites that look sharp on every device and are optimized for search engines and speed. From clean studio sites to custom storefronts, we combine modern design systems with proven UX principles.",
    whyChoose: [
      {
        title: "Mobile-first & responsive",
        description:
          "Every layout is designed to look and perform cleanly on phones, tablets, and desktops.",
      },
      {
        title: "SEO & performance built in",
        description:
          "Fast load times and semantic markup so your site ranks well and keeps visitors engaged.",
      },
      {
        title: "User experience (UX) focus",
        description:
          "Intuitive navigation and clear calls-to-action so visitors find what they need quickly.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & strategy",
        description:
          "We learn your goals, audience, and brand so the site aligns with your business.",
      },
      {
        step: 2,
        title: "Design & prototyping",
        description:
          "Wireframes and high-fidelity designs for your approval before engineering begins.",
      },
      {
        step: 3,
        title: "Development & testing",
        description:
          "We build with modern web standards, test across devices, and verify speed and accessibility.",
      },
      {
        step: 4,
        title: "Launch & support",
        description:
          "Smooth go-live, training, and optional ongoing maintenance and updates.",
      },
    ],
    deliverables: [
      "Responsive website across all devices",
      "SEO-friendly structure & metadata",
      "Core Web Vitals performance tuning",
      "Content management setup (if needed)",
      "Analytics integration",
    ],
    ctaTitle: "Ready for a website that works as hard as you do?",
    ctaDescription: "Tell us about your project and we’ll outline a plan and timeline.",
    color: "from-blue-500 to-blue-600",
    icon: Globe,
  },
  "web-app-development": {
    slug: "web-app-development",
    title: "Web App Development",
    tagline: "Fast, interactive browser applications built for scale",
    cardFeatures: [
      "SaaS & Client Portals",
      "Next.js & React Apps",
      "Real-time Dashboards",
      "Role-Based Access",
      "Cloud Deployment",
    ],
    heroDescription:
      "From customer-facing SaaS platforms to internal operational dashboards, we engineer resilient web applications.",
    fullDescription:
      "Modern businesses run in the browser. We architect and build full-stack web applications using React, Next.js, and TypeScript—combining crisp, responsive interfaces with reliable state management, authentication, and real-time data flows.",
    whyChoose: [
      {
        title: "Modern full-stack architecture",
        description:
          "Built on proven web frameworks for fast rendering, clean routing, and predictable scaling.",
      },
      {
        title: "Interactive & responsive UI",
        description:
          "Complex workflows, tables, and live dashboards engineered to feel effortless in the browser.",
      },
      {
        title: "Production-grade reliability",
        description:
          "Type-safe codebases, automated testing, and secure authentication out of the box.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Product scoping",
        description:
          "We define user roles, core workflows, and technical requirements for the web platform.",
      },
      {
        step: 2,
        title: "UI architecture",
        description:
          "Design systems and interactive prototypes tailored for data-heavy or multi-step flows.",
      },
      {
        step: 3,
        title: "Full-stack engineering",
        description:
          "Iterative sprints delivering frontend views, backend endpoints, and integrations.",
      },
      {
        step: 4,
        title: "Deploy & monitor",
        description:
          "Zero-downtime cloud deployment, telemetry setup, and ongoing iteration.",
      },
    ],
    deliverables: [
      "Full-stack Next.js / React web application",
      "Authentication & role-based permissions",
      "Interactive dashboards & reporting views",
      "Automated CI/CD deployment pipeline",
      "Technical documentation & handover",
    ],
    ctaTitle: "Building a web platform or customer portal?",
    ctaDescription: "Share your product goals and we’ll map out the web architecture.",
    color: "from-indigo-500 to-blue-600",
    icon: Layout,
  },
  "software-development": {
    slug: "software-development",
    title: "Software Development",
    tagline: "Custom enterprise systems, APIs, and RAG AI backends",
    cardFeatures: [
      "Enterprise ERP Systems",
      "RAG & AI Pipelines",
      "API Development",
      "Database Architecture",
      "System Integrations",
    ],
    heroDescription:
      "We engineer custom backend systems, enterprise software, APIs, and AI-powered pipelines tailored to your operations.",
    fullDescription:
      "Off-the-shelf software rarely fits complex business logic. We design and build custom software systems—from ERP suites and procurement engines to retrieval-augmented generation (RAG) pipelines and high-throughput APIs—engineered for security, data integrity, and long-term maintainability.",
    whyChoose: [
      {
        title: "Tailored to your operations",
        description:
          "Business logic and integrations modeled around how your organization actually works.",
      },
      {
        title: "Scalable data & API design",
        description:
          "Clean database schemas and resilient services built to handle growing workloads.",
      },
      {
        title: "Security & maintainability",
        description:
          "Strict access controls, audit logging, and well-documented codebases.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Requirements & planning",
        description:
          "We map domain rules, data models, and system boundaries so every stakeholder is aligned.",
      },
      {
        step: 2,
        title: "System architecture",
        description:
          "Database design, API contracts, and infrastructure planning built for reliability.",
      },
      {
        step: 3,
        title: "Iterative engineering",
        description:
          "Agile milestones with regular demos and integration testing.",
      },
      {
        step: 4,
        title: "Deploy & handover",
        description:
          "Production rollout, team onboarding, and long-term support options.",
      },
    ],
    deliverables: [
      "Custom enterprise software or ERP modules",
      "REST / GraphQL API development & integration",
      "Relational & vector database architecture",
      "RAG & AI workflow integration",
      "Documentation & post-launch support",
    ],
    ctaTitle: "Need custom software built around your workflows?",
    ctaDescription: "Share your requirements and we’ll propose a technical roadmap.",
    color: "from-emerald-500 to-teal-600",
    icon: Code,
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Native and cross-platform iOS & Android experiences",
    cardFeatures: [
      "iOS & Android Apps",
      "React Native & Flutter",
      "Offline-First Sync",
      "Push Notifications",
      "App Store Deployment",
    ],
    heroDescription:
      "We design and build fast, intuitive mobile applications for iOS and Android that users rely on every day.",
    fullDescription:
      "Whether you are launching a consumer mobile product or equipping field teams with reliable mobile tools, we build native and cross-platform applications with smooth gestures, offline resilience, secure API sync, and end-to-end App Store and Google Play release management.",
    whyChoose: [
      {
        title: "Unified iOS & Android delivery",
        description:
          "Native performance with efficient cross-platform or platform-specific engineering.",
      },
      {
        title: "Offline & low-connectivity ready",
        description:
          "Smart local caching and background synchronization so workflows never stall.",
      },
      {
        title: "End-to-end store launch",
        description:
          "From device testing and crash telemetry to App Store and Play Store compliance.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Mobile strategy",
        description:
          "We define core journeys, device capabilities, and platform architecture.",
      },
      {
        step: 2,
        title: "Interactive prototyping",
        description:
          "Touch-friendly UI/UX flows tested on real devices before full engineering.",
      },
      {
        step: 3,
        title: "App engineering",
        description:
          "Building views, state sync, push notifications, and secure backend connections.",
      },
      {
        step: 4,
        title: "Store release & updates",
        description:
          "App Store and Google Play submission, monitoring, and ongoing releases.",
      },
    ],
    deliverables: [
      "iOS and Android mobile application",
      "Backend API & push notification integration",
      "Offline data caching & sync",
      "App Store & Google Play release setup",
      "Performance monitoring & documentation",
    ],
    ctaTitle: "Ready to launch your mobile app?",
    ctaDescription: "Tell us about your iOS and Android goals and we’ll outline the build.",
    color: "from-violet-500 to-purple-600",
    icon: Smartphone,
  },
};

export function getServiceBySlug(slug: string): ServiceDetail | null {
  if (serviceSlugs.includes(slug as ServiceSlug)) {
    return serviceDetails[slug as ServiceSlug];
  }
  return null;
}

export function getServiceCards(): ServiceCard[] {
  return serviceSlugs.map((slug) => {
    const d = serviceDetails[slug];
    return {
      slug: d.slug,
      title: d.title,
      description: d.tagline,
      icon: d.icon,
      features: d.cardFeatures,
      color: d.color,
    };
  });
}
