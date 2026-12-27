import { Reveal } from "./Reveal";

const steps = [
  { name: "Scope", text: "We agree on the problem, the first release and what can wait. You get the plan in writing." },
  { name: "Design", text: "You see the screens and flows before development starts, when changes are cheap." },
  { name: "Build", text: "We develop in short stages and share a working preview you can open on your phone." },
  { name: "Launch", text: "We deploy, check the live product with you and hand over the code and access." },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="heading">About NOVEX Studio</h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="text-[clamp(1.5rem,2.8vw,2.5rem)] leading-snug font-medium tracking-[-0.02em]">
              We are an independent digital studio. We design and develop products that do a clear job for the
              business that pays for them.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 leading-relaxed text-muted md:col-span-4 md:col-start-9">
            <p>
              Design and development happen in one place, so what you approve is what gets built.
            </p>
            <p>
              We work remotely with entrepreneurs and companies worldwide, and keep communication in writing so
              time zones don’t slow decisions down.
            </p>
          </Reveal>
        </div>

        <h3 className="wide mt-24 text-2xl font-semibold tracking-tight md:mt-32">How a project runs</h3>
        <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.name}>
              <Reveal delay={i * 0.12} className="border-t border-line-strong pt-6">
                <span className="text-sm text-muted">Step {i + 1}</span>
                <h4 className="wide mt-8 text-3xl font-semibold tracking-tight">{step.name}</h4>
                <p className="mt-4 leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
