"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function MotionOrchestrator() {
  useGSAP(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    let cancelled = false;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (items.length === 0) return undefined;

      gsap.set(items, {
        autoAlpha: 0,
        y: (_, element: HTMLElement) => Number(element.dataset.revealY ?? 26),
      });

      const batch = ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        interval: 0.08,
        batchMax: 6,
        onEnter: (elements) => {
          gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            duration: 0.86,
            stagger: 0.075,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });

      return () => {
        batch.forEach((trigger) => trigger.kill());
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return null;
}
