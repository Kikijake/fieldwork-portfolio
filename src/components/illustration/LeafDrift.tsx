"use client";

import { useEffect, useRef } from "react";
import type { Season, SceneTime } from "@/lib/atmosphere";

export const DAY_LEAF_COLORS = ["#E9B44C", "#C9684A", "#A8C66C", "#4F8A5B", "#245C43", "#F0D9A0"];
export const COOL_DAY_LEAF_COLORS = ["#E3C273", "#C98B5E", "#9FBE86", "#5E9173", "#3A6A5B", "#EFE3C2"];
export const COOL_NIGHT_LEAF_COLORS = ["#B59A63", "#8E6C56", "#6F8A72", "#476558", "#2C443F", "#B9B49E"];
export const HOT_DAY_LEAF_COLORS = ["#F26B3A", "#E0432C", "#FFA756", "#E9B44C", "#B85A36", "#F6D3A0"];
export const HOT_NIGHT_LEAF_COLORS = ["#C05A3A", "#9C3B2C", "#DB7B48", "#B58A47", "#8A4631", "#D8C7A0"];
export const RAINY_DAY_LEAF_COLORS = ["#3D765C", "#5E9773", "#6C9C7E", "#8AB98C", "#B7DABD", "#4A7D65"];
export const RAINY_NIGHT_LEAF_COLORS = ["#255046", "#386A59", "#6E9A86", "#1B3A37", "#3E606E", "#8FA9A0"];

export function leafColorsFor(season: Season, time: SceneTime): readonly string[] {
  if (season === "hot") return time === "night" ? HOT_NIGHT_LEAF_COLORS : HOT_DAY_LEAF_COLORS;
  if (season === "rainy") return time === "night" ? RAINY_NIGHT_LEAF_COLORS : RAINY_DAY_LEAF_COLORS;
  return time === "night" ? COOL_NIGHT_LEAF_COLORS : COOL_DAY_LEAF_COLORS;
}

/** Fewer drifting petals in rain; hot season keeps a lively drift of padauk blossom. */
export function leafCountFor(season: Season, time: SceneTime, base = 18): number {
  const nightFactor = time === "night" ? 0.78 : 1;
  if (season === "rainy") return Math.round(base * 0.45 * nightFactor);
  if (season === "hot") return Math.round(base * 1.05 * nightFactor);
  return Math.round(base * nightFactor);
}

type LeafDriftProps = {
  className?: string;
  count?: number;
  colors?: readonly string[];
  opacity?: number;
  speed?: number;
  seed?: number;
};

type Particle = {
  x: number;
  y: number;
  scale: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  sway: number;
  phase: number;
  swaySpeed: number;
  alpha: number;
  sprite: number;
};

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function makeSprite(color: string, shape: number) {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const context = sprite.getContext("2d");
  if (!context) return sprite;
  context.translate(32, 32);
  context.fillStyle = color;
  context.beginPath();
  if (shape === 0) {
    context.moveTo(0, -23);
    context.bezierCurveTo(17, -17, 22, 6, 0, 24);
    context.bezierCurveTo(-22, 6, -17, -17, 0, -23);
  } else {
    context.moveTo(0, -25);
    context.bezierCurveTo(12, -14, 13, 11, 0, 25);
    context.bezierCurveTo(-13, 11, -12, -14, 0, -25);
  }
  context.fill();
  context.strokeStyle = "rgba(20, 42, 32, 0.26)";
  context.lineWidth = 1.4;
  context.beginPath();
  context.moveTo(0, -18);
  context.lineTo(0, 27);
  context.stroke();
  return sprite;
}

export function LeafDrift({
  className = "",
  count = 18,
  colors = DAY_LEAF_COLORS,
  opacity = 0.9,
  speed = 1,
  seed = 2026,
}: LeafDriftProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let running = false;
    let inView = true;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let lastTime = 0;
    let currentCount = 0;

    const sprites: HTMLCanvasElement[] = [];
    colors.forEach((color) => {
      sprites.push(makeSprite(color, 0), makeSprite(color, 1));
    });

    const makeParticle = (random: () => number, initial: boolean): Particle => {
      const scale = 0.36 + random() * 0.5;
      return {
        x: random() * width,
        y: initial ? random() * height : -50 - random() * 80,
        scale,
        vy: (26 + random() * 42) * speed * (0.7 + scale * 0.5),
        vx: (8 + random() * 24) * speed,
        rot: random() * Math.PI * 2,
        vr: (random() - 0.5) * 1.7,
        sway: 12 + random() * 26,
        phase: random() * Math.PI * 2,
        swaySpeed: 0.55 + random() * 1.05,
        alpha: 0.52 + random() * 0.46,
        sprite: Math.floor(random() * sprites.length),
      };
    };

    const seedParticles = () => {
      const nextCount = width < 720 ? Math.max(6, Math.round(count * 0.58)) : count;
      if (nextCount === currentCount && particles.length === nextCount) return;
      currentCount = nextCount;
      const random = seededRandom(seed + nextCount);
      particles = Array.from({ length: nextCount }, () => makeParticle(random, true));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const clear = () => {
      context.clearRect(0, 0, width, height);
    };

    const frame = (time: number) => {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      if (!inView || document.hidden) {
        lastTime = time;
        return;
      }
      const delta = Math.min(0.05, (time - lastTime) / 1000 || 0);
      lastTime = time;
      clear();

      for (const particle of particles) {
        particle.phase += delta * particle.swaySpeed;
        particle.y += particle.vy * delta;
        particle.x += (particle.vx + Math.cos(particle.phase) * particle.sway * 0.55) * delta;
        particle.rot += particle.vr * delta;
        if (particle.y > height + 60) {
          const random = seededRandom(seed + Math.floor(time) + Math.floor(particle.x * 7));
          Object.assign(particle, makeParticle(random, false));
          particle.x = random() * (width + 120) - 60;
        }
        if (particle.x > width + 80) particle.x = -60;
        if (particle.x < -90) particle.x = width + 40;
        const sprite = sprites[particle.sprite];
        if (!sprite) continue;
        context.save();
        context.globalAlpha = particle.alpha * opacity;
        context.translate(particle.x, particle.y);
        context.rotate(particle.rot + Math.sin(particle.phase) * 0.3);
        context.scale(particle.scale, particle.scale * (0.72 + Math.abs(Math.sin(particle.phase * 0.7)) * 0.3));
        context.drawImage(sprite, -32, -32);
        context.restore();
      }
    };

    const start = () => {
      if (running || motionQuery.matches) return;
      running = true;
      lastTime = performance.now();
      raf = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
      clear();
    };

    const onMotionChange = () => {
      if (motionQuery.matches) stop();
      else start();
    };

    const onVisibility = () => {
      lastTime = performance.now();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) clear();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(canvas);

    resize();
    start();
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [colors, count, opacity, seed, speed]);

  return <canvas ref={canvasRef} className={`leaf-drift ${className}`} aria-hidden="true" />;
}
