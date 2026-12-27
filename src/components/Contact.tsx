"use client";

import { Check, Copy, LoaderCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { limits, serviceName, validateContact, type ContactData, type ContactErrors } from "@/lib/contact";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export const SELECT_SERVICE_EVENT = "novex:select-service";

type Status = "idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "failed";

const failureText: Partial<Record<Status, string>> = {
  not_configured: "Your message was not sent: the form is not connected to an inbox yet.",
  rate_limited: "Your message was not sent: too many attempts. Wait ten minutes and try again.",
  failed: "Your message was not sent. Check your connection and try again.",
};

const field =
  "mt-2 w-full border-b border-line-strong bg-transparent py-3 text-base text-paper transition-colors placeholder:text-muted/70 focus:border-paper aria-[invalid=true]:border-paper";

export function Contact() {
  const serviceRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  // Preselect a service from a service button or from a project page (?service=...).
  useEffect(() => {
    const select = (id: string | null) => {
      if (serviceRef.current && services.some((s) => s.id === id)) serviceRef.current.value = id!;
    };
    select(new URLSearchParams(window.location.search).get("service"));
    const onSelect = (e: Event) => select((e as CustomEvent<string>).detail);
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const asText = (d: ContactData) =>
    `Name: ${d.name}\nEmail: ${d.email}\nService: ${serviceName(d.service)}\n\n${d.message}`;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const result = validateContact(values);
    setErrors(result.errors);
    setCopied("");

    if (!result.valid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${Object.keys(result.errors)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setDraft(asText(result.data));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: values.website }),
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      const { error } = await response.json().catch(() => ({ error: "" }));
      setStatus(error === "not_configured" || error === "rate_limited" ? error : "failed");
    } catch {
      setStatus("failed");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  const invalid = (name: keyof ContactData) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const error = (name: keyof ContactData) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-sm text-paper">
        {errors[name]}
      </p>
    );

  return (
    <section id="contact" className="py-24 md:py-40">
      <div className="shell grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="heading md:!text-[clamp(2rem,4.2vw,3.75rem)]">Tell us what you want to build</h2>
          <p className="mt-8 max-w-sm leading-relaxed text-muted">
            A few sentences are enough. Say what the product should do and when you need it.
          </p>
          {site.telegram && (
            <div className="mt-10">
              <a className="btn btn-solid w-full sm:w-auto" href={site.telegram} target="_blank" rel="noreferrer">
                <Send aria-hidden="true" className="size-4" />
                Message us on Telegram
              </a>
              {site.telegramHandle && <p className="mt-3 text-sm text-muted">{site.telegramHandle}</p>}
            </div>
          )}
          {site.email && (
            <p className="mt-6 text-lg">
              <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          )}
        </Reveal>

        <form onSubmit={submit} noValidate className="relative space-y-8 md:col-span-6 md:col-start-7">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" autoComplete="name" maxLength={limits.name} className={field} {...invalid("name")} />
              {error("name")}
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={limits.email} className={field} {...invalid("email")} />
              {error("email")}
            </div>
          </div>

          <div>
            <label htmlFor="service">Service</label>
            <select id="service" name="service" ref={serviceRef} defaultValue="" className={`${field} cursor-pointer [&>option]:bg-ink`}>
              <option value="">Not sure yet</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message">Project</label>
            <textarea id="message" name="message" rows={5} maxLength={limits.message} className={`${field} resize-y`} {...invalid("message")} />
            {error("message")}
          </div>

          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <div>
            <button type="submit" className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto" disabled={status === "sending"}>
              {status === "sending" && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p className="mt-4 text-sm text-muted">We use these details only to reply to you.</p>
          </div>

          <div role="status" aria-live="polite">
            {status === "sent" && (
              <p className="flex items-center gap-3 rounded-xl border border-line-strong p-5">
                <Check aria-hidden="true" className="size-5 shrink-0" />
                Message sent. We will reply by email.
              </p>
            )}
            {failureText[status] && (
              <div className="rounded-xl border border-line-strong p-5">
                <p>{failureText[status]}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {site.telegram && (
                    <a className="btn btn-solid" href={site.telegram} target="_blank" rel="noreferrer">
                      <Send aria-hidden="true" className="size-4" />
                      Open Telegram
                    </a>
                  )}
                  <button type="button" className="btn btn-ghost" onClick={copy}>
                    {copied === "yes" ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                    {copied === "yes" ? "Message copied" : "Copy message"}
                  </button>
                  {site.email && (
                    <a
                      className="btn btn-ghost"
                      href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(draft)}`}
                    >
                      Send by email
                    </a>
                  )}
                </div>
                {copied === "no" && <p className="mt-3 text-sm text-muted">Copying is blocked. Select the text in the fields above instead.</p>}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
