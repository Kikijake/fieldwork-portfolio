"use client";

import { useEffect, useRef, useState } from "react";
import {
  SCENE_TIMES,
  SEASONS,
  SEASON_LABELS,
  SEASON_RANGES,
  TIME_LABELS,
  TIME_RANGES,
  isSeasonAvailable,
} from "@/lib/atmosphere";
import { useAtmosphere } from "@/components/AtmosphereProvider";
import { ChevronDownIcon, MoonIcon, SunIcon } from "@/components/ui/Icons";

function AtmosphereControls({ idPrefix }: { idPrefix: string }) {
  const { atmosphere, season, time, setManual, setAuto } = useAtmosphere();

  return (
    <div className="atmo-controls">
      <div className="atmo-controls__row">
        <span className="atmo-controls__label" id={`${idPrefix}-season`}>
          Season
        </span>
        <div className="atmo-seg" role="group" aria-labelledby={`${idPrefix}-season`}>
          {SEASONS.map((option) => {
            const available = isSeasonAvailable(option);
            return (
              <button
                key={option}
                type="button"
                className="atmo-seg__btn"
                aria-pressed={season === option}
                disabled={!available}
                title={
                  available
                    ? `${SEASON_LABELS[option]} · ${SEASON_RANGES[option]}`
                    : `${SEASON_LABELS[option]} · ${SEASON_RANGES[option]} — arriving after the Cool review`
                }
                onClick={() => {
                  if (available) setManual(option, time);
                }}
              >
                {SEASON_LABELS[option]}
                {!available && <span className="atmo-seg__soon">soon</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="atmo-controls__row">
        <span className="atmo-controls__label" id={`${idPrefix}-light`}>
          Light
        </span>
        <div className="atmo-seg" role="group" aria-labelledby={`${idPrefix}-light`}>
          {SCENE_TIMES.map((option) => (
            <button
              key={option}
              type="button"
              className="atmo-seg__btn"
              aria-pressed={time === option}
              title={`${TIME_LABELS[option]} · ${TIME_RANGES[option]} Yangon time`}
              onClick={() => setManual(season, option)}
            >
              {option === "day" ? (
                <SunIcon width={15} height={15} />
              ) : (
                <MoonIcon width={15} height={15} />
              )}
              {TIME_LABELS[option]}
            </button>
          ))}
        </div>
      </div>

      <div className="atmo-controls__foot">
        <button
          type="button"
          className="atmo-auto"
          aria-pressed={atmosphere.mode === "auto"}
          title="Follow Yangon time (GMT+6:30)"
          onClick={setAuto}
        >
          <span className="atmo-auto__dot" aria-hidden="true" />
          Auto · Yangon
        </button>
        <span className="atmo-controls__now" aria-live="polite">
          {SEASON_LABELS[season]} · {TIME_LABELS[time]}
        </span>
      </div>

      <p className="atmo-controls__note">
        Auto follows Yangon time (GMT+6:30). Hot Mar–mid May · Rainy mid May–Oct · Cool Nov–Feb.
      </p>
    </div>
  );
}

export function AtmosphereSwitcher() {
  const { atmosphere, season, time } = useAtmosphere();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="atmo" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="atmo__trigger"
        aria-expanded={open}
        aria-controls="atmo-popover"
        aria-haspopup="dialog"
        title={
          atmosphere.mode === "auto"
            ? "Scene atmosphere · following Yangon time"
            : "Scene atmosphere · manual choice"
        }
        onClick={() => setOpen((value) => !value)}
      >
        {time === "night" ? (
          <MoonIcon width={16} height={16} />
        ) : (
          <SunIcon width={16} height={16} />
        )}
        <span className="atmo__trigger-label">
          {SEASON_LABELS[season]} · {TIME_LABELS[time]}
        </span>
        {atmosphere.mode === "auto" && <span className="atmo__mode-dot" aria-hidden="true" />}
        <span className="sr-only">
          {atmosphere.mode === "auto" ? ", following Yangon time" : ", manual choice"}
        </span>
        <ChevronDownIcon className="atmo__chevron" width={14} height={14} />
      </button>

      {open && (
        <div id="atmo-popover" className="atmo__popover" role="dialog" aria-label="Scene atmosphere">
          <AtmosphereControls idPrefix="desktop-atmo" />
        </div>
      )}
    </div>
  );
}

export function MobileAtmosphere() {
  return (
    <div className="mobile-menu__atmo">
      <span className="mobile-menu__label">Atmosphere</span>
      <AtmosphereControls idPrefix="mobile-atmo" />
    </div>
  );
}
