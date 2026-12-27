import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function Footer() {
  const contacts = [
    site.telegram && { label: `Telegram ${site.telegramHandle}`.trim(), href: site.telegram },
    site.email && { label: site.email, href: `mailto:${site.email}` },
    { label: "GitHub", href: site.github },
  ].filter((c): c is { label: string; href: string } => Boolean(c));

  return (
    <footer className="@container overflow-hidden border-t border-line pt-16">
      <div className="shell grid gap-12 sm:grid-cols-3">
        <p className="max-w-xs leading-relaxed text-muted">
          Independent digital studio. Websites, applications, bots, automation and SaaS.
        </p>
        <nav aria-label="Footer">
          <ul className="space-y-3">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} className="text-muted transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-3">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="inline-flex items-center gap-2 break-all text-muted transition-colors hover:text-paper"
              >
                {c.label}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="shell mt-16 flex items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} NOVEX Studio</p>
        <a href="#" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-paper">
          Back to top
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </div>

      <p aria-hidden="true" className="display mt-6 -mb-[0.08em] text-center text-[21cqw] whitespace-nowrap select-none">
        NOVEX
      </p>
    </footer>
  );
}
