export const services = [
  {
    id: "websites",
    name: "Websites",
    summary:
      "Company sites and landing pages that load fast, read well on any screen and make the next step obvious.",
    includes: ["Structure and copy direction", "Interface design", "Next.js development", "Search basics and analytics setup"],
    cta: "Discuss a website",
  },
  {
    id: "web-applications",
    name: "Web Applications",
    summary:
      "Dashboards, client portals and internal tools shaped around how your team actually works.",
    includes: ["User flows and roles", "Interface design", "Frontend, backend and database", "Third-party integrations"],
    cta: "Discuss a web app",
  },
  {
    id: "telegram-bots",
    name: "Telegram Bots",
    summary:
      "Bots that take orders, book appointments, answer common questions and notify your team.",
    includes: ["Conversation design", "Payments and catalogues", "Admin commands", "Connection to your CRM or spreadsheets"],
    cta: "Discuss a bot",
  },
  {
    id: "business-automation",
    name: "Business Automation",
    summary:
      "We take repetitive manual work, such as copying data between tools or chasing invoices, and make it run by itself.",
    includes: ["Process review", "API integrations", "Scheduled jobs and alerts", "Error logs your team can read"],
    cta: "Discuss automation",
  },
  {
    id: "saas-products",
    name: "SaaS Products",
    summary:
      "From first version to subscription product, built so that it can grow without a rewrite.",
    includes: ["Scope for a first release", "Accounts and permissions", "Subscription billing", "Deployment and monitoring"],
    cta: "Discuss a SaaS product",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
