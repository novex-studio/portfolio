import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { SectionRule } from "@/components/Reveal";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SectionRule />
      <Services />
      <SectionRule />
      <About />
      <SectionRule />
      <Contact />
    </>
  );
}
