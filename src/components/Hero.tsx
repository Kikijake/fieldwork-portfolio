"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { ArrowDown, DownloadIcon, LeafMark } from "@/components/ui/Icons";
import { HeroScene } from "@/components/illustration/HeroScene";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const content = contentRef.current;
      if (!section || !content) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]", content);
        const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", section);
        const intro = content.querySelector<HTMLElement>("[data-hero-intro]");

        gsap.set(lines, { yPercent: 114, rotate: 2.4 });
        gsap.set(fades, { autoAlpha: 0, y: 18 });
        if (intro) gsap.set(intro, { autoAlpha: 0, y: 12 });

        const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.12 });
        if (intro) timeline.to(intro, { autoAlpha: 1, y: 0, duration: 0.65 }, 0);
        timeline
          .to(lines, { yPercent: 0, rotate: 0, duration: 1.08, stagger: 0.085 }, 0.1)
          .to(fades, { autoAlpha: 1, y: 0, duration: 0.78, stagger: 0.07 }, 0.58);

        gsap.to(content, {
          yPercent: -13,
          autoAlpha: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "72% top",
            scrub: 0.45,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="top" data-hero-section className="hero">
      <HeroScene />
      <div className="hero__grain" aria-hidden="true" />
      <div ref={contentRef} className="hero__content shell">
        <div className="hero__copy">
          <p className="hero__intro" data-hero-intro>
            <LeafMark className="hero__intro-mark" />
            <span>Ye Htet San — full-stack software engineer in Yangon</span>
          </p>

          <h1 className="hero__title" aria-label="Calm software for complicated work.">
            <span className="hero__line" aria-hidden="true">
              <span data-hero-line>Calm software</span>
            </span>
            <span className="hero__line" aria-hidden="true">
              <span data-hero-line>for complicated</span>
            </span>
            <span className="hero__line" aria-hidden="true">
              <span data-hero-line>work.</span>
            </span>
          </h1>

          <p className="hero__lede" data-hero-fade>
            I build reliable full-stack products — from real-time commerce platforms to a live digital
            storefront of my own.
          </p>

          <div className="hero__actions" data-hero-fade>
            <a className="button button--primary" href="#work">
              Explore selected work
              <ArrowDown width={18} height={18} />
            </a>
            <a className="text-link" href={site.cv} download>
              Download CV
              <DownloadIcon width={18} height={18} />
            </a>
          </div>
        </div>

        <aside className="hero__tag paper-tag" data-hero-fade aria-label="Availability">
          <span className="paper-tag__tape" aria-hidden="true" />
          <span className="paper-tag__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Currently open to
          </span>
          <p>{site.availability}</p>
          <span className="paper-tag__foot">Yangon · GMT+6:30</span>
        </aside>
      </div>

      <a className="hero__scroll" href="#about" data-hero-fade>
        <span>Scroll into the field</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
