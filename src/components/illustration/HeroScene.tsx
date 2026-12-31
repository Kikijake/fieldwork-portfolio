"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useAtmosphere } from "@/components/AtmosphereProvider";
import { FieldScene } from "./FieldScene";
import { LeafDrift, leafColorsFor, leafCountFor } from "./LeafDrift";

type Mover = {
  depth: number;
  xTo: (value: number) => void;
  yTo: (value: number) => void;
};

export function HeroScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { season, time } = useAtmosphere();
  const night = time === "night";

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.closest<HTMLElement>("[data-hero-section]") ?? root;
        const ambient: gsap.core.Tween[] = [];

        gsap.fromTo(
          root,
          { scale: 1.045, transformOrigin: "50% 72%" },
          { scale: 1, duration: 2.8, ease: "power2.out", clearProps: "transform" },
        );

        const clouds = gsap.utils.toArray<SVGGElement>(".scene-cloud", root);
        clouds.forEach((cloud, index) => {
          const direction = index % 2 === 0 ? 1 : -1;
          ambient.push(
            gsap.to(cloud, {
              x: direction * (20 + (index % 4) * 8),
              duration: 22 + (index % 5) * 4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -index * 3.5,
            }),
          );
        });

        const swayers = gsap.utils.toArray<SVGGElement>("[data-sway]", root);
        swayers.forEach((element, index) => {
          const originX = element.dataset.originX;
          const originY = element.dataset.originY;
          const amount = Number(element.dataset.swayAmount ?? "0.8");
          if (!originX || !originY) return;
          gsap.set(element, { svgOrigin: `${originX} ${originY}` });
          ambient.push(
            gsap.to(element, {
              rotation: amount,
              duration: 3.2 + (index % 5) * 0.42,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -((index % 7) * 0.47),
            }),
          );
        });

        const sunPulse = root.querySelector<SVGGElement>(".scene-sun-pulse");
        if (sunPulse) {
          ambient.push(
            gsap.to(sunPulse, {
              scale: 1.045,
              transformOrigin: "50% 50%",
              opacity: 0.9,
              duration: 5.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
          );
        }

        const balloons = gsap.utils.toArray<SVGGElement>(".scene-balloon", root);
        balloons.forEach((balloon, index) => {
          ambient.push(
            gsap.to(balloon, {
              x: (index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 5),
              y: -(8 + (index % 3) * 5),
              duration: 6.8 + (index % 4) * 1.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -index * 1.7,
            }),
          );
        });

        const birds = [
          { selector: ".scene-bird-a", x: 76, y: -16, duration: 11 },
          { selector: ".scene-bird-b", x: -46, y: 14, duration: 9 },
          { selector: ".scene-bird-c", x: 38, y: -10, duration: 13 },
        ];
        birds.forEach((bird) => {
          const element = root.querySelector(bird.selector);
          if (!element) return;
          ambient.push(
            gsap.to(element, {
              x: bird.x,
              y: bird.y,
              duration: bird.duration,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
          );
        });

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

        /* Ambient loops rest while the hero is offscreen or the tab is hidden. */
        let inView = false;
        const syncAmbient = () => {
          const play = inView && !document.hidden;
          root.dataset.inView = play ? "true" : "false";
          ambient.forEach((tween) => (play ? tween.resume() : tween.pause()));
        };
        const observer = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? false;
            syncAmbient();
          },
          { rootMargin: "80px" },
        );
        observer.observe(hero);
        const onVisibility = () => syncAmbient();
        document.addEventListener("visibilitychange", onVisibility);

        let removePointer: (() => void) | undefined;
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
          removePointer = () => {
            window.removeEventListener("pointermove", onPointerMove);
            document.documentElement.removeEventListener("pointerleave", reset);
          };
        }

        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", onVisibility);
          removePointer?.();
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [season, time], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="hero-scene" aria-hidden="true">
      <FieldScene key={`${season}-${time}`} uid="hero" season={season} time={time} />
      <LeafDrift
        key={`hero-leaves-${season}-${time}`}
        className="hero-leaves"
        count={leafCountFor(season, time, 18)}
        colors={leafColorsFor(season, time)}
        opacity={night ? 0.72 : 0.9}
        speed={season === "rainy" ? 1.35 : 1}
      />
    </div>
  );
}
