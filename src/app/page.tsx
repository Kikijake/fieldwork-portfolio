import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { MotionOrchestrator } from "@/components/MotionOrchestrator";
import { SelectedWork } from "@/components/SelectedWork";
import { Toolkit } from "@/components/Toolkit";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <SelectedWork />
        <HowIWork />
        <Toolkit />
        <Career />
        <Contact />
      </main>
      <MotionOrchestrator />
    </>
  );
}
