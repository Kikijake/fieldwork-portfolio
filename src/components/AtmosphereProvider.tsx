"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ATMOSPHERE_STORAGE_KEY,
  DEFAULT_ATMOSPHERE,
  getAutoAtmosphere,
  isSeasonAvailable,
  readSavedChoice,
  resolveAtmosphere,
  writeSavedChoice,
  applyAtmosphereToDocument,
  type AtmosphereChoice,
  type ResolvedAtmosphere,
  type SceneTime,
  type Season,
} from "@/lib/atmosphere";

type AtmosphereContextValue = {
  atmosphere: ResolvedAtmosphere;
  season: Season;
  time: SceneTime;
  setManual: (season: Season, time: SceneTime) => void;
  setAuto: () => void;
};

const AtmosphereContext = createContext<AtmosphereContextValue | null>(null);

/* --------------------------------------------------------------------------
   Tiny external store so the pre-paint script, the UI and every scene share
   one resolved atmosphere. Server rendering always uses DEFAULT_ATMOSPHERE;
   the client switches to the real Yangon time / saved choice after hydration.
   -------------------------------------------------------------------------- */

let savedChoice: AtmosphereChoice | null = null;
let snapshot: ResolvedAtmosphere = DEFAULT_ATMOSPHERE;
let snapshotKey = "";
const listeners = new Set<() => void>();

function currentChoice(): AtmosphereChoice {
  if (savedChoice === null) savedChoice = readSavedChoice();
  return savedChoice;
}

function refreshSnapshot(): ResolvedAtmosphere {
  const choice = currentChoice();
  const now = new Date();
  const auto = getAutoAtmosphere(now);
  const key =
    choice.mode === "manual"
      ? `manual|${choice.season}|${choice.time}|${auto.season}|${auto.time}`
      : `auto|${auto.season}|${auto.time}`;
  if (key === snapshotKey) return snapshot;
  snapshotKey = key;
  snapshot = resolveAtmosphere(now, choice);
  return snapshot;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);

  const checkForBoundary = () => {
    const before = snapshot;
    if (refreshSnapshot() !== before) onStoreChange();
  };

  const interval = window.setInterval(checkForBoundary, 30000);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== ATMOSPHERE_STORAGE_KEY) return;
    savedChoice = readSavedChoice();
    refreshSnapshot();
    onStoreChange();
  };

  const onVisibility = () => {
    if (!document.hidden) checkForBoundary();
  };

  window.addEventListener("storage", onStorage);
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    listeners.delete(onStoreChange);
    window.clearInterval(interval);
    window.removeEventListener("storage", onStorage);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

function getSnapshot() {
  return refreshSnapshot();
}

function getServerSnapshot() {
  return DEFAULT_ATMOSPHERE;
}

export function AtmosphereProvider({ children }: { children: ReactNode }) {
  const atmosphere = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyAtmosphereToDocument(atmosphere);
  }, [atmosphere]);

  const setManual = useCallback((season: Season, time: SceneTime) => {
    const next: AtmosphereChoice = {
      mode: "manual",
      season: isSeasonAvailable(season) ? season : "cool",
      time,
    };
    writeSavedChoice(next);
    savedChoice = next;
    refreshSnapshot();
    emit();
  }, []);

  const setAuto = useCallback(() => {
    const next: AtmosphereChoice = { mode: "auto" };
    writeSavedChoice(next);
    savedChoice = next;
    refreshSnapshot();
    emit();
  }, []);

  const value = useMemo<AtmosphereContextValue>(
    () => ({
      atmosphere,
      season: atmosphere.season,
      time: atmosphere.time,
      setManual,
      setAuto,
    }),
    [atmosphere, setAuto, setManual],
  );

  return <AtmosphereContext.Provider value={value}>{children}</AtmosphereContext.Provider>;
}

export function useAtmosphere() {
  const value = useContext(AtmosphereContext);
  if (!value) {
    throw new Error("useAtmosphere must be used inside AtmosphereProvider");
  }
  return value;
}
