import type { ServiceId } from "./services";

export type Project = {
  slug: string;
  title: string;
  type: string;
  service: ServiceId;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
};

/** Self-initiated concepts. They are not client work. */
export const projects: Project[] = [
  {
    slug: "architecture-website",
    title: "Architecture studio website",
    type: "Website",
    service: "websites",
    summary: "A quiet portfolio site where the buildings do the talking.",
    problem:
      "An architecture practice needs to show large projects well, without visitors having to dig through menus or wait for heavy pages.",
    solution:
      "A single editorial grid, large drawings and a project index that filters by type. Every project page ends with a direct way to ask about a similar job.",
    features: ["Project index with filters", "Editable case pages", "Optimised responsive images", "Enquiry form on each project"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
  },
  {
    slug: "booking-dashboard",
    title: "Booking dashboard",
    type: "Web application",
    service: "web-applications",
    summary: "One calendar for rooms, staff and client appointments.",
    problem:
      "Bookings arrive by phone, chat and email, and the team checks several places before confirming a time.",
    solution:
      "A shared week view that blocks double bookings, a public booking link for clients and automatic reminders before each visit.",
    features: ["Week and day views", "Conflict detection", "Public booking page", "Email and Telegram reminders"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Telegram Bot API"],
  },
  {
    slug: "bakery-order-bot",
    title: "Order bot for a bakery",
    type: "Telegram bot",
    service: "telegram-bots",
    summary: "Customers order and pay in a chat they already use.",
    problem:
      "Pre-orders are written down by hand, details get lost and the kitchen learns about changes too late.",
    solution:
      "A guided chat with a catalogue, pickup time and payment. Each confirmed order goes straight to the kitchen group.",
    features: ["Catalogue with buttons", "Pickup time slots", "Online payment", "Order feed for staff"],
    stack: ["TypeScript", "Telegram Bot API", "PostgreSQL", "Payment provider"],
  },
  {
    slug: "invoice-automation",
    title: "Invoice automation",
    type: "SaaS product",
    service: "saas-products",
    summary: "Invoices that are created, sent and followed up without manual steps.",
    problem:
      "A small team retypes deal data into invoices and remembers overdue payments from memory.",
    solution:
      "When a deal closes, an invoice is drafted from it. After approval it is sent, tracked and followed by polite reminders.",
    features: ["Draft from CRM data", "Approval step", "Payment status tracking", "Reminder schedule"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Job queue"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
