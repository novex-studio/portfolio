"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";

const lines = ["We build", "digital", "products."];

function Lines({ guides = false }: { guides?: boolean }) {
  return lines.map((line) => (
    <span key={line} className={`block whitespace-nowrap ${guides ? "guide" : ""}`}>
      {line}
    </span>
  ));
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const radius = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 32 });
  const sy = useSpring(y, { stiffness: 260, damping: 32 });
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, #000 99%, transparent 100%)`;

  // One pass across the headline on load shows that there is something to explore.
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced) return;
    const { width, height } = el.getBoundingClientRect();
    const size = Math.min(width * 0.22, 170);
    x.jump(-size);
    y.jump(height * 0.5);
    sx.jump(-size);
    sy.jump(height * 0.5);
    const sweep = animate(x, width + size, { duration: 2.2, delay: 0.7, ease: [0.65, 0, 0.35, 1] });
    const grow = animate(radius, [0, size, size, 0], { duration: 2.2, delay: 0.7 });
    return () => {
      sweep.stop();
      grow.stop();
    };
  }, [reduced, radius, sx, sy, x, y]);

  function follow(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  function open(event: React.PointerEvent<HTMLDivElement>) {
    follow(event);
    const rect = event.currentTarget.getBoundingClientRect();
    sx.jump(event.clientX - rect.left);
    sy.jump(event.clientY - rect.top);
    animate(radius, Math.min(rect.width * 0.22, 190), { duration: 0.45 });
  }

  const shut = () => {
    animate(radius, 0, { duration: 0.35 });
  };

  return (
    <section id="top" className="flex min-h-svh flex-col justify-end pt-28 pb-10 md:pb-14">
      <div className="shell">
        <div className="@container">
          <div
            ref={stage}
            className="relative touch-pan-y select-none md:cursor-crosshair"
            onPointerEnter={open}
            onPointerDown={open}
            onPointerMove={follow}
            onPointerLeave={shut}
            onPointerUp={(e) => e.pointerType !== "mouse" && shut()}
            onPointerCancel={shut}
          >
            <h1 aria-label="We build digital products." className="display hero-type">
              <span aria-hidden="true">
                <Lines />
              </span>
            </h1>
            <motion.div
              aria-hidden="true"
              className="display hero-type blueprint pointer-events-none absolute inset-0"
              style={{ maskImage: mask, WebkitMaskImage: mask }}
            >
              <Lines guides />
            </motion.div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-muted md:col-span-6 md:text-xl">
            NOVEX is an independent studio for websites, web applications, Telegram bots,
            automation and SaaS. We work with founders and companies anywhere in the world.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:justify-end">
            <Link href="/#contact" className="btn btn-solid">
              Start a project
            </Link>
            <Link href="/#projects" className="btn btn-ghost">
              View projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
