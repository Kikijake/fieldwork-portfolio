export type Season = "cool" | "hot" | "rainy";
export type SceneTime = "day" | "night";
export type AtmosphereMode = "auto" | "manual";

export type AtmosphereChoice =
  | { mode: "auto" }
  | { mode: "manual"; season: Season; time: SceneTime };

export type ResolvedAtmosphere = {
  /** Season currently applied to the site. */
  season: Season;
  /** Season asked for by the saved choice (may be unavailable until built). */
  requestedSeason: Season;
  /** What Yangon's date would pick on its own. */
  autoSeason: Season;
  time: SceneTime;
  autoTime: SceneTime;
  mode: AtmosphereMode;
};

export type AppliedAtmosphere = {
  season: Season;
  time: SceneTime;
  mode: AtmosphereMode;
};

export const SEASONS: readonly Season[] = ["cool", "hot", "rainy"];
export const SCENE_TIMES: readonly SceneTime[] = ["day", "night"];
/** Every season scene is built; kept as a guard for saved choices and the prepaint script. */
export const AVAILABLE_SEASONS: readonly Season[] = ["cool", "hot", "rainy"];

export const SEASON_LABELS: Record<Season, string> = {
  cool: "Cool",
  hot: "Hot",
  rainy: "Rainy",
};

export const SEASON_RANGES: Record<Season, string> = {
  cool: "Nov – Feb",
  hot: "Mar – mid May",
  rainy: "mid May – Oct",
};

export const TIME_LABELS: Record<SceneTime, string> = {
  day: "Day",
  night: "Night",
};

export const TIME_RANGES: Record<SceneTime, string> = {
  day: "06:00 – 18:00",
  night: "18:00 – 06:00",
};

export const ATMOSPHERE_STORAGE_KEY = "fieldwork-atmosphere-v1";

export const DEFAULT_ATMOSPHERE: ResolvedAtmosphere = {
  season: "cool",
  requestedSeason: "cool",
  autoSeason: "cool",
  time: "day",
  autoTime: "day",
  mode: "auto",
};

const THEME_COLORS: Record<string, string> = {
  "cool-day": "#8fc2d8",
  "cool-night": "#0b1d35",
  "hot-day": "#f1c27b",
  "hot-night": "#1c1b2e",
  "rainy-day": "#91a9b7",
  "rainy-night": "#10212b",
};

export function isSeasonAvailable(season: Season) {
  return AVAILABLE_SEASONS.includes(season);
}

/**
 * Yangon observes Myanmar Standard Time (UTC+06:30) year-round.
 * Shifting the timestamp and reading UTC parts avoids host-timezone drift.
 */
export function getYangonParts(date: Date) {
  const shifted = new Date(date.getTime() + 6.5 * 60 * 60 * 1000);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

export function getSeasonForYangonDate(month: number, day: number): Season {
  if (month === 3 || month === 4) return "hot";
  if (month === 5) return day <= 15 ? "hot" : "rainy";
  if (month >= 6 && month <= 10) return "rainy";
  return "cool";
}

export function getTimeForYangonHour(hour: number): SceneTime {
  return hour >= 6 && hour < 18 ? "day" : "night";
}

export function getAutoAtmosphere(date: Date): { season: Season; time: SceneTime } {
  const parts = getYangonParts(date);
  return {
    season: getSeasonForYangonDate(parts.month, parts.day),
    time: getTimeForYangonHour(parts.hour),
  };
}

export function resolveAtmosphere(date: Date, choice: AtmosphereChoice): ResolvedAtmosphere {
  const auto = getAutoAtmosphere(date);

  if (choice.mode === "manual") {
    return {
      season: isSeasonAvailable(choice.season) ? choice.season : "cool",
      requestedSeason: choice.season,
      autoSeason: auto.season,
      time: choice.time,
      autoTime: auto.time,
      mode: "manual",
    };
  }

  return {
    season: isSeasonAvailable(auto.season) ? auto.season : "cool",
    requestedSeason: auto.season,
    autoSeason: auto.season,
    time: auto.time,
    autoTime: auto.time,
    mode: "auto",
  };
}

export function readSavedChoice(): AtmosphereChoice {
  if (typeof window === "undefined") return { mode: "auto" };
  try {
    const raw = window.localStorage.getItem(ATMOSPHERE_STORAGE_KEY);
    if (!raw) return { mode: "auto" };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { mode: "auto" };
    const candidate = parsed as Partial<{ mode: string; season: string; time: string }>;
    if (candidate.mode !== "manual") return { mode: "auto" };
    if (!SEASONS.includes(candidate.season as Season)) return { mode: "auto" };
    if (!SCENE_TIMES.includes(candidate.time as SceneTime)) return { mode: "auto" };
    return {
      mode: "manual",
      season: candidate.season as Season,
      time: candidate.time as SceneTime,
    };
  } catch {
    return { mode: "auto" };
  }
}

export function writeSavedChoice(choice: AtmosphereChoice) {
  if (typeof window === "undefined") return;
  try {
    if (choice.mode === "auto") {
      window.localStorage.removeItem(ATMOSPHERE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(ATMOSPHERE_STORAGE_KEY, JSON.stringify(choice));
    }
  } catch {
    // Storage can be blocked; the in-memory choice still works for this visit.
  }
}

export function applyAtmosphereToDocument({ season, time, mode }: AppliedAtmosphere) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.season = season;
  root.dataset.time = time;
  root.dataset.atmosphereMode = mode;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = THEME_COLORS[`${season}-${time}`] ?? "#8fc2d8";
  }
}

/**
 * Runs before first paint in the document head so static HTML never flashes
 * the wrong sky or page theme. Keep the season, time and storage logic in
 * sync with resolveAtmosphere() / readSavedChoice().
 */
export const ATMOSPHERE_PREPAINT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  ATMOSPHERE_STORAGE_KEY,
)};var h=document.documentElement;var n=new Date(Date.now()+6.5*36e5);var m=n.getUTCMonth()+1;var d=n.getUTCDate();var hr=n.getUTCHours();var s=(m===3||m===4)?"hot":(m===5?(d<=15?"hot":"rainy"):(m>=11||m<=2?"cool":"rainy"));var t=(hr>=6&&hr<18)?"day":"night";var mode="auto";var saved=null;try{saved=JSON.parse(localStorage.getItem(k)||"null");}catch(e){}if(saved&&saved.mode==="manual"){if(["hot","rainy","cool"].indexOf(saved.season)>=0)s=saved.season;if(saved.time==="day"||saved.time==="night")t=saved.time;mode="manual";}if(${JSON.stringify(
  AVAILABLE_SEASONS,
)}.indexOf(s)<0)s="cool";h.dataset.season=s;h.dataset.time=t;h.dataset.atmosphereMode=mode;}catch(e){var r=document.documentElement;r.dataset.season="cool";r.dataset.time="day";r.dataset.atmosphereMode="auto";}})();`;
