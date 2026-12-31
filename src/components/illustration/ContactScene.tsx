"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useAtmosphere } from "@/components/AtmosphereProvider";
import { FieldScene } from "./FieldScene";
import { LeafDrift, leafColorsFor, leafCountFor } from "./LeafDrift";

export function ContactScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { season, time } = useAtmosphere();
  const night = time === "night";

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ambient: gsap.core.Tween[] = [];

        const clouds = gsap.utils.toArray<SVGGElement>(".scene-cloud", root);
        clouds.forEach((cloud, index) => {
          ambient.push(
            gsap.to(cloud, {
              x: (index % 2 === 0 ? 1 : -1) * (18 + (index % 3) * 6),
              duration: 26 + index * 4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -index * 4,
            }),
          );
        });

        const swayers = gsap.utils.toArray<SVGGElement>("[data-sway]", root);
        swayers.forEach((element, index) => {
          const originX = element.dataset.originX;
          const originY = element.dataset.originY;
          const amount = Number(element.dataset.swayAmount ?? "0.7");
          if (!originX || !originY) return;
          gsap.set(element, { svgOrigin: `${originX} ${originY}` });
          ambient.push(
            gsap.to(element, {
              rotation: amount,
              duration: 4 + (index % 5) * 0.55,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -((index % 6) * 0.6),
            }),
          );
        });

        const sunPulse = root.querySelector<SVGGElement>(".scene-sun-pulse");
        if (sunPulse) {
          ambient.push(
            gsap.to(sunPulse, {
              scale: 1.035,
              transformOrigin: "50% 50%",
              opacity: 0.92,
              duration: 6.5,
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
              x: (index % 2 === 0 ? 1 : -1) * (8 + (index % 3) * 4),
              y: -(6 + (index % 3) * 4),
              duration: 7.4 + (index % 4) * 1.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: -index * 1.9,
            }),
          );
        });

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
        observer.observe(root);
        const onVisibility = () => syncAmbient();
        document.addEventListener("visibilitychange", onVisibility);

        let removePointer: (() => void) | undefined;
        if (window.matchMedia("(pointer: fine)").matches) {
          const movers = gsap.utils.toArray<SVGGElement>("[data-scene-depth]", root).map((element) => ({
            depth: Number(element.dataset.sceneDepth ?? "0.3"),
            xTo: gsap.quickTo(element, "x", { duration: 1.1, ease: "power3.out" }),
            yTo: gsap.quickTo(element, "y", { duration: 1.1, ease: "power3.out" }),
          }));

          const onPointerMove = (event: PointerEvent) => {
            const rect = root.getBoundingClientRect();
            const inside =
              event.clientX >= rect.left &&
              event.clientX <= rect.right &&
              event.clientY >= rect.top &&
              event.clientY <= rect.bottom;
            const nx = inside ? (event.clientX - rect.left) / rect.width - 0.5 : 0;
            const ny = inside ? (event.clientY - rect.top) / rect.height - 0.5 : 0;
            movers.forEach((mover) => {
              mover.xTo(nx * 36 * mover.depth);
              mover.yTo(ny * 18 * mover.depth);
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
    <div ref={rootRef} className="contact-scene" aria-hidden="true">
      <FieldScene key={`${season}-${time}`} uid="contact" season={season} time={time} />
      <LeafDrift
        key={`contact-leaves-${season}-${time}`}
        className="contact-leaves"
        count={leafCountFor(season, time, 14)}
        colors={leafColorsFor(season, time)}
        speed={season === "rainy" ? 0.95 : 0.72}
        opacity={night ? 0.66 : 0.86}
        seed={73}
      />
    </div>
  );
}
