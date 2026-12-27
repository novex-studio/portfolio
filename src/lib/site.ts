const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const telegram = process.env.NEXT_PUBLIC_TELEGRAM_URL || "";
const telegramUser = telegram.match(/t\.me\/(\w+)/)?.[1];

export const site = {
  name: "NOVEX Studio",
  title: "NOVEX Studio — We build digital products",
  description:
    "Independent digital studio building websites, web applications, Telegram bots, business automation and SaaS products for companies worldwide.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  github: "https://github.com/novex-studio",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  telegram,
  telegramHandle: telegramUser ? `@${telegramUser}` : "",
} as const;

export const navigation = [
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
