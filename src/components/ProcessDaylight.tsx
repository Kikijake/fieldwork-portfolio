"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const ARC_START = { x: 92, y: 382 };
const ARC_CONTROL = { x: 260, y: 60 };
const ARC_END = { x: 428, y: 382 };

function pointOnArc(t: number) {
  const inv = 1 - t;
  return {
    x: inv * inv * ARC_START.x + 2 * inv * t * ARC_CONTROL.x + t * t * ARC_END.x,
    y: inv * inv * ARC_START.y + 2 * inv * t * ARC_CONTROL.y + t * t * ARC_END.y,
  };
}

export function ProcessDaylight() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<SVGGElement>(null);
  const warmRef = useRef<SVGRectElement>(null);
  const progressRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const sun = sunRef.current;
      const warm = warmRef.current;
      const progress = progressRef.current;
      const section = root?.closest<HTMLElement>("section");
      if (!root || !sun || !warm || !progress || !section) return;

      const setProgress = (value: number) => {
        const t = Math.min(1, Math.max(0, value));
        const point = pointOnArc(t);
        gsap.set(sun, { x: point.x - ARC_START.x, y: point.y - ARC_START.y });
        gsap.set(warm, { opacity: t * 0.58 });
        gsap.set(progress, { scaleX: 0.07 + t * 0.93, transformOrigin: "left center" });
      };

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const conditions = context.conditions as { reduce: boolean; motion: boolean };
          if (conditions.reduce) {
            setProgress(0.68);
            return;
          }

          setProgress(0);
          const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]", section);
          if (steps.length === 0) return;

          ScrollTrigger.create({
            trigger: steps[0],
            start: "top 68%",
            endTrigger: steps[steps.length - 1],
            end: "bottom 62%",
            onUpdate: (self) => setProgress(self.progress),
            onRefresh: (self) => setProgress(self.progress),
          });

          steps.forEach((step) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 68%",
              end: "bottom 62%",
              onToggle: (self) => {
                step.classList.toggle("is-active", self.isActive);
                if (self.isActive) step.classList.remove("is-past");
              },
              onLeave: () => {
                step.classList.remove("is-active");
                step.classList.add("is-past");
              },
              onEnterBack: () => {
                step.classList.remove("is-past");
              },
            });
          });
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="daylight" aria-hidden="true">
      <div className="daylight__card">
        <div className="daylight__top">
          <span>A day in the field</span>
          <span>First light → handover</span>
        </div>

        <svg className="daylight__svg" viewBox="0 0 520 560" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <linearGradient id="daylight-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8FC5E0" />
              <stop offset="52%" stopColor="#C8E0E1" />
              <stop offset="100%" stopColor="#F7E5BC" />
            </linearGradient>
            <linearGradient id="daylight-warm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2B45E" />
              <stop offset="55%" stopColor="#E9A052" />
              <stop offset="100%" stopColor="#D9854F" />
            </linearGradient>
            <radialGradient id="daylight-sun" cx="42%" cy="38%" r="68%">
              <stop offset="0%" stopColor="#FFFBE9" />
              <stop offset="70%" stopColor="#FFE294" />
              <stop offset="100%" stopColor="#FFD27A" />
            </radialGradient>
            <radialGradient id="daylight-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#FFE6A4" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFE6A4" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="daylight-hill-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9BC087" />
              <stop offset="100%" stopColor="#6FA272" />
            </linearGradient>
            <linearGradient id="daylight-hill-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#79AB73" />
              <stop offset="100%" stopColor="#4E8760" />
            </linearGradient>
            <linearGradient id="daylight-hill-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A885E" />
              <stop offset="100%" stopColor="#245C43" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="520" height="560" fill="url(#daylight-sky)" />
          <rect ref={warmRef} x="0" y="0" width="520" height="560" fill="url(#daylight-warm)" opacity="0" />

          <g opacity="0.78">
            <path
              d="M52 196 C34 196 32 174 54 170 C58 148 90 144 104 162 C120 142 154 150 158 174 C182 172 192 196 170 196 Z"
              fill="#FBF7EC"
              opacity="0.8"
            />
            <path
              d="M352 142 C336 142 334 124 352 120 C356 102 382 98 394 114 C408 98 436 104 440 124 C460 122 468 142 450 142 Z"
              fill="#FBF7EC"
              opacity="0.62"
            />
          </g>

          <path
            d="M92 382 Q260 60 428 382"
            fill="none"
            stroke="#245C43"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 10"
            opacity="0.35"
          />

          <g ref={sunRef}>
            <g transform="translate(92 382)">
              <circle r="86" fill="url(#daylight-glow)" />
              <circle r="28" fill="url(#daylight-sun)" />
            </g>
          </g>

          <g>
            <path
              d="M-20 408 C74 382 164 388 242 398 C322 408 408 378 540 390 L540 570 L-20 570 Z"
              fill="url(#daylight-hill-far)"
            />
            <g fill="#4F8760" opacity="0.85">
              <circle cx="74" cy="388" r="14" />
              <circle cx="94" cy="394" r="11" />
              <circle cx="66" cy="398" r="9" />
              <circle cx="444" cy="392" r="13" />
              <circle cx="462" cy="398" r="9" />
            </g>
            <path
              d="M-20 444 C104 408 214 426 332 438 C408 446 474 418 540 412 L540 570 L-20 570 Z"
              fill="url(#daylight-hill-mid)"
            />
            <path
              d="M268 428 C246 444 282 462 308 474 C338 488 294 512 268 530 C258 540 252 552 250 570 L292 570 C288 548 302 532 332 518 C378 496 356 476 318 464 C292 456 280 442 282 428 Z"
              fill="#F5E4BA"
              opacity="0.9"
            />
            <path
              d="M-20 492 C112 458 224 478 336 478 C420 478 482 458 540 452 L540 570 L-20 570 Z"
              fill="url(#daylight-hill-front)"
            />
            <g fill="#173F31" opacity="0.75">
              <path d="M28 570 C24 540 14 528 6 512 C24 524 32 540 38 570 Z" />
              <path d="M46 570 C48 536 58 520 72 506 C60 526 58 546 58 570 Z" />
              <path d="M452 570 C448 538 436 524 424 508 C444 520 458 540 462 570 Z" />
              <path d="M476 570 C480 542 492 528 504 516 C494 534 490 550 490 570 Z" />
              <path d="M150 570 C146 548 138 536 128 522 C144 534 154 548 160 570 Z" opacity="0.7" />
              <path d="M384 570 C380 544 372 532 360 516 C378 528 390 546 394 570 Z" opacity="0.7" />
            </g>
            <g fill="#FFF7E4" opacity="0.9">
              <circle cx="96" cy="532" r="3.2" />
              <circle cx="108" cy="540" r="2.3" />
              <circle cx="414" cy="526" r="3" />
              <circle cx="426" cy="536" r="2.2" />
              <circle cx="200" cy="548" r="2.4" />
            </g>
          </g>
        </svg>

        <div className="daylight__bottom">
          <span>Sunrise</span>
          <span className="daylight__track">
            <i ref={progressRef} />
          </span>
          <span>Golden hour</span>
        </div>
      </div>
    </div>
  );
}
