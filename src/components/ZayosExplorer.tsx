"use client";

import { useState } from "react";
import Image from "next/image";
import { zayosHotspots } from "@/content/projects";

export function ZayosExplorer() {
  const [active, setActive] = useState(0);
  const current = zayosHotspots[active];

  return (
    <div className="zayos-explorer">
      <div className="zayos-explorer__intro" data-reveal>
        <p className="section-kicker section-kicker--light">Inside the workspace</p>
        <h3>Four places where the details changed.</h3>
        <p>
          A look at the Commerce Workspace, with notes on the work underneath. Tap a marker or choose a
          note to read what changed — and what the evidence does, and does not, claim.
        </p>
      </div>

      <div className="zayos-explorer__layout">
        <div className="zayos-explorer__shot" data-reveal data-reveal-y="34">
          <div className="browser-frame browser-frame--dark">
            <div className="browser-frame__bar" aria-hidden="true">
              <span className="browser-frame__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="browser-frame__url">ZayOS · Commerce Workspace</span>
            </div>
            <div className="zayos-explorer__canvas">
              <Image
                src="/media/zayos-workspace.webp"
                alt="ZayOS Commerce Workspace dashboard showing commerce overview cards, a needs-attention queue, conversation queue and today's payment pulse"
                width={1440}
                height={1714}
                sizes="(max-width: 1023px) 100vw, 62vw"
                className="zayos-explorer__image"
              />
              {zayosHotspots.map((hotspot, index) => (
                <button
                  key={hotspot.id}
                  type="button"
                  className="hotspot"
                  data-active={index === active}
                  data-flip={hotspot.x > 45}
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onClick={() => setActive(index)}
                  aria-pressed={index === active}
                  aria-controls="zayos-detail"
                  aria-label={`Show detail: ${hotspot.title}`}
                >
                  <span className="hotspot__pin" aria-hidden="true">
                    <span className="hotspot__pulse" />
                    <span className="hotspot__dot">{index + 1}</span>
                  </span>
                  <span className="hotspot__label">{hotspot.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="zayos-explorer__panel" data-reveal data-reveal-y="34">
          <div className="explorer-tabs" role="group" aria-label="Choose a ZayOS detail">
            {zayosHotspots.map((hotspot, index) => (
              <button
                key={hotspot.id}
                type="button"
                className="explorer-tab"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {hotspot.label}
              </button>
            ))}
          </div>

          <div className="explorer-detail" id="zayos-detail" key={current.id} aria-live="polite">
            <p className="explorer-detail__count">
              Note {String(active + 1).padStart(2, "0")} / {String(zayosHotspots.length).padStart(2, "0")}
            </p>
            <h4>{current.title}</h4>
            <p>{current.body}</p>
            <p className="explorer-detail__evidence">
              <span>Evidence note</span>
              {current.evidence}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
