import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { MotionOrchestrator } from "@/components/MotionOrchestrator";
import { Projects } from "@/components/Projects";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <HowIWork />
        <Contact />
      </main>
      <MotionOrchestrator />
    </>
  );
}
