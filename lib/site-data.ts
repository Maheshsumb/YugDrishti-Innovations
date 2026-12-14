export interface ServicePillar {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  tag: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const trustBadges = [
  "End-to-End Engineering",
  "Scalable Architecture",
  "Enterprise Security",
  "Registered Indian MSME",
] as const;

export const servicePillars: ServicePillar[] = [
  {
    id: "web-engineering",
    title: "Web Application & Website Development",
    shortTitle: "Web Apps & Platforms",
    tag: "01 / WEB",
    summary:
      "High-performance corporate websites, full-stack web applications, and multi-tenant SaaS platforms engineered with Next.js, React, and resilient cloud backends.",
    deliverables: [
      "Next.js & React App Router frontends",
      "Full-stack SaaS & multi-tenant portals",
      "REST & GraphQL API architectures",
      "Core Web Vitals & SEO optimization",
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile Applications",
    tag: "02 / MOBILE",
    summary:
      "Production-grade Android and iOS applications built natively or cross-platform with fluid UI/UX, offline-first resilience, and compliant store deployment.",
    deliverables: [
      "Android & iOS native / cross-platform apps",
      "Google Play & App Store release management",
      "Offline-first sync & local persistence",
      "Push notifications & biometric auth",
    ],
  },
  {
    id: "enterprise-software",
    title: "Custom Enterprise Software Development",
    shortTitle: "Enterprise Software",
    tag: "03 / ENTERPRISE",
    summary:
      "Bespoke internal operations software, modular ERP systems, and billing/inventory platforms architected from scratch around your exact business logic.",
    deliverables: [
      "Custom ERP & operations modules",
      "GST billing, invoicing & inventory systems",
      "Role-based access control & audit logs",
      "Legacy system modernization",
    ],
  },
  {
    id: "custom-crm",
    title: "Custom CRM Solutions",
    shortTitle: "Custom CRM",
    tag: "04 / CRM",
    summary:
      "End-to-end Customer Relationship Management platforms featuring tailored lead pipelines, client self-service portals, automated follow-ups, and executive analytics.",
    deliverables: [
      "Custom sales & lead pipelines",
      "Client onboarding & support portals",
      "Automated follow-up & reminder engines",
      "Real-time revenue & conversion dashboards",
    ],
  },
  {
    id: "workflow-automation",
    title: "Business Workflow & AI Automation",
    shortTitle: "Workflow & AI Automation",
    tag: "05 / AUTOMATION",
    summary:
      "Eliminate manual bottlenecks with intelligent process automation, third-party API integrations, WhatsApp/email orchestration, and AI-assisted operational workflows.",
    deliverables: [
      "WhatsApp Business & email automation",
      "Cross-platform API & webhook pipelines",
      "AI-powered document & ticket routing",
      "Scheduled reporting & data sync",
    ],
  },
  {
    id: "it-consulting-amc",
    title: "IT Consulting, Cloud & AMC Support",
    shortTitle: "Cloud & AMC Support",
    tag: "06 / CLOUD & AMC",
    summary:
      "Strategic system architecture consulting, cloud infrastructure provisioning, security hardening, performance tuning, and dependable Annual Maintenance Contracts.",
    deliverables: [
      "Cloud deployment (AWS, GCP, Vercel)",
      "Security audits & vulnerability hardening",
      "Database & query performance tuning",
      "Dedicated SLA-backed AMC support",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "We map your business workflows, compliance requirements, and technical constraints into a clear system blueprint, data model, and milestone plan.",
  },
  {
    step: "02",
    title: "UI/UX & Prototyping",
    description:
      "High-clarity wireframes and interactive prototypes designed for zero-friction adoption by your team and customers before a single production line is shipped.",
  },
  {
    step: "03",
    title: "Agile Engineering & QA",
    description:
      "Modular TypeScript-first engineering with weekly sprint demos, automated testing, security checks, and rigorous cross-device verification.",
  },
  {
    step: "04",
    title: "Deployment & Ongoing Support",
    description:
      "Zero-downtime cloud or Play Store/App Store rollouts backed by observability, documentation, and long-term AMC maintenance.",
  },
];

export const engineeringPrinciples = [
  {
    title: "Clean, Maintainable Codebases",
    detail:
      "Strongly typed architectures with modular boundaries so your software scales cleanly without accumulating technical debt.",
  },
  {
    title: "Transparent Execution",
    detail:
      "Direct communication with principal engineers, predictable sprint milestones, and full ownership of your source code and cloud assets.",
  },
  {
    title: "Security & Compliance First",
    detail:
      "Built with role-based permissions, encrypted transport, and audit-ready workflows suited for regulated Indian and global enterprises.",
  },
  {
    title: "Long-Term Partnership",
    detail:
      "From initial MVP to multi-year enterprise scaling, we remain your dedicated technology partner post-launch.",
  },
];
