"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { services, type ServiceId } from "@/content/services";
import { SELECT_SERVICE_EVENT } from "./Contact";
import { Reveal } from "./Reveal";

export function Services() {
  const [open, setOpen] = useState<ServiceId | null>("websites");

  return (
    <section id="services" className="py-24 md:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="heading">What we build</h2>
        </Reveal>

        <ul className="mt-14 border-t border-line md:mt-20">
          {services.map((service) => {
            const expanded = open === service.id;
            return (
              <li key={service.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`${service.id}-button`}
                    aria-expanded={expanded}
                    aria-controls={`${service.id}-panel`}
                    onClick={() => setOpen(expanded ? null : service.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors duration-300 md:py-9 ${
                      expanded ? "text-paper" : "text-muted hover:text-paper"
                    }`}
                  >
                    <span className="wide text-[clamp(1.5rem,4.6vw,3.75rem)] leading-tight font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transition-none">
                      {service.name}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`size-7 shrink-0 transition-transform duration-500 ${expanded ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`${service.id}-panel`}
                      role="region"
                      aria-labelledby={`${service.id}-button`}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="grid gap-8 pt-1 pb-10 md:grid-cols-12">
                        <div className="md:col-span-6">
                          <p className="max-w-lg text-lg leading-relaxed">{service.summary}</p>
                          <a
                            href="#contact"
                            className="btn btn-ghost mt-8"
                            onClick={() =>
                              window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service.id }))
                            }
                          >
                            {service.cta}
                          </a>
                        </div>
                        <ul className="text-muted md:col-span-5 md:col-start-8">
                          {service.includes.map((item) => (
                            <li key={item} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
