"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FieldScene } from "./FieldScene";
import { DAY_LEAF_COLORS, LeafDrift } from "./LeafDrift";

type Mover = {
  depth: number;
  xTo: (value: number) => void;
  yTo: (value: number) => void;
};

export function HeroScene() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.closest<HTMLElement>("[data-hero-section]") ?? root;

        gsap.fromTo(
          root,
          { scale: 1.045, transformOrigin: "50% 72%" },
          { scale: 1, duration: 2.8, ease: "power2.out", clearProps: "transform" },
        );

        const clouds = gsap.utils.toArray<SVGGElement>(".scene-cloud", root);
        clouds.forEach((cloud, index) => {
          const direction = index % 2 === 0 ? 1 : -1;
          gsap.to(cloud, {
            x: direction * (20 + (index % 4) * 8),
            duration: 22 + (index % 5) * 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: -index * 3.5,
          });
        });

        const swayers = gsap.utils.toArray<SVGGElement>("[data-sway]", root);
        swayers.forEach((element, index) => {
          const originX = element.dataset.originX;
          const originY = element.dataset.originY;
          const amount = Number(element.dataset.swayAmount ?? "0.8");
          if (!originX || !originY) return;
          gsap.set(element, { svgOrigin: `${originX} ${originY}` });
          gsap.to(element, {
            rotation: amount,
            duration: 3.2 + (index % 5) * 0.42,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: -((index % 7) * 0.47),
          });
        });

        const sunPulse = root.querySelector<SVGGElement>(".scene-sun-pulse");
        if (sunPulse) {
          gsap.to(sunPulse, {
            scale: 1.045,
            transformOrigin: "50% 50%",
            opacity: 0.9,
            duration: 5.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        const birdA = root.querySelector(".scene-bird-a");
        const birdB = root.querySelector(".scene-bird-b");
        const birdC = root.querySelector(".scene-bird-c");
        if (birdA) gsap.to(birdA, { x: 76, y: -16, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });
        if (birdB) gsap.to(birdB, { x: -46, y: 14, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
        if (birdC) gsap.to(birdC, { x: 38, y: -10, duration: 13, repeat: -1, yoyo: true, ease: "sine.inOut" });

        const skyLayer = root.querySelector("[data-scene-layer='sky']");
        const farLayer = root.querySelector("[data-scene-layer='far']");
        const midLayer = root.querySelector("[data-scene-layer='mid']");
        const nearLayer = root.querySelector("[data-scene-layer='near']");
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        scrollTl
          .to(skyLayer, { yPercent: 7, ease: "none" }, 0)
          .to(farLayer, { yPercent: 3, ease: "none" }, 0)
          .to(midLayer, { yPercent: -5, ease: "none" }, 0)
          .to(nearLayer, { yPercent: -9, ease: "none" }, 0);

        if (window.matchMedia("(pointer: fine)").matches) {
          const movers: Mover[] = gsap.utils
            .toArray<SVGGElement>("[data-scene-depth]", root)
            .map((element) => ({
              depth: Number(element.dataset.sceneDepth ?? "0.3"),
              xTo: gsap.quickTo(element, "x", { duration: 0.9, ease: "power3.out" }),
              yTo: gsap.quickTo(element, "y", { duration: 0.9, ease: "power3.out" }),
            }));

          const onPointerMove = (event: PointerEvent) => {
            const rect = hero.getBoundingClientRect();
            const inside =
              event.clientX >= rect.left &&
              event.clientX <= rect.right &&
              event.clientY >= rect.top &&
              event.clientY <= rect.bottom;
            const nx = inside ? (event.clientX - rect.left) / rect.width - 0.5 : 0;
            const ny = inside ? (event.clientY - rect.top) / rect.height - 0.5 : 0;
            movers.forEach((mover) => {
              mover.xTo(nx * 48 * mover.depth);
              mover.yTo(ny * 26 * mover.depth);
            });
          };

          const reset = () => {
            movers.forEach((mover) => {
              mover.xTo(0);
              mover.yTo(0);
            });
          };

          window.addEventListener("pointermove", onPointerMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", reset);

          return () => {
            window.removeEventListener("pointermove", onPointerMove);
            document.documentElement.removeEventListener("pointerleave", reset);
          };
        }

        return undefined;
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="hero-scene" aria-hidden="true">
      <FieldScene uid="hero" variant="day" />
      <LeafDrift className="hero-leaves" count={18} colors={DAY_LEAF_COLORS} speed={1} />
    </div>
  );
}
