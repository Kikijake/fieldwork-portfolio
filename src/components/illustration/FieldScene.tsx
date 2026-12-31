import type { CSSProperties, ReactNode } from "react";
import type { SceneTime, Season } from "@/lib/atmosphere";

type TreePalette = {
  leaves: [string, string, string, string, string];
  trunk: string;
  trunkLight: string;
  shadow: string;
  snow: [string, string];
  /** Padauk blossom clusters, only present on hot-season trees. */
  blossom?: [string, string, string];
};

type PagodaPalette = {
  gold: string;
  light: string;
  shadow: string;
  base: string;
  trim: string;
};

type BaganPalette = {
  brick: string;
  light: string;
  shadow: string;
  gold: string;
  goldLight: string;
  base: string;
};

type CartPalette = {
  wood: string;
  woodDark: string;
  canopy: string;
  canopyDark: string;
  ox: string;
  oxDark: string;
  oxLight: string;
  horn: string;
  cloth: string;
  skin: string;
  hat: string;
};

type ScenePalette = {
  skyTop: string;
  skyMid: string;
  skyLow: string;
  sunCore: string;
  sunEdge: string;
  glow: string;
  glowOpacity: number;
  celestial: "sun" | "moon" | "veiled";
  starColor: string;
  cloud: string;
  cloudShade: string;
  cloudOpacity: number;
  snowCore: string;
  snowShade: string;
  mountainFar: [string, string];
  mountainNear: [string, string];
  mountainHaze: string;
  mountainHazeOpacity: number;
  snowOpacity: number;
  hillFar: [string, string];
  hillSun: [string, string];
  hillMid: [string, string];
  hillFront: [string, string];
  hillDeep: [string, string];
  sunlitOpacity: number;
  terrace: string;
  terraceEdge: string;
  terraceOpacity: number;
  pagoda: PagodaPalette;
  bagan: BaganPalette;
  cart: CartPalette;
  path: [string, string];
  pathShade: string;
  tree: TreePalette;
  fieldShadow: string;
  speck: string;
  grass: [string, string, string, string, string];
  mist: string;
  mistOpacity: number;
  signWood: string;
  signWoodDark: string;
  signText: string;
  lampOn: boolean;
  lampMetal: string;
  lampGlassOff: string;
  lampGlow: string;
  balloonGlow: string;
  water: string;
  waterLight: string;
  waterDeep: string;
  rain: string;
  rainOpacity: number;
  firefly: string;
  umbrella: [string, string, string, string, string, string, string, string];
};

const COOL_DAY: ScenePalette = {
  skyTop: "#6FAFD4",
  skyMid: "#A3D0E2",
  skyLow: "#E4EFE5",
  sunCore: "#FFFCF0",
  sunEdge: "#F6E3AE",
  glow: "#FFF0C4",
  glowOpacity: 0.52,
  celestial: "sun",
  starColor: "#F4F7FF",
  cloud: "#FFFDF7",
  cloudShade: "#B9D4DF",
  cloudOpacity: 1,
  snowCore: "#FFFFFF",
  snowShade: "#B5D1E4",
  mountainFar: ["#7C9EC0", "#A7C4D8"],
  mountainNear: ["#5F87A1", "#88ADB9"],
  mountainHaze: "#DCE9E8",
  mountainHazeOpacity: 0.3,
  snowOpacity: 0.94,
  hillFar: ["#9BC0A2", "#76A890"],
  hillSun: ["#B7CF9B", "#80AB8B"],
  sunlitOpacity: 0.62,
  hillMid: ["#6D9E83", "#4D816B"],
  hillFront: ["#578E73", "#356F5C"],
  hillDeep: ["#3B7460", "#27594B"],
  terrace: "#E5DFA6",
  terraceEdge: "#5D8561",
  terraceOpacity: 0.38,
  pagoda: {
    gold: "#E1A43E",
    light: "#F8D98A",
    shadow: "#B0782F",
    base: "#A47A47",
    trim: "#6D4B29",
  },
  bagan: {
    brick: "#B56A45",
    light: "#E0A070",
    shadow: "#84482E",
    gold: "#E8AB42",
    goldLight: "#F9DD95",
    base: "#A9814F",
  },
  cart: {
    wood: "#A66A3E",
    woodDark: "#5E3B25",
    canopy: "#D9BD83",
    canopyDark: "#98774B",
    ox: "#8C5A3B",
    oxDark: "#67412B",
    oxLight: "#B77F55",
    horn: "#F0E3C4",
    cloth: "#3F6E5A",
    skin: "#C88E62",
    hat: "#E4C27C",
  },
  path: ["#F0E8CE", "#DED0A8"],
  pathShade: "#B9AE8A",
  tree: {
    leaves: ["#234E47", "#336858", "#4A8368", "#78AD7E", "#B2D08B"],
    trunk: "#493B31",
    trunkLight: "#82684E",
    shadow: "#153A33",
    snow: ["#FFFFFF", "#B5D1E4"],
  },
  fieldShadow: "#1B443B",
  speck: "#E7F0DC",
  grass: ["#26554A", "#336955", "#4A8262", "#7AAA70", "#ADC88B"],
  mist: "#F4F9F7",
  mistOpacity: 0.46,
  signWood: "#C49A62",
  signWoodDark: "#654630",
  signText: "#FFF7E4",
  lampOn: false,
  lampMetal: "#55534C",
  lampGlassOff: "#F3E7C6",
  lampGlow: "#FFE2A0",
  balloonGlow: "#FFE2A0",
  water: "#8FC3D6",
  waterLight: "#E4F3F8",
  waterDeep: "#5C93AA",
  rain: "#FFFFFF",
  rainOpacity: 0,
  firefly: "#F4F3A0",
  umbrella: ["#D95D3C", "#E9B44C", "#3F7F8C", "#C9684A", "#E8D8A8", "#4F8A5B", "#D98565", "#6B9CC2"],
};

const COOL_NIGHT: ScenePalette = {
  skyTop: "#081428",
  skyMid: "#122A48",
  skyLow: "#2B4A63",
  sunCore: "#F8F4E2",
  sunEdge: "#D5E1EC",
  glow: "#A9C2EC",
  glowOpacity: 0.4,
  celestial: "moon",
  starColor: "#EEF3FF",
  cloud: "#5E7196",
  cloudShade: "#2D3F63",
  cloudOpacity: 0.5,
  snowCore: "#DDE8F5",
  snowShade: "#8CA8CB",
  mountainFar: ["#2A4563", "#3D5F7C"],
  mountainNear: ["#1E3A52", "#33566C"],
  mountainHaze: "#9BBAD0",
  mountainHazeOpacity: 0.16,
  snowOpacity: 0.62,
  hillFar: ["#275252", "#1E4348"],
  hillSun: ["#2E5E58", "#234B4C"],
  sunlitOpacity: 0.38,
  hillMid: ["#214749", "#183A3F"],
  hillFront: ["#1B3D3E", "#122E34"],
  hillDeep: ["#112C31", "#0B1F25"],
  terrace: "#8AA694",
  terraceEdge: "#A9C0A9",
  terraceOpacity: 0.38,
  pagoda: {
    gold: "#B58A47",
    light: "#D9BC7A",
    shadow: "#70532A",
    base: "#6E542E",
    trim: "#3D2E1B",
  },
  bagan: {
    brick: "#8E5840",
    light: "#B57A58",
    shadow: "#5E3728",
    gold: "#C99A4E",
    goldLight: "#E5C47F",
    base: "#7E6140",
  },
  cart: {
    wood: "#8A603F",
    woodDark: "#3F2D21",
    canopy: "#9F8B66",
    canopyDark: "#65533C",
    ox: "#735341",
    oxDark: "#49362C",
    oxLight: "#947059",
    horn: "#C8C0AE",
    cloth: "#31564C",
    skin: "#9F775A",
    hat: "#B39B6A",
  },
  path: ["#5F7172", "#3C4E52"],
  pathShade: "#0F2025",
  tree: {
    leaves: ["#0E2A2B", "#163937", "#215046", "#346A57", "#7D9E7B"],
    trunk: "#29231F",
    trunkLight: "#59493B",
    shadow: "#061719",
    snow: ["#DDE8F5", "#8CA8CB"],
  },
  fieldShadow: "#051317",
  speck: "#B8CFC4",
  grass: ["#102B2C", "#183937", "#244A40", "#3C6652", "#7E9E7A"],
  mist: "#B7C9DD",
  mistOpacity: 0.16,
  signWood: "#8A6A46",
  signWoodDark: "#3A2B22",
  signText: "#F6EACB",
  lampOn: true,
  lampMetal: "#23242B",
  lampGlassOff: "#F3E7C6",
  lampGlow: "#FFC76B",
  balloonGlow: "#FFC76B",
  water: "#3C5A73",
  waterLight: "#B4CEDD",
  waterDeep: "#22394D",
  rain: "#FFFFFF",
  rainOpacity: 0,
  firefly: "#F4F3A0",
  umbrella: ["#A8563D", "#B88B42", "#356A76", "#9C5C48", "#B4AA88", "#3F7259", "#A56E55", "#587A95"],
};

const HOT_DAY: ScenePalette = {
  skyTop: "#E8A96B",
  skyMid: "#F6D3A0",
  skyLow: "#FCEBCB",
  sunCore: "#FFFCEB",
  sunEdge: "#FFD98A",
  glow: "#FFC46B",
  glowOpacity: 0.62,
  celestial: "sun",
  starColor: "#FFF6E0",
  cloud: "#FFF6E4",
  cloudShade: "#EBC089",
  cloudOpacity: 0.82,
  snowCore: "#FFFFFF",
  snowShade: "#D9C2A0",
  mountainFar: ["#C9916E", "#E6BD9A"],
  mountainNear: ["#A66E58", "#C89478"],
  mountainHaze: "#F8DFBC",
  mountainHazeOpacity: 0.42,
  snowOpacity: 0,
  hillFar: ["#C9AE63", "#A89453"],
  hillSun: ["#F0D07A", "#D4B65E"],
  sunlitOpacity: 0.66,
  hillMid: ["#9E9451", "#7D7C42"],
  hillFront: ["#8B8944", "#676B34"],
  hillDeep: ["#636B32", "#414A24"],
  terrace: "#F6D873",
  terraceEdge: "#B88A3C",
  terraceOpacity: 0.5,
  pagoda: {
    gold: "#E1A43E",
    light: "#F8D98A",
    shadow: "#B0782F",
    base: "#A47A47",
    trim: "#6D4B29",
  },
  bagan: {
    brick: "#B56A45",
    light: "#E0A070",
    shadow: "#84482E",
    gold: "#E8AB42",
    goldLight: "#F9DD95",
    base: "#A9814F",
  },
  cart: {
    wood: "#B4723F",
    woodDark: "#663D22",
    canopy: "#E6CC8E",
    canopyDark: "#9E7A45",
    ox: "#8F5A36",
    oxDark: "#6A4026",
    oxLight: "#BC8252",
    horn: "#F4E7C8",
    cloth: "#B85A36",
    skin: "#C88E62",
    hat: "#E8C47A",
  },
  path: ["#F6E2B3", "#E4C58A"],
  pathShade: "#BC9558",
  tree: {
    leaves: ["#2F4A26", "#456029", "#627730", "#8D9B40", "#C9C25E"],
    trunk: "#4B3523",
    trunkLight: "#81603C",
    shadow: "#2E2710",
    snow: ["#FFF4E0", "#D9C2A0"],
    blossom: ["#F26B3A", "#E0432C", "#FFA756"],
  },
  fieldShadow: "#3D3A1B",
  speck: "#F7E9BC",
  grass: ["#5A612C", "#777735", "#9C8C3C", "#C9A94C", "#E9CF7F"],
  mist: "#FBEAC8",
  mistOpacity: 0.1,
  signWood: "#C79B60",
  signWoodDark: "#68472D",
  signText: "#FFF8E7",
  lampOn: false,
  lampMetal: "#555043",
  lampGlassOff: "#F6E7C2",
  lampGlow: "#FFE2A0",
  balloonGlow: "#FFE2A0",
  water: "#7FD3DF",
  waterLight: "#E9FCFF",
  waterDeep: "#3F9DB2",
  rain: "#FFFFFF",
  rainOpacity: 0,
  firefly: "#F4F3A0",
  umbrella: ["#D95D3C", "#E9B44C", "#3F7F8C", "#C9684A", "#E8D8A8", "#4F8A5B", "#D98565", "#6B9CC2"],
};

const HOT_NIGHT: ScenePalette = {
  skyTop: "#12122B",
  skyMid: "#262146",
  skyLow: "#5B3A4A",
  sunCore: "#FFF4D8",
  sunEdge: "#F0D8A8",
  glow: "#F5C982",
  glowOpacity: 0.32,
  celestial: "moon",
  starColor: "#FFF2D8",
  cloud: "#5B4A68",
  cloudShade: "#2D2540",
  cloudOpacity: 0.5,
  snowCore: "#E8DCC8",
  snowShade: "#A8978A",
  mountainFar: ["#382C4A", "#4C3B54"],
  mountainNear: ["#281F3B", "#423049"],
  mountainHaze: "#C0958A",
  mountainHazeOpacity: 0.16,
  snowOpacity: 0,
  hillFar: ["#4B4230", "#3B3527"],
  hillSun: ["#655430", "#52432A"],
  sunlitOpacity: 0.42,
  hillMid: ["#332F28", "#28261E"],
  hillFront: ["#28281E", "#1B1D15"],
  hillDeep: ["#181B15", "#0E120D"],
  terrace: "#A88C4A",
  terraceEdge: "#C7A862",
  terraceOpacity: 0.38,
  pagoda: {
    gold: "#B58A47",
    light: "#D9BC7A",
    shadow: "#70532A",
    base: "#6E542E",
    trim: "#3D2E1B",
  },
  bagan: {
    brick: "#8E5840",
    light: "#B57A58",
    shadow: "#5E3728",
    gold: "#C99A4E",
    goldLight: "#E5C47F",
    base: "#7E6140",
  },
  cart: {
    wood: "#8A603C",
    woodDark: "#3F2C20",
    canopy: "#A88E62",
    canopyDark: "#65503A",
    ox: "#73513D",
    oxDark: "#493228",
    oxLight: "#966F56",
    horn: "#CFC4AE",
    cloth: "#8A4631",
    skin: "#A0785A",
    hat: "#B49A66",
  },
  path: ["#6B5F55", "#453C3C"],
  pathShade: "#1A1418",
  tree: {
    leaves: ["#1B2A1E", "#283A24", "#3A4B28", "#586536", "#9A9450"],
    trunk: "#2A201B",
    trunkLight: "#594233",
    shadow: "#0A0F0A",
    snow: ["#E8DCC8", "#A8978A"],
    blossom: ["#C05A3A", "#9C3B2C", "#DB7B48"],
  },
  fieldShadow: "#0A0C08",
  speck: "#D8C7A0",
  grass: ["#2D2E18", "#403D20", "#5C5128", "#806A33", "#B59C55"],
  mist: "#D9B8A8",
  mistOpacity: 0.06,
  signWood: "#8F6A45",
  signWoodDark: "#3A2B21",
  signText: "#F6EACB",
  lampOn: true,
  lampMetal: "#232129",
  lampGlassOff: "#F3E7C6",
  lampGlow: "#FFC76B",
  balloonGlow: "#FFC76B",
  water: "#5E95A8",
  waterLight: "#D9EEF0",
  waterDeep: "#2F5E70",
  rain: "#FFFFFF",
  rainOpacity: 0,
  firefly: "#F4F3A0",
  umbrella: ["#A8563D", "#B88B42", "#356A76", "#9C5C48", "#B4AA88", "#3F7259", "#A56E55", "#587A95"],
};

const RAINY_DAY: ScenePalette = {
  skyTop: "#6E8798",
  skyMid: "#96ADB9",
  skyLow: "#C7D4D6",
  sunCore: "#F4F5EC",
  sunEdge: "#D3DEDD",
  glow: "#E3ECEC",
  glowOpacity: 0.36,
  celestial: "veiled",
  starColor: "#EEF3FF",
  cloud: "#E1E8E9",
  cloudShade: "#899FAA",
  cloudOpacity: 1,
  snowCore: "#EEF4F4",
  snowShade: "#B9C9CE",
  mountainFar: ["#7A93A4", "#9EB4BE"],
  mountainNear: ["#5F7C8C", "#849FAA"],
  mountainHaze: "#DCE7E8",
  mountainHazeOpacity: 0.42,
  snowOpacity: 0,
  hillFar: ["#6F9281", "#587B6D"],
  hillSun: ["#8AAA8C", "#6D907C"],
  sunlitOpacity: 0.36,
  hillMid: ["#4E7B6A", "#3D6759"],
  hillFront: ["#3F6D5A", "#2E5649"],
  hillDeep: ["#284D40", "#193830"],
  terrace: "#B7DABD",
  terraceEdge: "#4F8261",
  terraceOpacity: 0.56,
  pagoda: {
    gold: "#C9983F",
    light: "#E9CE8A",
    shadow: "#94702F",
    base: "#8B6C44",
    trim: "#5A4224",
  },
  bagan: {
    brick: "#9E6248",
    light: "#BE8468",
    shadow: "#6E4230",
    gold: "#D4A04A",
    goldLight: "#EFD596",
    base: "#927552",
  },
  cart: {
    wood: "#8C6140",
    woodDark: "#4A3527",
    canopy: "#B0A27F",
    canopyDark: "#74684F",
    ox: "#765846",
    oxDark: "#4D3A30",
    oxLight: "#987866",
    horn: "#DDD6C4",
    cloth: "#3D6B61",
    skin: "#B4886A",
    hat: "#C9B486",
  },
  path: ["#C7D0C6", "#A9B6AE"],
  pathShade: "#7F9089",
  tree: {
    leaves: ["#1F3F35", "#2C5C4A", "#3D765C", "#5E9773", "#8AB98C"],
    trunk: "#3A2E28",
    trunkLight: "#6B5645",
    shadow: "#14281F",
    snow: ["#EEF4F4", "#B9C9CE"],
  },
  fieldShadow: "#123026",
  speck: "#D7E6DD",
  grass: ["#244C3D", "#336351", "#4A7D65", "#6C9C7E", "#9DBE9C"],
  mist: "#E1ECEC",
  mistOpacity: 0.28,
  signWood: "#B28C5E",
  signWoodDark: "#5A4532",
  signText: "#F8F0DE",
  lampOn: false,
  lampMetal: "#4D5356",
  lampGlassOff: "#E9E5D4",
  lampGlow: "#FFE2A0",
  balloonGlow: "#FFE2A0",
  water: "#9DBEC9",
  waterLight: "#E9F4F5",
  waterDeep: "#6D919F",
  rain: "#EAF3F6",
  rainOpacity: 0.55,
  firefly: "#F4F3A0",
  umbrella: ["#D94F3D", "#F0B93F", "#2E8F94", "#E37B44", "#E07F9B", "#4F9862", "#7A6BB5", "#F3E3B8"],
};

const RAINY_NIGHT: ScenePalette = {
  skyTop: "#0A1720",
  skyMid: "#142B36",
  skyLow: "#2C4350",
  sunCore: "#F4F1E0",
  sunEdge: "#C9D6DC",
  glow: "#AFC5D2",
  glowOpacity: 0.34,
  celestial: "moon",
  starColor: "#E8EFF5",
  cloud: "#586E7C",
  cloudShade: "#293C48",
  cloudOpacity: 0.6,
  snowCore: "#E8EFF2",
  snowShade: "#90A6B0",
  mountainFar: ["#243B4A", "#36505F"],
  mountainNear: ["#1A2E3C", "#2B4452"],
  mountainHaze: "#9BB2BF",
  mountainHazeOpacity: 0.18,
  snowOpacity: 0,
  hillFar: ["#204443", "#183638"],
  hillSun: ["#2A5450", "#214442"],
  sunlitOpacity: 0.34,
  hillMid: ["#1B3A37", "#132D2E"],
  hillFront: ["#14302C", "#0D2323"],
  hillDeep: ["#0B1E1D", "#071313"],
  terrace: "#6EA39A",
  terraceEdge: "#8BB5A8",
  terraceOpacity: 0.42,
  pagoda: {
    gold: "#A8874A",
    light: "#CEB77E",
    shadow: "#6B532D",
    base: "#644D30",
    trim: "#392C1C",
  },
  bagan: {
    brick: "#7A503C",
    light: "#9C6B50",
    shadow: "#4F3226",
    gold: "#B48C4C",
    goldLight: "#D4B67C",
    base: "#6E583A",
  },
  cart: {
    wood: "#7A5A40",
    woodDark: "#3A2D24",
    canopy: "#8E8470",
    canopyDark: "#5C5444",
    ox: "#654F42",
    oxDark: "#42342D",
    oxLight: "#80675A",
    horn: "#BDB7A6",
    cloth: "#315A57",
    skin: "#96745C",
    hat: "#A69372",
  },
  path: ["#53646B", "#37484F"],
  pathShade: "#0D1A20",
  tree: {
    leaves: ["#102B28", "#183B35", "#255046", "#386A59", "#6E9A86"],
    trunk: "#231E1B",
    trunkLight: "#4B3F31",
    shadow: "#071514",
    snow: ["#E8EFF2", "#90A6B0"],
  },
  fieldShadow: "#041012",
  speck: "#B8CEC8",
  grass: ["#0F2826", "#163632", "#22483F", "#356254", "#6A9182"],
  mist: "#AFC4CC",
  mistOpacity: 0.16,
  signWood: "#806345",
  signWoodDark: "#342A22",
  signText: "#F2E8CE",
  lampOn: true,
  lampMetal: "#20242A",
  lampGlassOff: "#EFE4C8",
  lampGlow: "#FFC76B",
  balloonGlow: "#FFC76B",
  water: "#3E606E",
  waterLight: "#B9D3D9",
  waterDeep: "#213C49",
  rain: "#C8DCE6",
  rainOpacity: 0.42,
  firefly: "#F4F3A0",
  umbrella: ["#9E4B3B", "#B88B42", "#34717A", "#96564A", "#B4A47E", "#3F7259", "#69578A", "#A56E55"],
};

const SCENE_PALETTES: Partial<Record<`${Season}-${SceneTime}`, ScenePalette>> = {
  "cool-day": COOL_DAY,
  "cool-night": COOL_NIGHT,
  "hot-day": HOT_DAY,
  "hot-night": HOT_NIGHT,
  "rainy-day": RAINY_DAY,
  "rainy-night": RAINY_NIGHT,
};

const OAK_BLOBS = [
  { x: -88, y: -260, rx: 88, ry: 74, tone: 1 },
  { x: 8, y: -300, rx: 106, ry: 86, tone: 2 },
  { x: 92, y: -256, rx: 86, ry: 72, tone: 3 },
  { x: -40, y: -212, rx: 80, ry: 62, tone: 1 },
  { x: 50, y: -208, rx: 80, ry: 60, tone: 2 },
  { x: -8, y: -356, rx: 78, ry: 60, tone: 2 },
] as const;

/** Snow settled on the top-facing branches of an oak canopy. */
const SNOW_PILLOWS = [
  { x: -138, y: -304, rx: 37, ry: 7, rotate: -28 },
  { x: -74, y: -337, rx: 43, ry: 8.5, rotate: -18 },
  { x: -6, y: -403, rx: 35, ry: 7, rotate: -2 },
  { x: 62, y: -363, rx: 41, ry: 7.5, rotate: 16 },
  { x: 131, y: -313, rx: 33, ry: 6.5, rotate: 24 },
  { x: -31, y: -377, rx: 21, ry: 4.5, rotate: -10 },
  { x: 147, y: -287, rx: 22, ry: 4.5, rotate: 30 },
  { x: -96, y: -292, rx: 18, ry: 4.2, rotate: -22 },
  { x: 26, y: -294, rx: 17, ry: 4, rotate: 6 },
] as const;

function makeRng(seed: number) {
  let value = seed + 0x6d2b79f5;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

type Dab = { x: number; y: number; rotate: number; scale: number; color: string; opacity: number };

function makeCanopyDabs(seed: number, leaves: TreePalette["leaves"]): Dab[] {
  const rng = makeRng(seed);
  const dabs: Dab[] = [];
  for (const blob of OAK_BLOBS) {
    const count = Math.round((blob.rx * blob.ry) / 640);
    for (let index = 0; index < count; index += 1) {
      const angle = rng() * Math.PI * 2;
      const radius = Math.sqrt(rng()) * 0.94;
      const x = blob.x + Math.cos(angle) * radius * blob.rx;
      const y = blob.y + Math.sin(angle) * radius * blob.ry;
      const sunBias = x > blob.x ? 1 : 0;
      const tone = clamp(
        blob.tone + sunBias + (rng() < 0.28 ? 2 : 0) - (rng() < 0.22 ? 1 : 0),
        0,
        4,
      );
      dabs.push({
        x,
        y,
        rotate: (rng() - 0.5) * 130 + (sunBias ? -18 : 12),
        scale: 0.72 + rng() * 0.72,
        color: leaves[tone],
        opacity: 0.72 + rng() * 0.26,
      });
    }
  }
  return dabs;
}

const DAB_PATH = "M-11 0 C-6 -7 3 -8 11 0 C4 7 -5 7 -11 0 Z";

function LeafDab({ dab }: { dab: Dab }) {
  return (
    <path
      d={DAB_PATH}
      fill={dab.color}
      opacity={dab.opacity}
      transform={`translate(${dab.x.toFixed(1)} ${dab.y.toFixed(1)}) rotate(${dab.rotate.toFixed(0)}) scale(${dab.scale.toFixed(2)})`}
    />
  );
}

/** Padauk blossom clusters scattered across the sunlit canopy in hot season. */
const BLOSSOM_CLUSTERS = [
  { x: -108, y: -300, scale: 1, rotate: -20 },
  { x: -52, y: -350, scale: 0.92, rotate: 14 },
  { x: 18, y: -388, scale: 0.86, rotate: -8 },
  { x: 82, y: -338, scale: 1, rotate: 22 },
  { x: 128, y: -280, scale: 0.94, rotate: 10 },
  { x: -70, y: -248, scale: 0.8, rotate: -15 },
  { x: 2, y: -288, scale: 0.94, rotate: 6 },
  { x: 66, y: -248, scale: 0.86, rotate: -12 },
  { x: 146, y: -232, scale: 0.66, rotate: 18 },
  { x: -132, y: -250, scale: 0.7, rotate: -24 },
  { x: 42, y: -330, scale: 0.72, rotate: 2 },
  { x: -18, y: -234, scale: 0.68, rotate: 16 },
] as const;

function Tree({
  uid,
  x,
  y,
  scale,
  seed,
  palette,
  sway = 0.7,
  mirror = false,
  snow = 0,
  blossoms = 0,
}: {
  uid: string;
  x: number;
  y: number;
  scale: number;
  seed: number;
  palette: TreePalette;
  sway?: number;
  mirror?: boolean;
  snow?: number;
  blossoms?: number;
}) {
  const dabs = makeCanopyDabs(seed, palette.leaves);
  const bloom = palette.blossom;
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>
      <ellipse cx={10} cy={4} rx={102} ry={13} fill={palette.shadow} opacity={0.32} />
      {snow > 0 && (
        <g opacity={Math.min(1, snow)}>
          <path d="M-66 2 C-52 -14 -26 -20 2 -20 C30 -20 54 -14 70 0 C54 8 30 12 2 12 C-26 12 -50 9 -66 2 Z" fill={palette.snow[1]} opacity={0.9} />
          <path d="M-58 0 C-44 -11 -22 -15 2 -15 C26 -15 46 -10 60 0 C46 6 26 8 2 8 C-22 8 -44 6 -58 0 Z" fill={palette.snow[0]} opacity={0.96} />
        </g>
      )}
      <g
        className="scene-sway"
        data-sway="true"
        data-origin-x={x}
        data-origin-y={y}
        data-sway-amount={sway}
      >
        <path
          d="M-34 8 C-24 -42 -18 -108 -14 -176 L-10 -246 L8 -246 C10 -174 16 -98 30 -34 C36 -14 46 0 62 12 Z"
          fill={palette.trunk}
        />
        <path
          d="M8 -234 C10 -166 16 -92 29 -32 C22 -92 17 -166 14 -234 Z"
          fill={palette.trunkLight}
          opacity={0.78}
        />
        <g fill="none" stroke={palette.trunk} strokeLinecap="round">
          <path d="M-6 -172 C-42 -194 -76 -218 -116 -244" strokeWidth={13} />
          <path d="M8 -180 C42 -204 74 -226 108 -262" strokeWidth={12} />
          <path d="M-2 -224 C-18 -268 -30 -306 -44 -340" strokeWidth={10} />
          <path d="M2 -218 C20 -254 34 -286 46 -322" strokeWidth={9} />
        </g>
        <g fill={palette.leaves[0]} opacity={0.98}>
          <ellipse cx={-120} cy={-270} rx={72} ry={58} />
          <ellipse cx={122} cy={-276} rx={64} ry={54} />
        </g>
        {OAK_BLOBS.map((blob, index) => (
          <ellipse
            key={`${uid}-blob-${index}`}
            cx={blob.x}
            cy={blob.y}
            rx={blob.rx}
            ry={blob.ry}
            fill={palette.leaves[blob.tone]}
          />
        ))}
        <g>
          {dabs.map((dab, index) => (
            <LeafDab key={`${uid}-dab-${seed}-${index}`} dab={dab} />
          ))}
        </g>
        <g fill={palette.leaves[4]} opacity={0.82}>
          <ellipse cx={62} cy={-332} rx={28} ry={12} transform="rotate(-24 62 -332)" />
          <ellipse cx={118} cy={-270} rx={26} ry={11} transform="rotate(-8 118 -270)" />
          <ellipse cx={24} cy={-280} rx={24} ry={10} transform="rotate(-30 24 -280)" />
          <ellipse cx={96} cy={-220} rx={22} ry={9} transform="rotate(12 96 -220)" />
        </g>
        {blossoms > 0 && bloom && (
          <g opacity={Math.min(1, blossoms)}>
            {BLOSSOM_CLUSTERS.map((cluster, index) => (
              <g
                key={`${uid}-blossom-${index}`}
                transform={`translate(${cluster.x} ${cluster.y}) rotate(${cluster.rotate}) scale(${cluster.scale})`}
              >
                <ellipse cx={-5.5} cy={0} rx={6.4} ry={4.4} fill={bloom[1]} opacity={0.95} />
                <ellipse cx={5} cy={-1.5} rx={6} ry={4.2} fill={bloom[0]} opacity={0.96} />
                <ellipse cx={0} cy={-5.5} rx={5} ry={4} fill={bloom[0]} opacity={0.95} />
                <ellipse cx={0} cy={4} rx={5} ry={3.6} fill={bloom[1]} opacity={0.94} />
                <circle cx={0} cy={-1} r={2.4} fill={bloom[2]} />
              </g>
            ))}
          </g>
        )}
        {snow > 0 && (
          <g opacity={Math.min(1, snow)}>
            {SNOW_PILLOWS.map((pillow, index) => (
              <g key={`${uid}-snow-${index}`} transform={`translate(${pillow.x} ${pillow.y}) rotate(${pillow.rotate})`}>
                <ellipse cx={1.5} cy={3.2} rx={pillow.rx + 2.5} ry={pillow.ry + 1.2} fill={palette.snow[1]} opacity={0.9} />
                <ellipse cx={0} cy={-0.8} rx={pillow.rx} ry={pillow.ry} fill={palette.snow[0]} opacity={0.97} />
                <ellipse cx={-pillow.rx * 0.28} cy={-1.8} rx={pillow.rx * 0.42} ry={pillow.ry * 0.5} fill={palette.snow[0]} opacity={0.62} />
              </g>
            ))}
          </g>
        )}
      </g>
    </g>
  );
}

function DistantTree({
  x,
  y,
  scale,
  color,
  highlight,
  blossoms,
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  highlight: string;
  blossoms?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={0.92}>
      <rect x={-4} y={-26} width={8} height={30} rx={3} fill="#4A5340" />
      <ellipse cx={0} cy={-56} rx={34} ry={38} fill={color} />
      <ellipse cx={-22} cy={-42} rx={26} ry={25} fill={color} />
      <ellipse cx={22} cy={-44} rx={26} ry={27} fill={color} />
      <ellipse cx={10} cy={-70} rx={20} ry={18} fill={highlight} opacity={0.65} />
      {blossoms && (
        <g fill={blossoms} opacity={0.94}>
          <circle cx={17} cy={-82} r={6} />
          <circle cx={-6} cy={-82} r={4.4} />
          <circle cx={31} cy={-62} r={4.8} />
          <circle cx={-22} cy={-58} r={4} />
          <circle cx={12} cy={-48} r={4.2} />
        </g>
      )}
    </g>
  );
}

function Pine({
  x,
  y,
  scale,
  color,
  highlight,
  trunk,
  snow = 0,
  snowCore = "#FFFFFF",
  snowShade = "#B5D1E4",
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  highlight: string;
  trunk: string;
  snow?: number;
  snowCore?: string;
  snowShade?: string;
}) {
  const snowLines = [
    "M0 -129 L-25 -85",
    "M0 -129 L25 -85",
    "M-14 -78 L-39 -41",
    "M14 -78 L39 -41",
    "M-22 -34 L-48 2",
    "M22 -34 L48 2",
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-4} y={-20} width={8} height={26} rx={2} fill={trunk} />
      <path
        d="M0 -132 L28 -82 L16 -82 L42 -38 L24 -38 L52 4 L-52 4 L-24 -38 L-42 -38 L-16 -82 L-28 -82 Z"
        fill={color}
      />
      <path d="M0 -132 L28 -82 L16 -82 L6 -98 Z" fill={highlight} opacity={0.55} />
      <path d="M4 -102 L40 -38 L24 -38 L10 -58 Z" fill={highlight} opacity={0.42} />
      <path d="M2 -56 L48 4 L26 4 L10 -22 Z" fill={highlight} opacity={0.3} />
      {snow > 0 && (
        <g opacity={Math.min(1, snow)} fill="none" strokeLinecap="round">
          {snowLines.map((d, index) => (
            <path key={`shade-${index}`} d={d} stroke={snowShade} strokeWidth={9} transform="translate(0 2.6)" opacity={0.88} />
          ))}
          {snowLines.map((d, index) => (
            <path key={`core-${index}`} d={d} stroke={snowCore} strokeWidth={5.8} opacity={0.97} />
          ))}
        </g>
      )}
    </g>
  );
}

function Cloud({
  x,
  y,
  scale,
  opacity = 0.92,
  className,
  fill,
  shade,
}: {
  x: number;
  y: number;
  scale: number;
  opacity?: number;
  className: string;
  fill: string;
  shade: string;
}) {
  return (
    <g className={className} transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M-146 30 C-186 30 -192 -10 -150 -20 C-152 -60 -98 -78 -68 -48 C-48 -88 24 -92 46 -48 C84 -66 130 -36 118 -6 C154 -2 160 30 122 30 Z"
        fill={fill}
      />
      <path
        d="M-146 30 C-64 44 58 44 122 30 C92 16 40 12 -8 18 C-52 24 -98 26 -146 30 Z"
        fill={shade}
        opacity={0.62}
      />
      <path
        d="M-104 -28 C-92 -54 -62 -58 -44 -42 C-64 -48 -86 -44 -104 -28 Z"
        fill="#FFFFFF"
        opacity={0.35}
      />
    </g>
  );
}

function GrassClump({
  x,
  y,
  scale,
  count,
  seed,
  palette,
  sway = 1.9,
}: {
  x: number;
  y: number;
  scale: number;
  count: number;
  seed: number;
  palette: ScenePalette;
  sway?: number;
}) {
  const rng = makeRng(seed);
  const blades: ReactNode[] = [];
  for (let index = 0; index < count; index += 1) {
    const spread = (rng() - 0.5) * 108;
    const height = 48 + rng() * 76;
    const lean = (rng() - 0.5) * 60 + spread * 0.5;
    const width = 3.4 + rng() * 4.8;
    const color = palette.grass[clamp(Math.floor(rng() * 5), 0, 4)];
    const opacity = 0.82 + rng() * 0.18;
    blades.push(
      <path
        key={index}
        d={`M${(spread - width).toFixed(1)} 4 Q${(spread + lean * 0.3 - width).toFixed(1)} ${(-height * 0.55).toFixed(1)} ${(spread + lean).toFixed(1)} ${(-height).toFixed(1)} Q${(spread + lean * 0.34 + width).toFixed(1)} ${(-height * 0.55).toFixed(1)} ${(spread + width).toFixed(1)} 4 Z`}
        fill={color}
        opacity={opacity}
      />,
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g
        className="scene-sway"
        data-sway="true"
        data-origin-x={x}
        data-origin-y={y}
        data-sway-amount={sway}
      >
        {blades}
      </g>
    </g>
  );
}

type FlowerKind = "daisy" | "poppy" | "buttercup" | "cornflower";

function Flower({
  x,
  y,
  scale,
  kind,
  seed,
}: {
  x: number;
  y: number;
  scale: number;
  kind: FlowerKind;
  seed: number;
}) {
  const rng = makeRng(seed);
  const height = 42 + rng() * 36;
  const lean = (rng() - 0.5) * 32;
  const stem = kind === "cornflower" ? "#3C7650" : "#3F7F50";
  const config: Record<
    FlowerKind,
    { petals: number; radius: number; petalFill: string; petalAlt?: string; center: string; centerR: number; petalRx: number; petalRy: number }
  > = {
    daisy: {
      petals: 9,
      radius: 12,
      petalFill: "#FFF9E9",
      petalAlt: "#F6EBCF",
      center: "#E9B44C",
      centerR: 4.8,
      petalRx: 4.3,
      petalRy: 8.8,
    },
    poppy: {
      petals: 5,
      radius: 12,
      petalFill: "#D46B4C",
      petalAlt: "#BE573F",
      center: "#2B3A2F",
      centerR: 4.2,
      petalRx: 8,
      petalRy: 9.4,
    },
    buttercup: {
      petals: 5,
      radius: 9,
      petalFill: "#F1C252",
      petalAlt: "#E4A93B",
      center: "#B86A2A",
      centerR: 3.6,
      petalRx: 6.4,
      petalRy: 7.4,
    },
    cornflower: {
      petals: 7,
      radius: 11,
      petalFill: "#8EA9D7",
      petalAlt: "#7694C8",
      center: "#F4DFA5",
      centerR: 3.8,
      petalRx: 5,
      petalRy: 8.4,
    },
  };
  const flower = config[kind];
  const leafSide = rng() > 0.5 ? 1 : -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d={`M0 0 Q${(lean * 0.3).toFixed(1)} ${(-height * 0.5).toFixed(1)} ${lean.toFixed(1)} ${(-height).toFixed(1)}`}
        fill="none"
        stroke={stem}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <path
        d={`M${(lean * 0.32).toFixed(1)} ${(-height * 0.46).toFixed(1)} C${(lean * 0.32 + 14 * leafSide).toFixed(1)} ${(-height * 0.56).toFixed(1)} ${(lean * 0.32 + 20 * leafSide).toFixed(1)} ${(-height * 0.42).toFixed(1)} ${(lean * 0.32 + 17 * leafSide).toFixed(1)} ${(-height * 0.36).toFixed(1)} C${(lean * 0.32 + 9 * leafSide).toFixed(1)} ${(-height * 0.36).toFixed(1)} ${(lean * 0.32 + 4 * leafSide).toFixed(1)} ${(-height * 0.39).toFixed(1)} ${(lean * 0.32).toFixed(1)} ${(-height * 0.46).toFixed(1)} Z`}
        fill="#4E8C59"
      />
      <g transform={`translate(${lean.toFixed(1)} ${(-height).toFixed(1)})`}>
        {Array.from({ length: flower.petals }, (_, index) => {
          const rotation = (360 / flower.petals) * index + (rng() - 0.5) * 12;
          return (
            <ellipse
              key={index}
              cx={0}
              cy={-flower.radius * 0.62}
              rx={flower.petalRx}
              ry={flower.petalRy}
              fill={index % 2 === 0 ? flower.petalFill : flower.petalAlt ?? flower.petalFill}
              transform={`rotate(${rotation.toFixed(1)})`}
            />
          );
        })}
        <circle r={flower.centerR} fill={flower.center} />
      </g>
    </g>
  );
}

type FlowerSpec = { x: number; y: number; scale: number; kind: FlowerKind; seed: number };

const FLOWERS: FlowerSpec[] = [
  { x: 62, y: 928, scale: 1.08, kind: "buttercup", seed: 11 },
  { x: 110, y: 918, scale: 1.32, kind: "poppy", seed: 12 },
  { x: 166, y: 932, scale: 1.15, kind: "daisy", seed: 13 },
  { x: 232, y: 914, scale: 1.08, kind: "cornflower", seed: 14 },
  { x: 290, y: 934, scale: 0.92, kind: "poppy", seed: 15 },
  { x: 404, y: 932, scale: 0.9, kind: "daisy", seed: 16 },
  { x: 456, y: 938, scale: 1.04, kind: "buttercup", seed: 17 },
  { x: 512, y: 930, scale: 0.82, kind: "cornflower", seed: 18 },
  { x: 604, y: 934, scale: 0.95, kind: "daisy", seed: 19 },
  { x: 652, y: 928, scale: 1.14, kind: "poppy", seed: 20 },
  { x: 716, y: 938, scale: 0.94, kind: "buttercup", seed: 21 },
  { x: 778, y: 926, scale: 1.06, kind: "cornflower", seed: 22 },
  { x: 842, y: 934, scale: 1.1, kind: "poppy", seed: 23 },
  { x: 908, y: 930, scale: 0.94, kind: "daisy", seed: 24 },
  { x: 968, y: 934, scale: 1.12, kind: "poppy", seed: 25 },
  { x: 1108, y: 932, scale: 0.9, kind: "buttercup", seed: 26 },
  { x: 1188, y: 928, scale: 1.1, kind: "daisy", seed: 27 },
  { x: 1252, y: 934, scale: 1.28, kind: "poppy", seed: 28 },
  { x: 1320, y: 924, scale: 1.02, kind: "buttercup", seed: 29 },
  { x: 1418, y: 934, scale: 0.9, kind: "daisy", seed: 30 },
  { x: 1478, y: 926, scale: 1.12, kind: "cornflower", seed: 31 },
  { x: 1546, y: 912, scale: 1.2, kind: "poppy", seed: 32 },
];

const GRASS_CLUMPS = [
  { x: 38, y: 930, scale: 1.22, count: 17, seed: 101 },
  { x: 158, y: 936, scale: 1.04, count: 13, seed: 102 },
  { x: 320, y: 936, scale: 0.86, count: 11, seed: 103 },
  { x: 552, y: 938, scale: 1.08, count: 14, seed: 104 },
  { x: 704, y: 942, scale: 1.02, count: 12, seed: 105 },
  { x: 862, y: 940, scale: 1.08, count: 14, seed: 106 },
  { x: 1038, y: 940, scale: 0.95, count: 11, seed: 107 },
  { x: 1228, y: 934, scale: 1.1, count: 14, seed: 108 },
  { x: 1436, y: 938, scale: 1.2, count: 15, seed: 109 },
  { x: 1574, y: 922, scale: 1.08, count: 13, seed: 110 },
];

const FLOWER_GROUPS = [
  { originX: 300, originY: 944, items: FLOWERS.filter((flower) => flower.x <= 540) },
  { originX: 800, originY: 944, items: FLOWERS.filter((flower) => flower.x > 540 && flower.x <= 1050) },
  { originX: 1360, originY: 944, items: FLOWERS.filter((flower) => flower.x > 1050) },
];

function FlowerField({ rainy = false }: { rainy?: boolean }) {
  return (
    <g>
      {FLOWER_GROUPS.map((group) => (
        <g
          key={group.originX}
          className="scene-sway"
          data-sway="true"
          data-origin-x={group.originX}
          data-origin-y={group.originY}
          data-sway-amount={1.1}
        >
          {group.items
            .filter((flower) => !rainy || flower.x < 800 || flower.x > 956)
            .map((flower) => (
              <Flower key={flower.seed} {...flower} />
            ))}
        </g>
      ))}
    </g>
  );
}

function GrassField({ palette, rainy = false }: { palette: ScenePalette; rainy?: boolean }) {
  return (
    <g>
      {GRASS_CLUMPS.filter((clump) => !rainy || clump.x < 790 || clump.x > 960).map((clump) => (
        <GrassClump key={clump.seed} {...clump} palette={palette} />
      ))}
    </g>
  );
}

/* ---------- Cool-season details: stars, mist, pines, balloons, lamp ---------- */

const STARS = (() => {
  const rng = makeRng(4172);
  return Array.from({ length: 48 }, () => {
    const big = rng() > 0.88;
    return {
      x: rng() * 1600,
      y: 16 + rng() * 404,
      r: big ? 2.1 + rng() * 0.8 : 0.8 + rng() * 1.3,
      min: 0.22 + rng() * 0.22,
      max: 0.7 + rng() * 0.3,
      delay: rng() * 5.2,
      duration: 3.4 + rng() * 3.4,
    };
  });
})();

const SPARKLES = [
  { x: 886, y: 86, scale: 0.85, delay: 0.4, duration: 5.2 },
  { x: 1282, y: 92, scale: 1, delay: 2.1, duration: 6.1 },
  { x: 1446, y: 214, scale: 0.7, delay: 1.2, duration: 4.6 },
  { x: 702, y: 62, scale: 0.65, delay: 3.1, duration: 5.8 },
  { x: 1128, y: 356, scale: 0.6, delay: 0.9, duration: 4.9 },
];

function StarField({ color }: { color: string }) {
  return (
    <g className="scene-stars">
      {STARS.map((star, index) => (
        <circle
          key={`star-${index}`}
          className="scene-star"
          cx={star.x.toFixed(1)}
          cy={star.y.toFixed(1)}
          r={star.r.toFixed(2)}
          fill={color}
          opacity={star.min}
          style={
            {
              "--star-min": star.min.toFixed(2),
              "--star-max": star.max.toFixed(2),
              animationDelay: `-${star.delay.toFixed(2)}s`,
              animationDuration: `${star.duration.toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
      {SPARKLES.map((sparkle, index) => (
        <path
          key={`sparkle-${index}`}
          className="scene-star"
          d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z"
          transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.scale})`}
          fill={color}
          opacity={0.5}
          style={
            {
              "--star-min": "0.3",
              "--star-max": "0.92",
              animationDelay: `-${sparkle.delay}s`,
              animationDuration: `${sparkle.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </g>
  );
}

function MistBands({ layer, palette }: { layer: "far" | "mid"; palette: ScenePalette }) {
  if (palette.mistOpacity <= 0) return null;
  const banks =
    layer === "far"
      ? [
          { cx: 150, cy: 640, rx: 330, ry: 44 },
          { cx: 640, cy: 614, rx: 420, ry: 50 },
          { cx: 1120, cy: 642, rx: 360, ry: 46 },
          { cx: 1540, cy: 648, rx: 250, ry: 40 },
        ]
      : [
          { cx: 60, cy: 752, rx: 330, ry: 34 },
          { cx: 760, cy: 778, rx: 360, ry: 36 },
          { cx: 1420, cy: 748, rx: 330, ry: 36 },
        ];
  return (
    <g className={`scene-mist scene-mist--${layer}`} fill={palette.mist} opacity={palette.mistOpacity}>
      {banks.map((bank, index) => (
        <g key={index}>
          <ellipse cx={bank.cx - bank.rx * 0.34} cy={bank.cy - bank.ry * 0.2} rx={bank.rx * 0.55} ry={bank.ry * 0.78} />
          <ellipse cx={bank.cx + bank.rx * 0.26} cy={bank.cy - bank.ry * 0.3} rx={bank.rx * 0.5} ry={bank.ry * 0.82} />
          <ellipse cx={bank.cx} cy={bank.cy} rx={bank.rx} ry={bank.ry * 0.58} />
        </g>
      ))}
    </g>
  );
}

type BalloonSpec = {
  x: number;
  y: number;
  scale: number;
  tilt: number;
  colors: [string, string, string];
};

const BALLOONS_DESKTOP: BalloonSpec[] = [
  { x: 918, y: 246, scale: 0.58, tilt: -6, colors: ["#E9B44C", "#C9684A", "#FBF4E2"] },
  { x: 1330, y: 168, scale: 0.84, tilt: 5, colors: ["#4F8A5B", "#E9B44C", "#FBF4E2"] },
  { x: 1150, y: 98, scale: 0.4, tilt: -3, colors: ["#C9684A", "#6B9CC2", "#FBF4E2"] },
  { x: 1404, y: 334, scale: 0.3, tilt: 4, colors: ["#A8C66C", "#D98565", "#FBF4E2"] },
];

const BALLOONS_MOBILE: BalloonSpec[] = [
  { x: 748, y: 116, scale: 0.36, tilt: -5, colors: ["#E9B44C", "#C9684A", "#FBF4E2"] },
  { x: 892, y: 76, scale: 0.28, tilt: 2, colors: ["#C9684A", "#6B9CC2", "#FBF4E2"] },
  { x: 992, y: 292, scale: 0.44, tilt: 4, colors: ["#4F8A5B", "#E9B44C", "#FBF4E2"] },
];

const BALLOON_ENVELOPE =
  "M0 -64 C30 -64 46 -40 46 -14 C46 14 22 40 10 58 L-10 58 C-22 40 -46 14 -46 -14 C-46 -40 -30 -64 0 -64 Z";

function Balloon({ uid, spec, lit, index }: { uid: string; spec: BalloonSpec; lit: boolean; index: number }) {
  const [left, right, center] = spec.colors;
  return (
    <g transform={`translate(${spec.x} ${spec.y}) rotate(${spec.tilt}) scale(${spec.scale})`}>
      <g className="scene-balloon" data-balloon-index={index}>
        {lit && <circle cx={0} cy={2} r={116} fill={`url(#${uid}-balloon-glow)`} opacity={0.9} />}
        <path d={BALLOON_ENVELOPE} fill={center} />
        <path
          d="M0 -64 C-26 -64 -46 -40 -46 -14 C-46 14 -22 40 -10 58 L-4 58 C-14 38 -25 12 -24 -14 C-23 -40 -12 -58 0 -64 Z"
          fill={left}
        />
        <path
          d="M0 -64 C26 -64 46 -40 46 -14 C46 14 22 40 10 58 L4 58 C14 38 25 12 24 -14 C23 -40 12 -58 0 -64 Z"
          fill={right}
        />
        {/* Festival fabric bands that make the Taunggyi envelopes feel hand-panelled. */}
        <g>
          <path d="M-34 -47 Q0 -53 34 -47 L31 -38 Q0 -43 -31 -38 Z" fill={right} opacity={0.9} />
          <path d="M-43 -11 Q0 -17 43 -11 L43 -5 Q0 -11 -43 -5 Z" fill={left} opacity={0.94} />
          <path d="M-43 -1 Q0 -7 43 -1 L42 5 Q0 -1 -42 5 Z" fill={right} opacity={0.84} />
          <path d="M-23 33 Q0 29 23 33 L19 42 Q0 38 -19 42 Z" fill={left} opacity={0.82} />
          <path
            d="M-41 14 L-30 9 L-19 14 L-8 9 L3 14 L14 9 L25 14 L36 9 L42 13"
            fill="none"
            stroke={center}
            strokeWidth={2.4}
            strokeLinejoin="round"
            opacity={0.9}
          />
        </g>
        <path d="M-12 42 C-6 46 6 46 12 42 L10 58 L-10 58 Z" fill={right} opacity={0.9} />
        {lit && <path d={BALLOON_ENVELOPE} fill={`url(#${uid}-lantern)`} opacity={0.58} />}
        <ellipse
          cx={-16}
          cy={-42}
          rx={9}
          ry={15}
          fill="#FFFDF4"
          opacity={lit ? 0.18 : 0.32}
          transform="rotate(24 -16 -42)"
        />
        <path d="M-8 57 L-9 78 M8 57 L9 78" fill="none" stroke="#3F3329" strokeWidth={2.2} strokeLinecap="round" />
        <rect x={-14} y={77} width={28} height={19} rx={4} fill="#6B452D" />
        <rect x={-16} y={75} width={32} height={5} rx={2.5} fill="#8A5A36" />
        <rect x={-13} y={86} width={26} height={3.2} rx={1.6} fill={left} opacity={0.9} />
        {lit && <circle cx={0} cy={82} r={6} fill="#FFE6A6" opacity={0.95} />}
        {/* Hanging festival tassels */}
        <g fill="none" stroke={right} strokeWidth={1.8} strokeLinecap="round">
          <path d="M-12 96 L-15 107" />
          <path d="M12 96 L15 107" />
        </g>
        <path d="M-15 107 L-19 115 L-11 115 Z" fill={left} />
        <path d="M15 107 L11 115 L19 115 Z" fill={right} />
      </g>
    </g>
  );
}

/** Hanging lantern on the desktop signpost, raised clear above the sign and contact note. */
function SignLamp({ uid, p, snow = false }: { uid: string; p: ScenePalette; snow?: boolean }) {
  return (
    <g>
      {p.lampOn && (
        <>
          <circle cx={-82} cy={592} r={150} fill={`url(#${uid}-lamp-glow)`} />
          <ellipse cx={-82} cy={904} rx={172} ry={28} fill={p.lampGlow} opacity={0.18} />
        </>
      )}
      <path
        d="M-2 588 C-22 560 -52 546 -82 554"
        fill="none"
        stroke={p.lampMetal}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path d="M-82 554 L-82 570" stroke={p.lampMetal} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-100 582 L-64 582 L-72 568 L-92 568 Z" fill={p.lampMetal} />
      {snow && (
        <>
          <path d="M-95 570 Q-82 557 -68 570 Q-82 564 -95 570 Z" fill={p.snowCore} opacity={0.95} />
          <path d="M-4 584 C-23 556 -52 543 -82 551" fill="none" stroke={p.snowCore} strokeWidth={4.2} strokeLinecap="round" opacity={0.92} />
        </>
      )}
      <rect
        x={-96}
        y={582}
        width={28}
        height={32}
        rx={7}
        fill={p.lampOn ? `url(#${uid}-lamp-glass)` : p.lampGlassOff}
        stroke={p.lampMetal}
        strokeWidth={3}
      />
      <rect x={-102} y={612} width={40} height={8} rx={3.5} fill={p.lampMetal} />
      {p.lampOn && (
        <>
          <circle cx={-82} cy={598} r={14} fill="#FFF4CE" opacity={0.92} />
          <path d="M-82 583 L-82 613 M-95 598 L-69 598" stroke={p.lampMetal} strokeWidth={2} opacity={0.35} />
        </>
      )}
    </g>
  );
}

/** Free-standing lamp post used on the mobile scene. */
function LampPost({ uid, p, snow = false }: { uid: string; p: ScenePalette; snow?: boolean }) {
  return (
    <g>
      {p.lampOn && (
        <>
          <ellipse cx={-72} cy={902} rx={156} ry={26} fill={p.lampGlow} opacity={0.18} />
          <circle cx={-72} cy={602} r={156} fill={`url(#${uid}-lamp-glow)`} />
        </>
      )}
      <rect x={-6} y={576} width={12} height={352} rx={5} fill={p.lampMetal} />
      <rect x={-2.5} y={580} width={3.5} height={338} rx={1.5} fill={p.lampGlassOff} opacity={0.14} />
      <rect x={-12} y={914} width={24} height={14} rx={4} fill={p.lampMetal} />
      <path d="M0 590 C-16 564 -44 554 -72 562" fill="none" stroke={p.lampMetal} strokeWidth={7} strokeLinecap="round" />
      <path d="M0 620 C-14 596 -36 578 -72 566" fill="none" stroke={p.lampMetal} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <path d="M-72 562 L-72 576" stroke={p.lampMetal} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-90 588 L-54 588 L-62 574 L-82 574 Z" fill={p.lampMetal} />
      {snow && (
        <>
          <path d="M-86 576 Q-72 562 -58 576 Q-72 569 -86 576 Z" fill={p.snowCore} opacity={0.95} />
          <path d="M-2 586 C-18 560 -44 551 -72 558" fill="none" stroke={p.snowCore} strokeWidth={4.2} strokeLinecap="round" opacity={0.92} />
        </>
      )}
      <rect
        x={-86}
        y={588}
        width={28}
        height={32}
        rx={7}
        fill={p.lampOn ? `url(#${uid}-lamp-glass)` : p.lampGlassOff}
        stroke={p.lampMetal}
        strokeWidth={3}
      />
      <rect x={-92} y={618} width={40} height={8} rx={3.5} fill={p.lampMetal} />
      {p.lampOn && (
        <>
          <circle cx={-72} cy={604} r={14} fill="#FFF4CE" opacity={0.92} />
          <path d="M-72 589 L-72 619 M-87 604 L-57 604" stroke={p.lampMetal} strokeWidth={2} opacity={0.35} />
        </>
      )}
    </g>
  );
}

/** Small golden Burmese pagoda on a ridge, with a modest companion stupa beside it. */
function Pagoda({ x, y, scale, p, lit, snow = false }: { x: number; y: number; scale: number; p: ScenePalette; lit: boolean; snow?: boolean }) {
  const g = p.pagoda;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit && <ellipse cx={-6} cy={-46} rx={74} ry={66} fill={p.balloonGlow} opacity={0.11} />}
      {/* companion stupa */}
      <g transform="translate(-38 0) scale(0.5)">
        <rect x={-22} y={-10} width={44} height={10} rx={2} fill={g.base} />
        <path d="M-16 -10 C-18 -30 -8 -42 0 -52 C8 -42 18 -30 16 -10 Z" fill={g.gold} />
        <path d="M0 -52 C8 -42 18 -30 16 -10 L5 -10 C8 -26 5 -42 0 -52 Z" fill={g.shadow} opacity={0.62} />
        <path d="M-3 -72 L0 -51 L3 -72 Z" fill={g.light} />
        <path d="M0 -82 L0 -72" stroke={g.trim} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={0} cy={-72} r={3.4} fill={g.light} />
      </g>

      {/* main pagoda */}
      <ellipse cx={0} cy={2} rx={43} ry={7} fill={p.fieldShadow} opacity={0.22} />
      <rect x={-35} y={-8} width={70} height={12} rx={3} fill={g.base} />
      <rect x={-28} y={-16} width={56} height={10} rx={3} fill={g.gold} />
      <rect x={-22} y={-21} width={44} height={7} rx={2.5} fill={g.light} />
      {snow && (
        <g fill={p.snowCore} opacity={0.85}>
          <rect x={-35} y={-10} width={9} height={3.2} rx={1.6} />
          <rect x={26} y={-10} width={9} height={3.2} rx={1.6} />
          <rect x={-23} y={-22.8} width={46} height={3} rx={1.5} />
        </g>
      )}
      <path d="M-20 -52 C-14 -55 14 -55 20 -52" fill="none" stroke={g.light} strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
      <path d="M-19 -21 C-19 -38 -12 -51 0 -57 C12 -51 19 -38 19 -21 Z" fill={g.gold} />
      <path d="M0 -57 C12 -51 19 -38 19 -21 L8 -21 C10 -37 6 -50 0 -57 Z" fill={g.shadow} opacity={0.58} />
      <path d="M-15 -58 L0 -100 L15 -58 Z" fill={g.gold} />
      <path d="M0 -100 L4 -64 L15 -58 Z" fill={g.shadow} opacity={0.52} />
      <g fill="none" stroke={g.light} strokeWidth={2} strokeLinecap="round">
        <path d="M-13 -61 H13" />
        <path d="M-10 -68 H10" />
        <path d="M-7 -75 H7" />
        <path d="M-4 -82 H4" />
      </g>
      <path d="M0 -100 L0 -116" stroke={g.trim} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={0} cy={-100} r={4} fill={g.light} />
      <path d="M-7 -108 C-3 -112 3 -112 7 -108" fill="none" stroke={g.light} strokeWidth={2} strokeLinecap="round" />
      <circle cx={0} cy={-117} r={2.2} fill={g.light} />
    </g>
  );
}

/** A single ox facing left, drawn around a local ground point at (0, 0). */
function Ox({ p, back = false }: { p: ScenePalette; back?: boolean }) {
  const c = p.cart;
  const body = back ? c.oxDark : c.ox;
  const light = back ? c.ox : c.oxLight;
  return (
    <g>
      <path d="M29 -39 C37 -35 38 -24 35 -16" fill="none" stroke={body} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M35 -16 L38 -9" fill="none" stroke={c.oxDark} strokeWidth={2.8} strokeLinecap="round" />
      {/* far legs */}
      <g fill={body}>
        <path d="M11 -23 L17 -23 L16 -2 L11 -2 Z" />
        <path d="M-20 -23 L-14 -23 L-17 -2 L-22 -2 Z" />
      </g>
      <g fill="#1F1510" opacity={0.52}>
        <rect x={11} y={-5} width={5} height={5} rx={1.5} />
        <rect x={-22} y={-5} width={5} height={5} rx={1.5} />
      </g>
      {/* hump and barrel */}
      <path d="M-13 -44 C-8 -62 9 -63 17 -43 Z" fill={body} />
      <ellipse cx={0} cy={-34} rx={30} ry={16} fill={body} />
      <path d="M-8 -25 C6 -21 21 -27 28 -36 C25 -27 14 -20 0 -20 C-6 -20 -12 -22 -16 -25 Z" fill="#160F0C" opacity={0.2} />
      {/* near legs */}
      <g fill={body}>
        <path d="M17 -25 L23 -25 L22 -2 L17 -2 Z" />
        <path d="M-24 -24 L-18 -24 L-19 -2 L-24 -2 Z" />
      </g>
      <g fill="#1F1510" opacity={0.55}>
        <rect x={17} y={-5} width={5} height={5} rx={1.5} />
        <rect x={-24} y={-5} width={5} height={5} rx={1.5} />
      </g>
      {/* neck and head */}
      <path d="M-24 -45 C-32 -45 -38 -39 -43 -31 L-34 -22 C-29 -29 -22 -32 -15 -35 Z" fill={body} />
      <ellipse cx={-44} cy={-28} rx={12.5} ry={8.2} transform="rotate(-28 -44 -28)" fill={body} />
      <ellipse cx={-53} cy={-23.5} rx={6.2} ry={4.6} transform="rotate(-28 -53 -23.5)" fill={light} />
      <circle cx={-48.5} cy={-28} r={1.4} fill="#221712" />
      <ellipse cx={-36} cy={-33} rx={4.5} ry={2.5} transform="rotate(-30 -36 -33)" fill={light} />
      <g fill="none" stroke={c.horn} strokeWidth={3} strokeLinecap="round">
        <path d="M-44 -35 C-48 -47 -57 -50 -62 -43" />
        <path d="M-39 -35 C-40 -47 -33 -53 -26 -48" />
      </g>
      <path d="M-53 -25 C-44 -23 -38 -28 -33 -35" fill="none" stroke={c.woodDark} strokeWidth={1.6} strokeLinecap="round" opacity={0.75} />
    </g>
  );
}

/** Two-ox Burmese bullock cart with a spoked wheel, woven canopy and seated driver. */
function BullockCart({ x, y, scale, p, snow = false }: { x: number; y: number; scale: number; p: ScenePalette; snow?: boolean }) {
  const c = p.cart;
  const spokes = Array.from({ length: 8 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 8;
    return {
      x2: (34 + Math.cos(angle) * 17.5).toFixed(1),
      y2: (-22 + Math.sin(angle) * 17.5).toFixed(1),
    };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={-10} cy={3} rx={94} ry={10} fill={p.fieldShadow} opacity={0.32} />
      {/* far ox and near ox */}
      <g transform="translate(-34 -2) scale(0.92)" opacity={0.94}>
        <Ox p={p} back />
      </g>
      <g transform="translate(-45 0)">
        <Ox p={p} />
      </g>
      {/* shaft, yoke and harness */}
      <path d="M-20 -42 L7 -37" fill="none" stroke={c.woodDark} strokeWidth={5} strokeLinecap="round" />
      <path d="M-84 -45 L-21 -45" fill="none" stroke={c.woodDark} strokeWidth={6.5} strokeLinecap="round" />
      <path d="M-74 -53 L-74 -37 M-32 -53 L-32 -38" fill="none" stroke={c.woodDark} strokeWidth={4} strokeLinecap="round" />
      {/* far wheel */}
      <circle cx={51} cy={-23} r={20} fill="none" stroke={c.woodDark} strokeWidth={4} opacity={0.55} />
      {/* arched woven canopy */}
      <path d="M17 -58 C17 -96 55 -96 55 -58 Z" fill={c.canopy} stroke={c.canopyDark} strokeWidth={3} strokeLinejoin="round" />
      <g fill="none" stroke={c.canopyDark} strokeWidth={1.8} strokeLinecap="round" opacity={0.55}>
        <path d="M24 -58 C24 -84 33 -91 36 -92" />
        <path d="M32 -58 C32 -88 42 -90 43 -91" />
        <path d="M40 -58 C40 -83 48 -83 49 -79" />
      </g>
      <path d="M20 -58 C20 -67 22 -73 25 -78 M52 -58 C52 -67 50 -73 47 -78" fill="none" stroke={c.woodDark} strokeWidth={2.4} strokeLinecap="round" opacity={0.65} />
      {snow && (
        <>
          <path d="M21 -77 C25 -87 31 -93 37 -93 C43 -93 48 -87 52 -77 C46 -83 42 -86 37 -86 C32 -86 26 -83 21 -77 Z" fill={p.snowCore} opacity={0.95} />
          <path d="M22 -77 C27 -83 32 -86 37 -86 C42 -86 46 -83 51 -77" fill="none" stroke={p.snowShade} strokeWidth={2.2} strokeLinecap="round" opacity={0.72} />
        </>
      )}
      <path d="M19 -58 H56" fill="none" stroke={c.canopyDark} strokeWidth={3} strokeLinecap="round" />
      {/* driver in a conical hat */}
      <path d="M6 -60 C5 -73 15 -77 20 -60 Z" fill={c.cloth} />
      <circle cx={12} cy={-80} r={5.6} fill={c.skin} />
      <path d="M0 -81 L12 -95 L24 -81 Q12 -86 0 -81 Z" fill={c.hat} stroke={c.canopyDark} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M17 -68 C1 -63 -21 -55 -44 -45" fill="none" stroke={c.woodDark} strokeWidth={1.8} strokeLinecap="round" opacity={0.8} />
      {/* cart bed */}
      <rect x={3} y={-57} width={58} height={15} rx={4} fill={c.wood} />
      <rect x={0} y={-62} width={62} height={6.5} rx={3} fill={c.woodDark} />
      <path d="M12 -50 H54 M12 -44 H54" fill="none" stroke={c.woodDark} strokeWidth={1.4} opacity={0.45} />
      {/* near wheel */}
      <circle cx={34} cy={-22} r={22} fill="none" stroke={c.woodDark} strokeWidth={6.5} />
      <circle cx={34} cy={-22} r={17.5} fill="none" stroke={c.wood} strokeWidth={2} opacity={0.8} />
      <g fill="none" stroke={c.woodDark} strokeWidth={2.6} strokeLinecap="round">
        {spokes.map((spoke, index) => (
          <line key={index} x1={34} y1={-22} x2={spoke.x2} y2={spoke.y2} />
        ))}
      </g>
      <circle cx={34} cy={-22} r={4.6} fill={c.wood} stroke={c.woodDark} strokeWidth={2} />
      <circle cx={34} cy={-22} r={1.7} fill={c.hat} />
    </g>
  );
}

/* ---------- Hot-season details: Bagan temples, toddy palms, padauk, Thingyan ---------- */

/** Cluster of distant Bagan-style brick temples and a golden stupa, kept small on the ridge. */
function BaganTemples({ x, y, scale, p, lit }: { x: number; y: number; scale: number; p: ScenePalette; lit: boolean }) {
  const b = p.bagan;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit && <ellipse cx={4} cy={-44} rx={80} ry={60} fill={p.balloonGlow} opacity={0.1} />}
      <ellipse cx={0} cy={2} rx={58} ry={8} fill={p.fieldShadow} opacity={0.22} />
      {/* small left brick stupa */}
      <g transform="translate(-44 0) scale(0.56)">
        <rect x={-22} y={-10} width={44} height={10} rx={2} fill={b.base} />
        <path d="M-16 -10 C-18 -30 -8 -42 0 -52 C8 -42 18 -30 16 -10 Z" fill={b.brick} />
        <path d="M0 -52 C8 -42 18 -30 16 -10 L5 -10 C8 -26 5 -42 0 -52 Z" fill={b.shadow} opacity={0.55} />
        <path d="M-15 -54 H15 M-11 -62 H11 M-7 -70 H7" fill="none" stroke={b.light} strokeWidth={2.5} strokeLinecap="round" />
        <path d="M-6 -72 L0 -92 L6 -72 Z" fill={b.light} />
        <path d="M0 -92 L0 -102" stroke={b.shadow} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={0} cy={-92} r={3.2} fill={b.gold} />
      </g>
      {/* main terraced brick temple */}
      <g>
        <rect x={-32} y={-12} width={64} height={13} rx={3} fill={b.base} />
        <rect x={-27} y={-24} width={54} height={13} rx={2.5} fill={b.brick} />
        <rect x={-21} y={-36} width={42} height={13} rx={2.5} fill={b.brick} />
        <rect x={-15} y={-47} width={30} height={12} rx={2} fill={b.light} opacity={0.72} />
        <path d="M-12 -47 C-14 -66 -7 -80 0 -88 C7 -80 14 -66 12 -47 Z" fill={b.brick} />
        <path d="M0 -88 C7 -80 14 -66 12 -47 L4 -47 C6 -64 4 -78 0 -88 Z" fill={b.shadow} opacity={0.5} />
        <g fill="none" stroke={b.shadow} strokeWidth={2.4} strokeLinecap="round" opacity={0.65}>
          <path d="M-27 -18 H27" />
          <path d="M-21 -30 H21" />
          <path d="M-15 -41 H15" />
        </g>
        <path d="M-15 -86 H15 M-11 -92 H11 M-7 -98 H7 M-3 -104 H3" fill="none" stroke={b.light} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M-8 -90 L0 -112 L8 -90 Z" fill={b.light} opacity={0.86} />
        <path d="M0 -112 L0 -128" stroke={b.shadow} strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={0} cy={-128} r={3} fill={b.gold} />
        <circle cx={0} cy={-112} r={4.6} fill={b.goldLight} />
      </g>
      {/* right golden stupa */}
      <g transform="translate(36 0) scale(0.78)">
        <rect x={-22} y={-10} width={44} height={10} rx={2} fill={b.base} />
        <rect x={-18} y={-16} width={36} height={7} rx={2} fill={b.gold} opacity={0.7} />
        <path d="M-16 -16 C-18 -34 -8 -46 0 -56 C8 -46 18 -34 16 -16 Z" fill={b.gold} />
        <path d="M0 -56 C8 -46 18 -34 16 -16 L6 -16 C8 -32 5 -46 0 -56 Z" fill={b.goldLight} opacity={0.45} />
        <path d="M-15 -58 H15 M-11 -66 H11 M-7 -74 H7" fill="none" stroke={b.goldLight} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M-7 -76 L0 -98 L7 -76 Z" fill={b.goldLight} />
        <path d="M0 -98 L0 -112" stroke={b.shadow} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={0} cy={-98} r={3.6} fill={b.goldLight} />
        <circle cx={0} cy={-112} r={2.4} fill={b.goldLight} />
        <path d="M-5 -104 Q0 -110 5 -104" fill="none" stroke={b.goldLight} strokeWidth={2} strokeLinecap="round" />
      </g>
      {/* small far stupa */}
      <g transform="translate(68 -2) scale(0.34)" opacity={0.9}>
        <rect x={-22} y={-10} width={44} height={10} rx={2} fill={b.base} />
        <path d="M-16 -10 C-18 -30 -8 -42 0 -52 C8 -42 18 -30 16 -10 Z" fill={b.brick} />
        <path d="M-6 -72 L0 -92 L6 -72 Z" fill={b.light} />
        <path d="M0 -92 L0 -102" stroke={b.shadow} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </g>
  );
}

const PALM_FRONDS = [-64, -24, 12, 47, 133, 170, 208, 248];

/** Tall toddy palm with a feathered crown and a pair of hanging clay toddy pots. */
function ToddyPalm({
  x,
  y,
  scale,
  mirror = false,
  p,
  sway = 0.8,
}: {
  x: number;
  y: number;
  scale: number;
  mirror?: boolean;
  p: ScenePalette;
  sway?: number;
}) {
  const frond = p.tree.leaves[1];
  const frondLight = p.tree.leaves[3];
  const frondDark = p.tree.leaves[0];
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>
      <ellipse cx={6} cy={3} rx={44} ry={8} fill={p.fieldShadow} opacity={0.3} />
      <g className="scene-sway" data-sway="true" data-origin-x={x} data-origin-y={y} data-sway-amount={sway}>
        <path d="M-9 0 C-6 -78 -12 -172 -24 -258 L-12 -262 C2 -176 8 -82 9 0 Z" fill={p.tree.trunk} />
        <path d="M3 -2 C2 -82 -6 -172 -18 -256 L-12 -258 C1 -174 7 -82 8 -2 Z" fill={p.tree.trunkLight} opacity={0.6} />
        <g fill="none" stroke={p.tree.trunkLight} strokeWidth={2.6} strokeLinecap="round" opacity={0.6}>
          <path d="M-7 -38 Q0 -34 7 -38" />
          <path d="M-8 -76 Q0 -72 7 -76" />
          <path d="M-10 -116 Q-2 -112 6 -116" />
          <path d="M-13 -156 Q-5 -152 4 -156" />
          <path d="M-17 -196 Q-8 -192 1 -196" />
          <path d="M-21 -234 Q-12 -230 -3 -234" />
        </g>
        <g transform="translate(-18 -260)">
          {/* hanging toddy pots */}
          <g fill="none" stroke={p.tree.trunk} strokeWidth={2.2} strokeLinecap="round">
            <path d="M12 8 L14 26" />
            <path d="M-14 10 L-18 28" />
          </g>
          <path d="M9 26 L19 26 L16 38 L12 38 Z" fill={p.cart.wood} />
          <path d="M-23 28 L-13 28 L-16 40 L-20 40 Z" fill={p.cart.wood} />
          <rect x={8} y={24} width={12} height={3.4} rx={1.7} fill={p.cart.woodDark} />
          <rect x={-24} y={26} width={12} height={3.4} rx={1.7} fill={p.cart.woodDark} />
          {PALM_FRONDS.map((angle, index) => {
            const long = index % 2 === 0;
            const color = index % 3 === 0 ? frondLight : index % 3 === 1 ? frond : frondDark;
            return (
              <g key={angle} transform={`rotate(${angle}) scale(${long ? 1 : 0.84})`}>
                <path
                  d="M0 0 C14 -34 44 -52 86 -42 C76 -38 68 -32 62 -24 C76 -26 88 -18 96 -8 C82 -12 70 -10 60 -4 C72 -2 80 6 84 14 C70 10 58 10 46 16 C50 22 52 28 50 34 C38 24 22 16 0 10 Z"
                  fill={color}
                />
                <path d="M2 2 Q44 -26 86 -40" fill="none" stroke={frondLight} strokeWidth={2} opacity={0.4} strokeLinecap="round" />
              </g>
            );
          })}
          <circle r={8} fill={frondDark} />
          <circle cx={-3} cy={-3} r={3} fill={frondLight} opacity={0.5} />
        </g>
      </g>
    </g>
  );
}

/** A child tipping a bucket into a puddle: Thingyan water play in a quiet field. */
function ThingyanPlay({ x, y, scale, p }: { x: number; y: number; scale: number; p: ScenePalette }) {
  const shirt = p.umbrella[2];
  const shirtLight = p.umbrella[7];
  const longyi = p.umbrella[1];
  const longyiShade = p.umbrella[3];
  const bucket = p.umbrella[0];
  const bucketLight = p.umbrella[6];
  const water = p.water;
  const waterLight = p.waterLight;
  const skin = p.cart.skin;
  const hair = p.tree.trunk;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={24} cy={4} rx={76} ry={11} fill={p.fieldShadow} opacity={0.28} />
      {/* puddle and its first ripples */}
      <path d="M30 1 C46 -8 72 -9 91 -4 C103 0 104 5 94 9 C76 15 50 14 36 9 C28 6 25 4 30 1 Z" fill={water} opacity={0.78} />
      <path d="M42 1 C58 -4 78 -4 92 0" fill="none" stroke={waterLight} strokeWidth={2.4} strokeLinecap="round" opacity={0.78} />
      <path d="M67 7 C78 6 87 5 95 3" fill="none" stroke={waterLight} strokeWidth={1.6} strokeLinecap="round" opacity={0.5} />
      {/* legs and feet */}
      <path d="M-6 -24 L-8 -4 L0 -3 L3 -24 Z" fill={skin} />
      <path d="M9 -24 L14 -5 L22 -4 L18 -25 Z" fill={skin} />
      <ellipse cx={-5} cy={-1.5} rx={9} ry={3.4} fill={p.cart.woodDark} />
      <ellipse cx={17} cy={-2.5} rx={9.5} ry={3.4} fill={p.cart.woodDark} />
      {/* longyi */}
      <path d="M-14 -55 L14 -55 L20 -23 L-12 -20 Z" fill={longyi} />
      <path d="M6 -54 L10 -22" fill="none" stroke={longyiShade} strokeWidth={2} opacity={0.38} />
      <path d="M-11 -30 L17 -32" fill="none" stroke={bucketLight} strokeWidth={3} opacity={0.75} />
      <g fill={bucketLight} opacity={0.8}>
        <circle cx={-4} cy={-43} r={1.8} />
        <circle cx={4} cy={-37} r={1.5} />
      </g>
      {/* shirt */}
      <path d="M-12 -83 C-15 -72 -15 -62 -14 -52 L15 -52 C16 -64 13 -75 9 -83 Z" fill={shirt} />
      <path d="M3 -82 C5 -72 5 -62 4 -53" fill="none" stroke={shirtLight} strokeWidth={2} opacity={0.5} />
      {/* neck, head and hair */}
      <rect x={-4} y={-91} width={8} height={10} fill={skin} />
      <circle cx={1} cy={-101} r={12.5} fill={skin} />
      <path d="M-12 -102 C-14 -116 4 -119 13 -107 C8 -111 -1 -112 -12 -102 Z" fill={hair} />
      <circle cx={-11} cy={-116} r={5} fill={hair} />
      <circle cx={11} cy={-99} r={1.15} fill={p.cart.woodDark} />
      <path d="M7 -95 Q10 -93 13 -95" fill="none" stroke={p.cart.woodDark} strokeWidth={1.2} strokeLinecap="round" />
      {/* shirt arm reaching for the bucket */}
      <path d="M8 -76 Q20 -69 26 -61" fill="none" stroke={shirt} strokeWidth={8} strokeLinecap="round" />
      {/* red bucket, tipped toward the puddle */}
      <g transform="translate(26 -55) rotate(58)">
        <path d="M-13 -15 L13 -15 L10 14 L-10 14 Z" fill={bucket} />
        <path d="M5 -15 L4 14 L10 14 L13 -15 Z" fill={bucketLight} opacity={0.5} />
        <ellipse cx={0} cy={-15} rx={13} ry={4.6} fill={bucketLight} />
        <ellipse cx={0} cy={-14.5} rx={9.8} ry={3.2} fill={p.waterDeep} opacity={0.85} />
        <path d="M-13 -13 C-22 -30 -10 -37 0 -35 C8 -33 12 -26 12 -20" fill="none" stroke={p.cart.woodDark} strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <circle cx={26} cy={-60} r={4.2} fill={skin} />
      {/* one clear arc of water, then droplets into the puddle */}
      <g fill="none" strokeLinecap="round">
        <path d="M39 -63 C58 -78 82 -58 76 -28 C74 -17 69 -5 65 0" stroke={water} strokeWidth={5.4} />
        <path d="M42 -65 C57 -75 73 -59 72 -37" stroke={waterLight} strokeWidth={2.2} opacity={0.9} />
        <path d="M47 0 C51 -9 56 -6 58 0 M60 0 C63 -11 69 -9 71 -1 M75 -2 C79 -9 84 -6 86 0" stroke={waterLight} strokeWidth={2.2} opacity={0.9} />
      </g>
      <g fill={water}>
        <circle cx={50} cy={-15} r={2.7} />
        <circle cx={63} cy={-21} r={2.2} />
        <circle cx={79} cy={-15} r={2.9} />
        <circle cx={88} cy={-8} r={2} />
        <circle cx={42} cy={-8} r={1.8} />
      </g>
      {/* a padauk petal carried on the puddle */}
      <ellipse cx={101} cy={8} rx={5.2} ry={2.4} fill={p.tree.blossom?.[0]} transform="rotate(-16 101 8)" />
    </g>
  );
}

/* ---------- Rainy-season details: Pathein umbrella, U Bein bridge, Inle fisherman ---------- */

const UMBRELLA_R = 68;
const UMBRELLA_RIM = Array.from({ length: 9 }, (_, index) => {
  const angle = Math.PI - (Math.PI * index) / 8;
  return { x: Math.cos(angle) * UMBRELLA_R, y: -12 * Math.sin(angle) };
});

/** Walking figure under a bright, panelled Pathein umbrella. */
function UmbrellaWalker({ x, y, scale, p, mirror = false }: { x: number; y: number; scale: number; p: ScenePalette; mirror?: boolean }) {
  const colors = p.umbrella;
  const shaft = "#4A3B2E";
  const cream = p.signText;
  const apexY = -58;
  const ribControl = (px: number, py: number) => ({ cx: px * 0.72, cy: -54 + py * 0.3 });
  const ribs = UMBRELLA_RIM.map((point) => {
    const control = ribControl(point.x, point.y);
    return `M0 ${apexY} Q${control.cx.toFixed(1)} ${control.cy.toFixed(1)} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>
      <ellipse cx={6} cy={3} rx={48} ry={8} fill={p.fieldShadow} opacity={0.3} />
      {/* legs and feet */}
      <path d="M-8 -32 L-14 -6 L-4 -4 L4 -30 Z" fill={p.cart.skin} opacity={0.82} />
      <path d="M4 -32 L18 -8 L27 -7 L14 -32 Z" fill={p.cart.skin} />
      <ellipse cx={-11} cy={-3} rx={8} ry={3.4} fill={p.cart.woodDark} />
      <ellipse cx={24} cy={-5} rx={8} ry={3.4} fill={p.cart.woodDark} />
      {/* longyi */}
      <path d="M-15 -68 L12 -68 L16 -30 L-10 -27 Z" fill={colors[2]} />
      <path d="M-1 -66 L1 -29" fill="none" stroke={p.cart.woodDark} strokeWidth={2} opacity={0.22} />
      <path d="M-10 -35 L15 -37" fill="none" stroke={colors[4]} strokeWidth={3} opacity={0.7} />
      <g fill={colors[4]} opacity={0.75}>
        <circle cx={-6} cy={-52} r={1.8} />
        <circle cx={5} cy={-46} r={1.6} />
        <circle cx={-2} cy={-43} r={1.4} />
      </g>
      {/* shirt and arms */}
      <path d="M-13 -98 C-14 -86 -15 -76 -14 -66 L12 -66 C13 -78 10 -89 7 -98 Z" fill={colors[4]} />
      <path d="M-10 -91 Q-19 -80 -14 -63" fill="none" stroke={colors[4]} strokeWidth={9} strokeLinecap="round" />
      <circle cx={-14} cy={-61} r={4} fill={p.cart.skin} />
      <path d="M4 -92 Q17 -86 22 -73" fill="none" stroke={colors[4]} strokeWidth={9} strokeLinecap="round" />
      {/* head and hair */}
      <rect x={-5} y={-102} width={9} height={8} fill={p.cart.skin} />
      <circle cx={-2} cy={-108} r={11} fill={p.cart.skin} />
      <path d="M-13 -108 C-13 -121 8 -123 10 -108 C5 -114 -4 -114 -13 -108 Z" fill={p.tree.trunk} />
      <circle cx={9} cy={-115} r={5} fill={p.tree.trunk} />
      {/* umbrella shaft and hand */}
      <path d="M8 -166 L24 -60" fill="none" stroke={shaft} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M24 -60 C24 -48 37 -48 37 -60" fill="none" stroke={shaft} strokeWidth={4.4} strokeLinecap="round" />
      <circle cx={22} cy={-73} r={4.4} fill={p.cart.skin} />
      {/* Pathein umbrella canopy */}
      <g transform="translate(8 -110)">
        {UMBRELLA_RIM.slice(0, 8).map((point, index) => {
          const next = UMBRELLA_RIM[index + 1];
          const c0 = ribControl(point.x, point.y);
          const c1 = ribControl(next.x, next.y);
          const midX = (point.x + next.x) / 2;
          const midY = (point.y + next.y) / 2 + 5;
          const path = `M0 ${apexY} Q${c0.cx.toFixed(1)} ${c0.cy.toFixed(1)} ${point.x.toFixed(1)} ${point.y.toFixed(1)} Q${midX.toFixed(1)} ${midY.toFixed(1)} ${next.x.toFixed(1)} ${next.y.toFixed(1)} Q${c1.cx.toFixed(1)} ${c1.cy.toFixed(1)} 0 ${apexY} Z`;
          const rimMidX = (point.x + next.x) / 2;
          const rimMidY = (point.y + next.y) / 2;
          const dotX = rimMidX * 0.64;
          const dotY = apexY + (rimMidY - apexY) * 0.64;
          const innerX = rimMidX * 0.4;
          const innerY = apexY + (rimMidY - apexY) * 0.4;
          return (
            <g key={index}>
              <path d={path} fill={colors[index]} />
              <circle cx={dotX} cy={dotY} r={3.4} fill={cream} opacity={0.82} />
              <circle cx={dotX} cy={dotY} r={1.4} fill={colors[(index + 4) % 8]} opacity={0.7} />
              <circle cx={innerX} cy={innerY} r={1.7} fill={cream} opacity={0.5} />
            </g>
          );
        })}
        <g fill="none" stroke={shaft} strokeWidth={1.7} strokeLinecap="round" opacity={0.5}>
          {UMBRELLA_RIM.slice(0, 8).map((point, index) => {
            const next = UMBRELLA_RIM[index + 1];
            return <path key={index} d={`M${point.x.toFixed(1)} ${point.y.toFixed(1)} Q${((point.x + next.x) / 2).toFixed(1)} ${(((point.y + next.y) / 2) + 5).toFixed(1)} ${next.x.toFixed(1)} ${next.y.toFixed(1)}`} />;
          })}
        </g>
        <g fill="none" stroke={shaft} strokeWidth={2.1} strokeLinecap="round" opacity={0.62}>
          {ribs.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
        <rect x={-2.4} y={-69} width={4.8} height={12} rx={2} fill={shaft} />
        <circle cx={0} cy={-71} r={4.2} fill={colors[1]} />
        {/* rain dripping from the rim */}
        <g fill="none" stroke={p.rain} strokeWidth={2.2} strokeLinecap="round" opacity={0.7}>
          <path d="M-46 2 L-48 16" />
          <path d="M18 8 L18 22" />
          <path d="M54 -2 L57 12" />
        </g>
      </g>
    </g>
  );
}

/** Inle leg-rowing fisherman in a slender boat with a conical net and a bow lantern. */
function InleFisherman({ uid, x, y, scale, p, lit = false }: { uid: string; x: number; y: number; scale: number; p: ScenePalette; lit?: boolean }) {
  const wood = p.cart.wood;
  const woodDark = p.cart.woodDark;
  const woodLight = p.cart.canopy;
  const cloth = p.umbrella[2];
  const shirt = p.umbrella[0];
  const skin = p.cart.skin;
  const hat = p.cart.hat;
  const net = p.umbrella[4];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g fill="none" stroke={p.waterLight} strokeLinecap="round">
        <ellipse cx={0} cy={8} rx={80} ry={9} strokeWidth={2.4} opacity={0.42} />
        <ellipse cx={-4} cy={10} rx={50} ry={5.5} strokeWidth={2} opacity={0.38} />
        <path d="M-86 14 Q-54 20 -16 18 M22 20 Q56 18 86 12" strokeWidth={2.2} opacity={0.3} />
      </g>
      {/* slender boat */}
      <path d="M-76 -3 C-52 8 -20 11 6 10 C34 10 56 5 76 -3 C58 -8 34 -10 2 -10 C-28 -10 -56 -7 -76 -3 Z" fill={wood} />
      <path d="M-66 -3 C-42 4 34 5 66 -3" fill="none" stroke={woodLight} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
      <path d="M-56 -6 C-34 -8 38 -8 58 -6" fill="none" stroke={woodDark} strokeWidth={3.4} strokeLinecap="round" />
      {/* conical basket net at the bow */}
      <g transform="translate(-30 0)">
        <path d="M-26 -20 L0 8 L26 -20 Z" fill={net} opacity={0.5} />
        <g fill="none" stroke={woodLight} strokeWidth={1.6} opacity={0.62}>
          <path d="M-18 -18 L0 8 M-10 -15 L0 8 M-2 -14 L0 8 M6 -15 L0 8 M14 -18 L0 8" />
        </g>
        <ellipse cx={0} cy={-20} rx={26} ry={6} fill="none" stroke={woodLight} strokeWidth={3} />
        <ellipse cx={0} cy={-20} rx={26} ry={6} fill="none" stroke={woodDark} strokeWidth={1.2} opacity={0.5} />
      </g>
      {/* oar */}
      <path d="M10 -90 L-28 12" fill="none" stroke={woodLight} strokeWidth={4.6} strokeLinecap="round" />
      <path d="M-30 4 C-38 10 -44 18 -46 26 C-38 22 -30 16 -24 10 Z" fill={woodLight} />
      {/* standing leg */}
      <path d="M24 -46 L21 -8" fill="none" stroke={cloth} strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={18} cy={-5} rx={7.5} ry={3.5} fill={skin} />
      {/* leg wrapped around the oar */}
      <path d="M22 -48 L2 -40 L-6 -22" fill="none" stroke={cloth} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-10} cy={-18} rx={6} ry={3.4} transform="rotate(-32 -10 -18)" fill={skin} />
      {/* torso */}
      <path d="M31 -45 C29 -60 25 -73 17 -84 L4 -78 C10 -68 14 -56 15 -43 Z" fill={shirt} />
      <path d="M10 -80 Q4 -72 4 -62" fill="none" stroke={shirt} strokeWidth={8} strokeLinecap="round" />
      <circle cx={4} cy={-60} r={4.2} fill={skin} />
      {/* head, hair and conical hat */}
      <circle cx={6} cy={-93} r={9.5} fill={skin} />
      <path d="M-3 -96 C-1 -103 10 -103 14 -95 C8 -98 2 -99 -3 -96 Z" fill={p.tree.trunk} />
      <path d="M-25 -97 L6 -126 L37 -97 Q6 -102 -25 -97 Z" fill={hat} />
      <g fill="none" stroke={woodDark} strokeWidth={1.5} opacity={0.5} strokeLinecap="round">
        <path d="M-12 -108 L6 -101 M14 -114 L6 -101 M25 -101 L6 -101 M-2 -118 L6 -101" />
      </g>
      {/* stern lantern */}
      <g>
        <path d="M46 -7 L46 -46" fill="none" stroke={woodDark} strokeWidth={3} strokeLinecap="round" />
        <path d="M46 -46 Q54 -50 60 -42" fill="none" stroke={woodDark} strokeWidth={2.4} strokeLinecap="round" />
        {lit && <circle cx={58} cy={-34} r={56} fill={`url(#${uid}-lamp-glow)`} />}
        <rect x={52} y={-42} width={12} height={16} rx={4} fill={lit ? "#FFE6A6" : p.lampGlassOff} stroke={woodDark} strokeWidth={2} />
        <rect x={51} y={-45} width={14} height={4} rx={2} fill={woodDark} />
        {lit && <circle cx={58} cy={-34} r={4} fill="#FFF4CE" />}
      </g>
      {/* gentle water reflection */}
      <g fill="none" stroke={woodDark} strokeWidth={3} strokeLinecap="round" opacity={0.26}>
        <path d="M-58 13 Q-24 18 10 15" />
        <path d="M30 15 Q52 15 68 10" />
      </g>
    </g>
  );
}

type BridgeEnd = { x: number; y: number; half: number };

/** Teak footbridge seen along its length, receding from the near bank to the far shore. */
function RainyBridge({
  uid,
  far,
  near,
  p,
  lit,
}: {
  uid: string;
  far: BridgeEnd;
  near: BridgeEnd;
  p: ScenePalette;
  lit: boolean;
}) {
  const c = p.cart;
  const project = (q: number) => Math.pow(q, 1.45);
  const at = (t: number, side: -1 | 1) => {
    const half = far.half + (near.half - far.half) * t;
    return {
      x: far.x + (near.x - far.x) * t + side * half,
      y: far.y + (near.y - far.y) * t,
      half,
    };
  };
  const atCenter = (t: number) => ({
    x: far.x + (near.x - far.x) * t,
    y: far.y + (near.y - far.y) * t,
    half: far.half + (near.half - far.half) * t,
  });
  const deckLift = 3;
  const railHeight = (t: number) => 8 + 16 * t;
  const farL = at(0, -1);
  const farR = at(0, 1);
  const nearL = at(1, -1);
  const nearR = at(1, 1);
  const plankT = Array.from({ length: 19 }, (_, index) => project(index / 18));
  const supportT = [0.1, 0.26, 0.44, 0.63, 0.82].map(project);
  const railT = [0.03, 0.14, 0.28, 0.44, 0.61, 0.8, 1].map(project);
  const lampT = [0.3, 0.58, 0.84].map(project);
  const roofT = 0.27;
  const roof = atCenter(roofT);
  const roofBase = roof.y - deckLift;
  const roofHalf = roof.half + 12;
  return (
    <g>
      {/* water shadow under the near span */}
      <path
        d={`M${farL.x + 10} ${farL.y + 8} L${farR.x - 10} ${farR.y + 8} L${nearR.x + 8} ${nearR.y + 12} L${nearL.x - 8} ${nearL.y + 12} Z`}
        fill={p.waterDeep}
        opacity={0.2}
      />
      {/* landings: a far slab and a near step onto the bank */}
      <path
        d={`M${farL.x - 7} ${farL.y + 1} L${farR.x + 7} ${farR.y + 1} L${farR.x + 11} ${farR.y + 9} L${farL.x - 11} ${farL.y + 9} Z`}
        fill={c.woodDark}
        opacity={0.92}
      />
      <path
        d={`M${nearL.x - 5} ${nearL.y - 1} L${nearR.x + 5} ${nearR.y - 1} L${nearR.x + 9} ${nearR.y + 8} L${nearL.x - 9} ${nearL.y + 8} Z`}
        fill={c.woodDark}
      />
      <path
        d={`M${nearL.x - 2} ${nearL.y + 1} L${nearR.x + 2} ${nearR.y + 1} L${nearR.x + 4} ${nearR.y + 5} L${nearL.x - 4} ${nearL.y + 5} Z`}
        fill={c.wood}
        opacity={0.38}
      />
      {/* support posts standing in the water */}
      {supportT.map((t, index) => {
        const left = at(t, -1);
        const right = at(t, 1);
        const width = 1.8 + 3.2 * t;
        const depth = 8 + 13 * t;
        return (
          <g key={`post-${index}`} stroke={c.woodDark} strokeLinecap="round" opacity={0.94}>
            <line x1={left.x} y1={left.y + 1} x2={left.x} y2={left.y + depth} strokeWidth={width} />
            <line x1={right.x} y1={right.y + 1} x2={right.x} y2={right.y + depth} strokeWidth={width} />
          </g>
        );
      })}
      {/* thick teak deck seen from above */}
      <path
        d={`M${farL.x} ${farL.y} L${farR.x} ${farR.y} L${nearR.x} ${nearR.y} L${nearL.x} ${nearL.y} Z`}
        fill={c.woodDark}
      />
      <path
        d={`M${farL.x} ${farL.y - deckLift} L${farR.x} ${farR.y - deckLift} L${nearR.x} ${nearR.y - deckLift} L${nearL.x} ${nearL.y - deckLift} Z`}
        fill={c.wood}
      />
      {/* cross planks: closer together by the far bank, wider by the viewer */}
      {plankT.map((t, index) => {
        const left = at(t, -1);
        const right = at(t, 1);
        return (
          <line
            key={`plank-${index}`}
            x1={left.x}
            y1={left.y - deckLift}
            x2={right.x}
            y2={right.y - deckLift}
            stroke={c.woodDark}
            strokeWidth={0.9 + 1.4 * t}
            opacity={0.22 + 0.2 * t}
          />
        );
      })}
      {/* converging handrails and their posts */}
      {([-1, 1] as const).map((side) => {
        const start = at(0, side);
        const finish = at(1, side);
        return (
          <g key={`rail-${side}`} fill="none" strokeLinecap="round">
            <line
              x1={start.x}
              y1={start.y - deckLift - railHeight(0)}
              x2={finish.x}
              y2={finish.y - deckLift - railHeight(1)}
              stroke={c.woodDark}
              strokeWidth={5.8}
            />
            <line
              x1={start.x}
              y1={start.y - deckLift - railHeight(0)}
              x2={finish.x}
              y2={finish.y - deckLift - railHeight(1)}
              stroke={c.wood}
              strokeWidth={2.5}
            />
            <line
              x1={start.x}
              y1={start.y - deckLift - railHeight(0) * 0.52}
              x2={finish.x}
              y2={finish.y - deckLift - railHeight(1) * 0.52}
              stroke={c.woodDark}
              strokeWidth={1.5}
              opacity={0.5}
            />
          </g>
        );
      })}
      {railT.map((t, index) => {
        const left = at(t, -1);
        const right = at(t, 1);
        const height = railHeight(t);
        const width = 1.5 + 2.8 * t;
        return (
          <g key={`railpost-${index}`} stroke={c.woodDark} strokeLinecap="round">
            <line x1={left.x} y1={left.y - deckLift} x2={left.x} y2={left.y - deckLift - height} strokeWidth={width} />
            <line x1={right.x} y1={right.y - deckLift} x2={right.x} y2={right.y - deckLift - height} strokeWidth={width} />
          </g>
        );
      })}
      {/* one shaded shelter near the far end, echoing U Bein's roofed spans */}
      <g transform={`translate(${roof.x} ${roofBase})`}>
        <g stroke={c.woodDark} strokeLinecap="round" strokeWidth={3.4}>
          <line x1={-roofHalf * 0.72} y1={0} x2={-roofHalf * 0.72} y2={-25} />
          <line x1={roofHalf * 0.72} y1={0} x2={roofHalf * 0.72} y2={-25} />
        </g>
        <path
          d={`M${-roofHalf} -23 Q${-roofHalf * 0.45} -31 0 -52 Q${roofHalf * 0.45} -31 ${roofHalf} -23 L${roofHalf * 0.82} -18 Q0 -33 ${-roofHalf * 0.82} -18 Z`}
          fill={c.woodDark}
        />
        <path
          d={`M${-roofHalf * 0.82} -24 Q${-roofHalf * 0.4} -31 0 -48 Q${roofHalf * 0.4} -31 ${roofHalf * 0.82} -24`}
          fill="none"
          stroke={c.wood}
          strokeWidth={2.2}
          opacity={0.68}
        />
        <line x1={-roofHalf * 0.68} y1={-18} x2={roofHalf * 0.68} y2={-18} stroke={c.woodDark} strokeWidth={2.2} opacity={0.7} />
        {lit && <circle cx={0} cy={-11} r={3.2} fill="#FFE6A6" />}
      </g>
      {/* small lanterns hung from the right-hand rail at night */}
      {lit &&
        lampT.map((t, index) => {
          const point = at(t, 1);
          const x = point.x - 5 - 4 * t;
          const y = point.y - deckLift - railHeight(t) - 5;
          return (
            <g key={`bridge-lamp-${index}`}>
              <circle cx={x} cy={y} r={17 + 12 * t} fill={`url(#${uid}-lamp-glow)`} opacity={0.65} />
              <rect x={x - 2.4 - t} y={y - 4} width={4.8 + 2 * t} height={7 + 3 * t} rx={1.8} fill="#FFE6A6" />
            </g>
          );
        })}
    </g>
  );
}

const RAINY_LAKE_DESKTOP =
  "M462 826 C492 788 596 754 748 740 C892 726 1090 728 1212 746 C1280 756 1312 780 1306 804 C1290 830 1188 846 1034 854 C900 860 722 858 604 850 C548 846 494 840 462 826 Z";
const RAINY_LAKE_MOBILE =
  "M592 838 C606 806 664 790 760 789 C842 788 930 790 966 806 C984 816 984 840 964 852 C940 866 856 870 766 868 C686 866 618 856 600 846 C590 842 588 840 592 838 Z";

/** Rainy-season lake with a defined shoreline, reflections and lotus pads. */
function RainPond({ p, lit, mobile = false, fill }: { p: ScenePalette; lit: boolean; mobile?: boolean; fill: string }) {
  const d = mobile ? RAINY_LAKE_MOBILE : RAINY_LAKE_DESKTOP;
  return (
    <g>
      <path d={d} transform={mobile ? "translate(0 5)" : "translate(0 6)"} fill={p.fieldShadow} opacity={0.32} />
      <path d={d} fill={fill} stroke={p.grass[1]} strokeWidth={mobile ? 3.2 : 5} strokeLinejoin="round" />
      {mobile ? (
        <>
          <path
            d="M592 837 C606 805 664 789 760 788 C842 787 930 790 966 806"
            fill="none"
            stroke={p.waterLight}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.55}
          />
          <path
            d="M606 836 C632 812 686 802 760 802 C800 802 832 806 854 816 C826 808 790 808 752 810 C692 812 638 822 606 836 Z"
            fill={p.waterDeep}
            opacity={0.2}
          />
          <g fill="none" stroke={p.waterLight} strokeLinecap="round">
            <path d="M622 846 C640 841 662 839 684 840" strokeWidth={2} opacity={0.34} />
            <path d="M636 854 C654 851 672 850 688 851" strokeWidth={1.6} opacity={0.24} />
            <path d="M958 848 C965 846 972 846 978 848" strokeWidth={1.4} opacity={0.24} />
          </g>
          <ellipse cx={626} cy={844} rx={10} ry={3.1} fill={p.grass[3]} opacity={0.82} />
          <ellipse cx={646} cy={852} rx={6.5} ry={2.2} fill={p.grass[2]} opacity={0.8} />
          <g transform="translate(622 839)">
            <path d="M0 0 C-4 -5 -2.5 -11 0 -14 C2.5 -11 4 -5 0 0 Z" fill={p.umbrella[4]} opacity={0.9} />
            <path d="M0 0 C-1.4 -6 0 -11 0 -14 C1.4 -11 2 -5 0 0 Z" fill={p.umbrella[0]} opacity={0.7} />
          </g>
          {lit && (
            <g>
              <ellipse cx={664} cy={840} rx={22} ry={5} fill={p.lampGlow} opacity={0.14} />
            </g>
          )}
        </>
      ) : (
        <>
          <path
            d="M464 825 C494 787 596 753 748 739 C892 725 1090 727 1212 745"
            fill="none"
            stroke={p.waterLight}
            strokeWidth={2.8}
            strokeLinecap="round"
            opacity={0.55}
          />
          <path
            d="M502 822 C540 790 640 764 758 752 C900 740 1086 742 1198 756 C1260 764 1290 782 1296 802 C1240 782 1130 770 1000 770 C856 770 688 782 590 810 C554 820 524 826 502 822 Z"
            fill={p.waterDeep}
            opacity={0.22}
          />
          <g fill="none" stroke={p.waterLight} strokeLinecap="round">
            <path d="M530 842 C604 836 682 836 754 842" strokeWidth={2.8} opacity={0.32} />
            <path d="M1078 842 C1138 838 1194 840 1246 846" strokeWidth={2.6} opacity={0.3} />
            <path d="M560 852 C626 848 690 848 746 852" strokeWidth={2.2} opacity={0.24} />
            <path d="M1082 853 C1132 850 1182 850 1222 854" strokeWidth={2.2} opacity={0.22} />
            <path d="M1238 828 C1262 826 1282 828 1296 832" strokeWidth={2} opacity={0.22} />
          </g>
          <ellipse cx={560} cy={845} rx={18} ry={5.2} fill={p.grass[3]} opacity={0.82} />
          <path d="M560 845 L576 841" stroke={p.grass[4]} strokeWidth={1.6} opacity={0.5} />
          <ellipse cx={592} cy={852} rx={11} ry={3.4} fill={p.grass[2]} opacity={0.8} />
          <ellipse cx={1240} cy={845} rx={15} ry={4.6} fill={p.grass[3]} opacity={0.8} />
          <ellipse cx={1268} cy={851} rx={9} ry={3} fill={p.grass[2]} opacity={0.78} />
          <g transform="translate(566 838)">
            <path d="M0 0 C-6 -7 -3.5 -15 0 -19 C3.5 -15 6 -7 0 0 Z" fill={p.umbrella[4]} opacity={0.9} />
            <path d="M0 0 C-1.8 -8 0 -15 0 -19 C1.8 -15 4 -7 0 0 Z" fill={p.umbrella[0]} opacity={0.7} />
          </g>
          {lit && (
            <g>
              <ellipse cx={690} cy={842} rx={40} ry={8} fill={p.lampGlow} opacity={0.13} />
              <ellipse cx={1160} cy={844} rx={34} ry={7} fill={p.lampGlow} opacity={0.11} />
            </g>
          )}
        </>
      )}
    </g>
  );
}

function Puddle({ x, y, scale, p, flip = false }: { x: number; y: number; scale: number; p: ScenePalette; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M-92 4 C-74 -9 -34 -13 4 -10 C44 -13 78 -4 92 4 C72 13 30 16 -6 14 C-46 17 -76 12 -92 4 Z" fill={p.water} opacity={0.82} />
      <path d="M-66 -2 C-44 -7 -14 -7 10 -5 C34 -4 56 -1 70 3" fill="none" stroke={p.waterLight} strokeWidth={3.2} strokeLinecap="round" opacity={0.72} />
      <g fill="none" stroke={p.waterLight} strokeLinecap="round">
        <ellipse className="scene-ripple" cx={-26} cy={3} rx={24} ry={6} strokeWidth={2} style={{ "--ripple-delay": "0s" } as CSSProperties} />
        <ellipse className="scene-ripple" cx={-26} cy={3} rx={13} ry={3.4} strokeWidth={1.8} style={{ "--ripple-delay": "1.5s", "--ripple-duration": "4.2s" } as CSSProperties} />
        <ellipse className="scene-ripple" cx={40} cy={4} rx={17} ry={4.4} strokeWidth={1.8} style={{ "--ripple-delay": "0.7s", "--ripple-duration": "3.4s" } as CSSProperties} />
      </g>
    </g>
  );
}

/* ---------- Weather overlays: rain streaks and fireflies ---------- */

type RainDrop = { x: number; y: number; len: number; weight: number; alpha: number };

function makeRainDrops(seed: number, count: number, xMin: number, xMax: number, lenMin: number, lenMax: number): RainDrop[] {
  const rng = makeRng(seed);
  return Array.from({ length: count }, () => ({
    x: +(xMin + rng() * (xMax - xMin)).toFixed(1),
    y: +(rng() * 1000).toFixed(1),
    len: +(lenMin + rng() * (lenMax - lenMin)).toFixed(1),
    weight: +(1.5 + rng() * 1.8).toFixed(2),
    alpha: +(0.35 + rng() * 0.5).toFixed(2),
  }));
}

const RAIN = {
  desktopFar: makeRainDrops(511, 24, -60, 1660, 26, 42),
  desktopNear: makeRainDrops(512, 28, -60, 1660, 42, 68),
  mobileFar: makeRainDrops(513, 14, 560, 1040, 24, 38),
  mobileNear: makeRainDrops(514, 18, 560, 1040, 38, 60),
};

function RainSheet({ uid, drops, color, layer }: { uid: string; drops: RainDrop[]; color: string; layer: "far" | "near" }) {
  const renderLines = (shift: number) =>
    drops.map((drop, index) => (
      <line
        key={`${uid}-${layer}-${shift}-${index}`}
        x1={drop.x}
        y1={drop.y + shift}
        x2={drop.x - drop.len * 0.2}
        y2={drop.y + shift + drop.len}
        strokeWidth={drop.weight}
        strokeOpacity={layer === "far" ? drop.alpha * 0.62 : drop.alpha}
      />
    ));
  return (
    <g className={`scene-rain scene-rain--${layer}`} stroke={color} fill="none" strokeLinecap="round">
      <g className="scene-rain__fall">
        {renderLines(-1000)}
        {renderLines(0)}
      </g>
    </g>
  );
}

type SnowFlake = { x: number; y: number; r: number; alpha: number; drift: number; duration: number; delay: number };

function makeSnowFlakes(seed: number, count: number, xMin: number, xMax: number, rMin: number, rMax: number, drift: number): SnowFlake[] {
  const rng = makeRng(seed);
  return Array.from({ length: count }, () => ({
    x: +(xMin + rng() * (xMax - xMin)).toFixed(1),
    y: +(rng() * 960 - 30).toFixed(1),
    r: +(rMin + rng() * (rMax - rMin)).toFixed(2),
    alpha: +(0.62 + rng() * 0.33).toFixed(2),
    drift: +((rng() * 2 - 1) * drift).toFixed(1),
    duration: +(9 + rng() * 6).toFixed(1),
    delay: +(-(rng() * 15)).toFixed(1),
  }));
}

const SNOW = {
  desktopFar: makeSnowFlakes(521, 32, -20, 1620, 1.6, 3, 28),
  desktopNear: makeSnowFlakes(522, 28, -20, 1620, 2.6, 5.4, 44),
  mobileFar: makeSnowFlakes(523, 16, 560, 1040, 1.6, 2.8, 18),
  mobileNear: makeSnowFlakes(524, 13, 560, 1040, 2.4, 4.6, 30),
};

function SnowSheet({ uid, flakes, color, layer }: { uid: string; flakes: SnowFlake[]; color: string; layer: "far" | "near" }) {
  return (
    <g className={`scene-snow scene-snow--${layer}`} fill={color}>
      {flakes.map((flake, index) => (
        <circle
          key={`${uid}-snow-${layer}-${index}`}
          className="scene-snow__flake"
          cx={flake.x}
          cy={flake.y}
          r={flake.r}
          style={
            {
              "--snow-alpha": flake.alpha,
              "--snow-drift": `${flake.drift}px`,
              "--snow-duration": `${flake.duration}s`,
              "--snow-delay": `${flake.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </g>
  );
}

type FireflySpec = { x: number; y: number; fx: number; fy: number; dur: number; delay: number };

const FIREFLIES_DESKTOP: FireflySpec[] = [
  { x: 472, y: 874, fx: 14, fy: -9, dur: 10, delay: 3.6 },
  { x: 566, y: 846, fx: 22, fy: -12, dur: 9, delay: 0.2 },
  { x: 640, y: 806, fx: -18, fy: -10, dur: 11, delay: 1.4 },
  { x: 714, y: 868, fx: 16, fy: -14, dur: 10, delay: 2.6 },
  { x: 802, y: 824, fx: -20, fy: 10, dur: 12, delay: 0.8 },
  { x: 892, y: 862, fx: 24, fy: -8, dur: 9.5, delay: 3.2 },
  { x: 930, y: 786, fx: 12, fy: -12, dur: 9.8, delay: 1.6 },
  { x: 1040, y: 772, fx: 18, fy: -11, dur: 8.6, delay: 0.9 },
  { x: 1084, y: 846, fx: -16, fy: -12, dur: 10.5, delay: 1.9 },
  { x: 1186, y: 802, fx: 20, fy: 9, dur: 12.5, delay: 0.5 },
  { x: 1274, y: 864, fx: -22, fy: -10, dur: 9, delay: 2.2 },
  { x: 1320, y: 786, fx: -15, fy: -9, dur: 10.8, delay: 2.9 },
  { x: 1404, y: 820, fx: 18, fy: 10, dur: 11.5, delay: 1.1 },
];

const FIREFLIES_MOBILE: FireflySpec[] = [
  { x: 664, y: 850, fx: 12, fy: -8, dur: 10, delay: 0.4 },
  { x: 706, y: 884, fx: -12, fy: -7, dur: 11, delay: 2.1 },
  { x: 764, y: 872, fx: 14, fy: -9, dur: 9.5, delay: 1.2 },
  { x: 902, y: 742, fx: 15, fy: -10, dur: 10.5, delay: 0.7 },
  { x: 954, y: 704, fx: -12, fy: 8, dur: 9.2, delay: 2.8 },
  { x: 974, y: 824, fx: 10, fy: -8, dur: 11.4, delay: 1.7 },
  { x: 928, y: 858, fx: -13, fy: -9, dur: 9.8, delay: 3.3 },
];

function Fireflies({ uid, prefix, specs, color }: { uid: string; prefix: string; specs: FireflySpec[]; color: string }) {
  return (
    <g>
      {specs.map((spec, index) => (
        <g key={`${uid}-firefly-${prefix}-${index}`} transform={`translate(${spec.x} ${spec.y})`}>
          <g
            className="scene-firefly"
            style={
              {
                "--firefly-x": `${spec.fx}px`,
                "--firefly-y": `${spec.fy}px`,
                "--firefly-duration": `${spec.dur}s`,
                "--firefly-delay": `-${spec.delay}s`,
              } as CSSProperties
            }
          >
            <circle r={12} fill={`url(#${uid}-firefly)`} />
            <circle r={2.6} fill={color} />
          </g>
        </g>
      ))}
    </g>
  );
}

const FALLEN_PETALS = [
  { x: 520, y: 888, s: 1 },
  { x: 574, y: 902, s: 0.82 },
  { x: 640, y: 882, s: 0.94 },
  { x: 720, y: 906, s: 1.05 },
  { x: 760, y: 862, s: 0.78 },
  { x: 848, y: 878, s: 0.94 },
  { x: 928, y: 832, s: 0.8 },
  { x: 980, y: 906, s: 1 },
  { x: 1180, y: 878, s: 0.96 },
  { x: 1280, y: 898, s: 0.86 },
  { x: 1350, y: 906, s: 1 },
  { x: 1440, y: 890, s: 0.92 },
];

const HILL_SUN_PATH =
  "M640 664 C842 624 1024 600 1220 612 C1396 624 1532 612 1660 596 L1660 980 L560 980 Z";
const FIELD_PATH =
  "M1012 624 C1000 648 940 666 912 690 C884 714 898 740 950 758 C1010 780 1000 818 912 840 C832 860 812 880 798 930 L900 930 C914 886 970 870 1030 846 C1106 816 1092 776 1012 748 C960 732 956 714 984 696 C1014 678 1038 650 1026 624 Z";

export function FieldScene({
  uid,
  season = "cool",
  time = "day",
  className = "",
}: {
  uid: string;
  season?: Season;
  time?: SceneTime;
  className?: string;
}) {
  const p = SCENE_PALETTES[`${season}-${time}`] ?? (time === "night" ? COOL_NIGHT : COOL_DAY);
  const isNight = time === "night";
  const isCool = season === "cool";
  const isHot = season === "hot";
  const isRainy = season === "rainy";
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      className={`field-scene scene-arrive ${className}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="46%" stopColor={p.skyMid} />
          <stop offset="82%" stopColor={p.skyLow} />
          <stop offset="100%" stopColor={p.hillFar[0]} />
        </linearGradient>
        <radialGradient id={id("sun")} cx="42%" cy="38%" r="68%">
          <stop offset="0%" stopColor={p.sunCore} />
          <stop offset="62%" stopColor={p.sunEdge} />
          <stop offset="100%" stopColor={p.sunEdge} />
        </radialGradient>
        <radialGradient id={id("glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.glow} stopOpacity={p.glowOpacity} />
          <stop offset="45%" stopColor={p.glow} stopOpacity={p.glowOpacity * 0.42} />
          <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("mtnFar")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.mountainFar[0]} />
          <stop offset="100%" stopColor={p.mountainFar[1]} />
        </linearGradient>
        <linearGradient id={id("mtnNear")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.mountainNear[0]} />
          <stop offset="100%" stopColor={p.mountainNear[1]} />
        </linearGradient>
        <linearGradient id={id("hillFar")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.hillFar[0]} />
          <stop offset="100%" stopColor={p.hillFar[1]} />
        </linearGradient>
        <linearGradient id={id("hillSun")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.hillSun[0]} />
          <stop offset="100%" stopColor={p.hillSun[1]} />
        </linearGradient>
        <linearGradient id={id("hillMid")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.hillMid[0]} />
          <stop offset="100%" stopColor={p.hillMid[1]} />
        </linearGradient>
        <linearGradient id={id("hillFront")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.hillFront[0]} />
          <stop offset="100%" stopColor={p.hillFront[1]} />
        </linearGradient>
        <linearGradient id={id("hillDeep")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.hillDeep[0]} />
          <stop offset="100%" stopColor={p.hillDeep[1]} />
        </linearGradient>
        <clipPath id={id("terrace-clip")}>
          <path d={HILL_SUN_PATH} />
        </clipPath>
        <clipPath id={id("rainy-near-road")}>
          <rect x="760" y="850" width="264" height="92" />
        </clipPath>
        <linearGradient id={id("path")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.path[0]} />
          <stop offset="100%" stopColor={p.path[1]} />
        </linearGradient>
        <linearGradient id={id("lake")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.water} />
          <stop offset="58%" stopColor={p.water} />
          <stop offset="100%" stopColor={p.waterDeep} />
        </linearGradient>
        <radialGradient id={id("balloon-glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.balloonGlow} stopOpacity="0.72" />
          <stop offset="42%" stopColor={p.balloonGlow} stopOpacity="0.26" />
          <stop offset="100%" stopColor={p.balloonGlow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("lantern")} cx="50%" cy="60%" r="62%">
          <stop offset="0%" stopColor="#FFF6D8" stopOpacity="0.95" />
          <stop offset="52%" stopColor={p.balloonGlow} stopOpacity="0.62" />
          <stop offset="100%" stopColor={p.balloonGlow} stopOpacity="0.05" />
        </radialGradient>
        <radialGradient id={id("lamp-glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.lampGlow} stopOpacity="0.68" />
          <stop offset="45%" stopColor={p.lampGlow} stopOpacity="0.26" />
          <stop offset="100%" stopColor={p.lampGlow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("lamp-glass")} cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#FFF8DE" />
          <stop offset="60%" stopColor="#FFD98A" />
          <stop offset="100%" stopColor="#F0B45C" />
        </radialGradient>
        <radialGradient id={id("firefly")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.firefly} stopOpacity="0.85" />
          <stop offset="38%" stopColor={p.firefly} stopOpacity="0.32" />
          <stop offset="100%" stopColor={p.firefly} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="-40" y="-40" width="1680" height="1000" fill={url("sky")} />
      {isNight && <StarField color={p.starColor} />}

      {/* Sky: sun or moon, balloons, clouds and birds */}
      <g data-scene-layer="sky">
        <g data-scene-depth="0.16">
          <g className="scene-desktop">
            <g transform="translate(1112 190)">
              <circle r="320" fill={url("glow")} />
              <g className="scene-sun-pulse">
                {p.celestial === "moon" ? (
                  <>
                    <circle r="122" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.2" />
                    <circle r="78" fill={url("sun")} />
                    <circle cx="-24" cy="-16" r="13" fill={p.mountainFar[1]} opacity="0.42" />
                    <circle cx="22" cy="24" r="9" fill={p.mountainFar[1]} opacity="0.34" />
                    <circle cx="27" cy="-28" r="6.5" fill={p.mountainFar[1]} opacity="0.3" />
                    <circle cx="-8" cy="38" r="5.5" fill={p.mountainFar[1]} opacity="0.28" />
                  </>
                ) : p.celestial === "veiled" ? (
                  <circle r="68" fill={url("sun")} opacity="0.42" />
                ) : (
                  <>
                    <circle r="112" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.34" />
                    <circle r="87" fill={url("sun")} />
                  </>
                )}
              </g>
            </g>
          </g>
          <g className="scene-mobile">
            <g transform={isNight ? "translate(822 96)" : "translate(822 170)"}>
              <circle r="270" fill={url("glow")} />
              <g className="scene-sun-pulse">
                {p.celestial === "moon" ? (
                  <>
                    <circle r="102" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.2" />
                    <circle r="70" fill={url("sun")} />
                    <circle cx="-21" cy="-14" r="11.5" fill={p.mountainFar[1]} opacity="0.42" />
                    <circle cx="19" cy="21" r="8" fill={p.mountainFar[1]} opacity="0.34" />
                    <circle cx="24" cy="-25" r="6" fill={p.mountainFar[1]} opacity="0.3" />
                    <circle cx="-7" cy="34" r="5" fill={p.mountainFar[1]} opacity="0.28" />
                  </>
                ) : p.celestial === "veiled" ? (
                  <circle r="60" fill={url("sun")} opacity="0.42" />
                ) : (
                  <>
                    <circle r="96" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.34" />
                    <circle r="75" fill={url("sun")} />
                  </>
                )}
              </g>
            </g>
          </g>
        </g>

        <g data-scene-depth="0.34">
          <g className="scene-desktop">
            <Cloud
              x={286}
              y={178}
              scale={1.08}
              opacity={0.92 * p.cloudOpacity}
              className="scene-cloud scene-cloud-a"
              fill={p.cloud}
              shade={p.cloudShade}
            />
            <Cloud
              x={710}
              y={104}
              scale={0.62}
              opacity={0.82 * p.cloudOpacity}
              className="scene-cloud scene-cloud-b"
              fill={p.cloud}
              shade={p.cloudShade}
            />
            <Cloud
              x={1480}
              y={238}
              scale={0.8}
              opacity={0.78 * p.cloudOpacity}
              className="scene-cloud scene-cloud-c"
              fill={p.cloud}
              shade={p.cloudShade}
            />
            <Cloud
              x={530}
              y={314}
              scale={0.46}
              opacity={0.58 * p.cloudOpacity}
              className="scene-cloud scene-cloud-d"
              fill={p.cloud}
              shade={p.cloudShade}
            />
          </g>
          <g className="scene-mobile">
            <Cloud
              x={690}
              y={106}
              scale={0.54}
              opacity={0.84 * p.cloudOpacity}
              className="scene-cloud scene-cloud-b"
              fill={p.cloud}
              shade={p.cloudShade}
            />
            <Cloud
              x={940}
              y={264}
              scale={0.46}
              opacity={0.7 * p.cloudOpacity}
              className="scene-cloud scene-cloud-c"
              fill={p.cloud}
              shade={p.cloudShade}
            />
          </g>
        </g>

        {isCool && (
          <g data-scene-depth="0.26">
            <g className="scene-desktop">
              {BALLOONS_DESKTOP.map((spec, index) => (
                <Balloon key={`balloon-d-${index}`} uid={uid} spec={spec} lit={isNight} index={index} />
              ))}
            </g>
            <g className="scene-mobile">
              {BALLOONS_MOBILE.map((spec, index) => (
                <Balloon key={`balloon-m-${index}`} uid={uid} spec={spec} lit={isNight} index={index + 4} />
              ))}
            </g>
          </g>
        )}

        {!isNight && !isRainy && (
          <g
            className="scene-desktop"
            data-scene-depth="0.22"
            opacity="0.48"
            fill="none"
            stroke={p.tree.trunk}
            strokeLinecap="round"
            strokeWidth="3"
          >
            <path className="scene-bird scene-bird-a" d="M872 152 Q884 142 896 152 Q908 142 920 152" transform="translate(0 0)" />
            <path className="scene-bird scene-bird-b" d="M954 118 Q962 111 970 118 Q978 111 986 118" opacity="0.7" />
            <path className="scene-bird scene-bird-c" d="M1004 186 Q1011 180 1018 186 Q1025 180 1032 186" opacity="0.6" />
          </g>
        )}
      </g>

      {/* Far mountains, haze and treeline */}
      <g data-scene-layer="far">
        <g data-scene-depth="0.24">
          <path
            d="M-60 646 L96 574 L192 606 L342 486 L448 562 L574 458 L674 548 L790 510 L918 590 L1040 530 L1168 584 L1268 492 L1372 558 L1492 500 L1660 580 L1660 760 L-60 760 Z"
            fill={url("mtnFar")}
          />
          <g fill={p.mountainFar[1]} opacity="0.5">
            <path d="M342 486 L390 560 L348 552 L318 570 L278 532 Z" opacity="0.5" />
            <path d="M574 458 L620 548 L584 530 L556 552 L524 522 Z" opacity="0.45" />
            <path d="M1268 492 L1314 560 L1282 542 L1254 566 L1222 524 Z" opacity="0.5" />
            <path d="M1492 500 L1530 558 L1504 540 L1478 560 Z" opacity="0.35" />
          </g>
          {isCool && (
            <>
              <g fill={p.snowCore} opacity={p.snowOpacity}>
                <path d="M342 486 L386 518 L370 514 L357 535 L343 518 L330 539 L315 523 L298 538 L282 529 L268 548 Z" />
                <path d="M574 458 L616 496 L601 490 L588 509 L575 494 L560 512 L547 499 L532 518 L516 512 L500 520 Z" />
                <path d="M1268 492 L1318 524 L1303 518 L1290 540 L1276 524 L1261 543 L1246 527 L1232 538 L1220 534 Z" />
                <path d="M1492 500 L1534 521 L1520 516 L1510 534 L1498 518 L1486 536 L1474 521 L1460 532 L1446 523 Z" />
              </g>
              <g fill={p.snowShade} opacity="0.78">
                <path d="M342 486 L386 518 L366 514 L354 528 L350 506 Z" />
                <path d="M574 458 L616 496 L598 491 L586 504 L580 480 Z" />
                <path d="M1268 492 L1318 524 L1298 518 L1288 531 L1278 510 Z" />
                <path d="M1492 500 L1534 521 L1516 516 L1508 527 L1500 510 Z" />
              </g>
            </>
          )}
          <path
            d="M-60 652 C124 606 286 586 440 616 C594 646 722 636 862 598 C1004 560 1140 570 1276 600 C1414 630 1524 618 1660 588 L1660 780 L-60 780 Z"
            fill={url("mtnNear")}
          />
          <rect x="-20" y="612" width="1640" height="72" fill={p.mountainHaze} opacity={p.mountainHazeOpacity} />
          <MistBands layer="far" palette={p} />
        </g>
      </g>

      {/* Rolling Shan hills, mist, pines, winding path and midground trees */}
      <g data-scene-layer="mid">
        <g data-scene-depth="0.4">
          <path
            d="M-60 664 C160 614 380 630 612 652 C834 674 1084 604 1326 616 C1472 624 1582 608 1660 598 L1660 980 L-60 980 Z"
            fill={url("hillFar")}
          />
          <path
            d={HILL_SUN_PATH}
            fill={url("hillSun")}
            opacity={p.sunlitOpacity}
          />
          {/* Highland terraces in cool season, golden fields in hot, flooded paddies in rainy. */}
          <g clipPath={url("terrace-clip")}>
            <g fill={p.terrace} opacity={Math.min(0.68, p.terraceOpacity)}>
              <path d="M672 668 C790 642 918 626 1110 620 L1114 634 C932 640 808 656 696 682 Z" />
              <path d="M710 690 C824 664 958 646 1150 640 L1158 656 C972 662 844 678 736 706 Z" />
              <path d="M756 712 C866 688 994 670 1190 662 L1198 678 C1006 686 884 704 786 728 Z" />
              <path d="M804 734 C916 710 1040 694 1240 686 L1248 700 C1056 708 934 724 834 748 Z" />
            </g>
            <g fill="none" stroke={p.terraceEdge} strokeWidth="2.4" strokeLinecap="round" opacity={Math.min(0.56, p.terraceOpacity * 0.84)}>
              <path d="M696 682 C808 656 932 640 1114 634" />
              <path d="M736 706 C844 678 972 662 1158 656" />
              <path d="M786 728 C884 704 1006 686 1198 678" />
              <path d="M834 748 C934 724 1056 708 1248 700" />
            </g>
          </g>
          {isRainy && (
            <g clipPath={url("terrace-clip")} fill="none" stroke={p.waterLight} strokeLinecap="round" opacity={0.55}>
              <path d="M690 670 C800 650 900 640 1010 632" strokeWidth={3} />
              <path d="M740 700 C850 678 960 664 1070 656" strokeWidth={2.6} />
              <path d="M820 732 C920 712 1010 698 1120 688" strokeWidth={2.4} />
            </g>
          )}
          <path
            d="M-60 690 C124 652 318 636 516 654 C702 672 842 698 1000 720 C772 750 432 760 -60 764 Z"
            fill={url("hillMid")}
          />
          <path
            d="M-60 736 C168 692 402 704 636 732 C838 756 1018 764 1206 738 C1372 714 1528 694 1660 708 L1660 980 L-60 980 Z"
            fill={url("hillFront")}
          />
          <MistBands layer="mid" palette={p} />
          {isHot ? (
            <>
              <g className="scene-landmark-wide">
                <BaganTemples x={878} y={642} scale={0.74} p={p} lit={isNight} />
              </g>
              <g className="scene-landmark-mid">
                <BaganTemples x={956} y={648} scale={0.7} p={p} lit={isNight} />
              </g>
              <g className="scene-mobile">
                <BaganTemples x={932} y={650} scale={0.62} p={p} lit={isNight} />
              </g>
            </>
          ) : (
            <>
              <g className="scene-landmark-wide">
                <Pagoda x={1234} y={634} scale={0.8} p={p} lit={isNight} snow={isCool} />
              </g>
              <g className="scene-landmark-mid">
                <Pagoda x={960} y={642} scale={0.72} p={p} lit={isNight} snow={isCool} />
              </g>
              <g className="scene-mobile">
                <Pagoda x={908} y={646} scale={0.68} p={p} lit={isNight} snow={isCool} />
              </g>
            </>
          )}
          <g opacity="0.34" fill="none" stroke={p.speck} strokeLinecap="round">
            <path d="M70 704 C224 676 372 674 512 692" strokeWidth="2.5" />
            <path d="M900 742 C988 752 1098 748 1190 726" strokeWidth="3" />
            <path d="M1240 692 C1358 674 1480 670 1580 678" strokeWidth="2" />
            <path d="M-10 756 C180 736 328 740 490 760" strokeWidth="2" />
          </g>
          <g fill={p.speck} opacity="0.44">
            <ellipse cx="986" cy="684" rx="4" ry="2.2" />
            <ellipse cx="1042" cy="700" rx="3.2" ry="1.8" />
            <ellipse cx="1126" cy="676" rx="3.8" ry="2" />
            <ellipse cx="1234" cy="650" rx="3" ry="1.6" />
            <ellipse cx="1360" cy="668" rx="4" ry="2" />
            <ellipse cx="760" cy="676" rx="3.2" ry="1.8" />
            <ellipse cx="432" cy="682" rx="3.6" ry="1.9" />
            <ellipse cx="270" cy="710" rx="3" ry="1.6" />
          </g>

          <DistantTree x={92} y={654} scale={0.46} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} blossoms={isHot ? p.tree.blossom?.[0] : undefined} />
          <DistantTree x={146} y={660} scale={0.33} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />
          <DistantTree x={214} y={650} scale={0.4} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} blossoms={isHot ? p.tree.blossom?.[0] : undefined} />
          <DistantTree x={794} y={632} scale={0.26} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={1046} y={620} scale={0.31} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} blossoms={isHot ? p.tree.blossom?.[0] : undefined} />
          <DistantTree x={1110} y={628} scale={0.24} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />
          <DistantTree x={1508} y={624} scale={0.4} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} blossoms={isHot ? p.tree.blossom?.[0] : undefined} />
          <DistantTree x={1568} y={632} scale={0.3} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />

          {/* Shan pines along the ridges, snow-laden in cool season */}
          {isCool && (
            <>
              <Pine x={338} y={658} scale={0.46} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} trunk={p.tree.trunk} snow={1} snowCore={p.snowCore} snowShade={p.snowShade} />
              <Pine x={384} y={652} scale={0.34} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} trunk={p.tree.trunk} snow={0.92} snowCore={p.snowCore} snowShade={p.snowShade} />
              <Pine x={300} y={648} scale={0.28} color={p.tree.leaves[2]} highlight={p.tree.leaves[3]} trunk={p.tree.trunk} snow={0.86} snowCore={p.snowCore} snowShade={p.snowShade} />
              <Pine x={1286} y={636} scale={0.42} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} trunk={p.tree.trunk} snow={0.96} snowCore={p.snowCore} snowShade={p.snowShade} />
              <Pine x={1334} y={632} scale={0.32} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} trunk={p.tree.trunk} snow={0.88} snowCore={p.snowCore} snowShade={p.snowShade} />
            </>
          )}

          {/* Foreground hill / meadow */}
          <path
            d="M-60 812 C184 778 430 804 690 834 C966 866 1250 832 1660 788 L1660 980 L-60 980 Z"
            fill={url("hillDeep")}
          />
          <path
            d="M-60 812 C184 778 430 804 690 834 C966 866 1250 832 1660 788 L1660 828 C1230 856 946 890 676 862 C416 836 190 820 -60 846 Z"
            fill={p.hillDeep[0]}
            opacity="0.42"
          />
          {/* Moonlit or sunlit path winding through the meadow */}
          <path
            d={FIELD_PATH}
            fill={p.pathShade}
            opacity="0.48"
            transform="translate(7 2)"
          />
          <path d={FIELD_PATH} fill={url("path")} />
          <g fill="none" stroke={p.pathShade} strokeWidth="2.4" strokeLinecap="round" opacity="0.48">
            <path d="M932 704 C920 722 936 738 968 750" />
            <path d="M983 786 C1000 802 986 822 942 836" />
            <path d="M858 894 C878 880 904 874 936 868" />
          </g>

          {/* Midground trees rooted behind the foreground meadow */}
          <Tree
            uid={`${uid}-mid-left`}
            x={isRainy ? 300 : 592}
            y={822}
            scale={isRainy ? 0.52 : 0.56}
            seed={31}
            palette={p.tree}
            sway={0.85}
            snow={isCool ? 0.9 : 0}
            blossoms={isHot ? 1 : 0}
          />
          <Tree
            uid={`${uid}-mid-right`}
            x={isRainy ? 1476 : 1122}
            y={isRainy ? 744 : 750}
            scale={0.5}
            seed={47}
            palette={p.tree}
            sway={0.9}
            mirror
            snow={isCool ? 0.82 : 0}
            blossoms={isHot ? 1 : 0}
          />
          <g className="scene-mobile">
            <Tree uid={`${uid}-mobile-left`} x={694} y={788} scale={0.56} seed={91} palette={p.tree} sway={0.8} snow={isCool ? 0.86 : 0} blossoms={isHot ? 1 : 0} />
          </g>

          {/* Hot-season toddy palms, Thingyan splash and fallen padauk petals */}
          {isHot && (
            <>
              <g className="scene-desktop">
                <ToddyPalm x={186} y={920} scale={0.62} p={p} />
                <ToddyPalm x={362} y={902} scale={0.56} mirror p={p} />
                <ThingyanPlay x={1192} y={840} scale={0.82} p={p} />
                <g opacity={0.92}>
                  {FALLEN_PETALS.map((petal, index) => (
                    <ellipse
                      key={`petal-d-${index}`}
                      cx={petal.x}
                      cy={petal.y}
                      rx={5.4 * petal.s}
                      ry={2.6 * petal.s}
                      fill={index % 3 === 0 ? p.tree.blossom?.[1] : p.tree.blossom?.[0]}
                      transform={`rotate(${index % 2 === 0 ? -18 : 22} ${petal.x} ${petal.y})`}
                    />
                  ))}
                </g>
              </g>
              <g className="scene-mobile">
                <ToddyPalm x={992} y={856} scale={0.5} p={p} />
                <ThingyanPlay x={878} y={850} scale={0.5} p={p} />
                <ellipse cx={922} cy={884} rx={4.6} ry={2.2} fill={p.tree.blossom?.[0]} transform="rotate(-16 922 884)" />
                <ellipse cx={965} cy={892} rx={4.2} ry={2.1} fill={p.tree.blossom?.[1]} transform="rotate(20 965 892)" />
              </g>
            </>
          )}

          {/* Bullock cart in cool/hot; the rainy umbrella walker moves to the lake bank */}
          {!isRainy && (
            <>
              <g className="scene-desktop">
                <BullockCart x={978} y={794} scale={0.86} p={p} snow={isCool} />
              </g>
              <g className="scene-mobile">
                <BullockCart x={isHot ? 790 : 846} y={850} scale={isHot ? 0.55 : 0.6} p={p} snow={isCool} />
              </g>
            </>
          )}
        </g>
      </g>

      {/* Rainy-season lake, a bridge that follows the road into depth, and the Inle fisherman */}
      {isRainy && (
        <g data-scene-depth="0.52">
          <g className="scene-desktop">
            <RainPond p={p} lit={isNight} fill={url("lake")} />
            <Puddle x={318} y={892} scale={0.78} p={p} />
            <Puddle x={1444} y={892} scale={0.72} p={p} flip />
            <InleFisherman uid={uid} x={1110} y={838} scale={0.68} p={p} lit={isNight} />
            <g clipPath={url("rainy-near-road")}>
              <path d={FIELD_PATH} transform="translate(7 2)" fill={p.pathShade} opacity={0.48} />
              <path d={FIELD_PATH} fill={url("path")} />
              <path d="M858 894 C878 880 904 874 936 868" fill="none" stroke={p.pathShade} strokeWidth="2.4" strokeLinecap="round" opacity="0.48" />
            </g>
            <RainyBridge uid={uid} far={{ x: 946, y: 732, half: 27 }} near={{ x: 912, y: 862, half: 68 }} p={p} lit={isNight} />
            <UmbrellaWalker x={672} y={878} scale={0.76} p={p} />
          </g>
          <g className="scene-mobile">
            <RainPond p={p} lit={isNight} mobile fill={url("lake")} />
            <Puddle x={976} y={890} scale={0.34} p={p} flip />
            <Puddle x={616} y={892} scale={0.34} p={p} />
            <InleFisherman uid={uid} x={716} y={838} scale={0.42} p={p} lit={isNight} />
            <g clipPath={url("rainy-near-road")}>
              <path d={FIELD_PATH} transform="translate(7 2)" fill={p.pathShade} opacity={0.48} />
              <path d={FIELD_PATH} fill={url("path")} />
            </g>
            <RainyBridge uid={uid} far={{ x: 956, y: 800, half: 22 }} near={{ x: 900, y: 864, half: 54 }} p={p} lit={isNight} />
            <UmbrellaWalker x={638} y={866} scale={0.38} p={p} />
          </g>
        </g>
      )}

      {/* Framing trees, signpost lamp, grasses and wildflowers */}
      <g data-scene-layer="near">
        <g data-scene-depth="0.58">
          <g className="scene-desktop">
            <Tree uid={`${uid}-hero-right`} x={1452} y={838} scale={1.16} seed={7} palette={p.tree} sway={0.62} mirror snow={isCool ? 1 : 0} blossoms={isHot ? 1 : 0} />
          </g>
          <g className="scene-mobile">
            <Tree uid={`${uid}-hero-mobile`} x={1142} y={846} scale={1.03} seed={7} palette={p.tree} sway={0.62} mirror snow={isCool ? 1 : 0} blossoms={isHot ? 1 : 0} />
          </g>
        </g>

        <g data-scene-depth="0.78">
          <g className="scene-mobile">
            {!isRainy && (
              <Tree uid={`${uid}-mobile-left-front`} x={632} y={910} scale={0.8} seed={59} palette={p.tree} sway={0.7} snow={isCool ? 0.95 : 0} blossoms={isHot ? 1 : 0} />
            )}
            <g transform="translate(968 10) scale(0.94)">
              <LampPost uid={uid} p={p} snow={isCool} />
            </g>
          </g>

          <g className="scene-desktop" transform="translate(1376 0)">
            <ellipse cx={0} cy={904} rx={54} ry={10} fill={p.fieldShadow} opacity="0.38" />
            {isCool && (
              <>
                <ellipse cx={0} cy={571} rx={10} ry={3.4} fill={p.snowShade} opacity={0.85} />
                <path d="M-9 570 C-7 562 7 562 9 570 Z" fill={p.snowCore} opacity={0.96} />
              </>
            )}
            <rect x={-7} y={568} width={14} height={342} rx={4} fill={p.signWoodDark} />
            <rect x={-3} y={574} width={4} height={334} rx={2} fill={p.signWood} opacity="0.42" />
            <SignLamp uid={uid} p={p} snow={isCool} />
            <g transform="rotate(-3 0 722)">
              <rect x={-100} y={702} width={200} height={44} rx={8} fill={p.signWoodDark} />
              <rect x={-96} y={696} width={196} height={44} rx={8} fill={p.signWood} />
              <path d="M-88 704 C-20 698 48 700 92 706 L90 713 C34 707 -28 706 -86 712 Z" fill={p.cloud} opacity="0.24" />
              {isCool && (
                <>
                  <path d="M-93 698 C-62 691 -30 691 0 693.5 C32 696 64 694 93 698 L93 703 C64 702 32 702 2 699.5 C-30 697 -62 697 -93 703 Z" fill={p.snowCore} opacity={0.96} />
                  <path d="M-93 703 C-62 697 -30 697 2 699.5 C32 702 64 702 93 703 L91 706 C64 705 32 705 2 702.5 C-30 700 -62 700 -91 706 Z" fill={p.snowShade} opacity={0.85} />
                </>
              )}
              <text
                x={0}
                y={725}
                textAnchor="middle"
                fill={p.signText}
                fontFamily="var(--font-display), Georgia, serif"
                fontSize="21"
                fontWeight="650"
                letterSpacing="2.6"
              >
                FIELDWORK
              </text>
              <circle cx={-84} cy={718} r={2.6} fill={p.signWoodDark} opacity="0.75" />
              <circle cx={84} cy={718} r={2.6} fill={p.signWoodDark} opacity="0.75" />
            </g>
          </g>

          <GrassField palette={p} rainy={isRainy} />
          <g className={isNight ? "scene-flowers scene-flowers--night" : "scene-flowers"}>
            <FlowerField rainy={isRainy} />
          </g>

          {/* Soft snow mounds on the meadow in cool season */}
          {isCool && (
            <g opacity={0.95}>
              <g transform="translate(292 836)">
                <path d="M-56 4 C-42 -10 -20 -15 2 -15 C24 -15 42 -9 58 2 C44 9 22 12 0 12 C-22 12 -42 9 -56 4 Z" fill={p.snowShade} opacity={0.82} />
                <path d="M-46 2 C-34 -7 -16 -11 2 -11 C20 -11 36 -6 48 1 C36 6 18 8 0 8 C-18 8 -34 6 -46 2 Z" fill={p.snowCore} opacity={0.94} />
              </g>
              <g transform="translate(1238 826) scale(0.86)">
                <path d="M-56 4 C-42 -10 -20 -15 2 -15 C24 -15 42 -9 58 2 C44 9 22 12 0 12 C-22 12 -42 9 -56 4 Z" fill={p.snowShade} opacity={0.82} />
                <path d="M-46 2 C-34 -7 -16 -11 2 -11 C20 -11 36 -6 48 1 C36 6 18 8 0 8 C-18 8 -34 6 -46 2 Z" fill={p.snowCore} opacity={0.94} />
              </g>
              <g transform="translate(690 882) scale(0.66)">
                <path d="M-56 4 C-42 -10 -20 -15 2 -15 C24 -15 42 -9 58 2 C44 9 22 12 0 12 C-22 12 -42 9 -56 4 Z" fill={p.snowShade} opacity={0.82} />
                <path d="M-46 2 C-34 -7 -16 -11 2 -11 C20 -11 36 -6 48 1 C36 6 18 8 0 8 C-18 8 -34 6 -46 2 Z" fill={p.snowCore} opacity={0.94} />
              </g>
            </g>
          )}

          {/* A few low bushes frame the bottom corners */}
          <g opacity="0.96">
            <ellipse cx={36} cy={880} rx={82} ry={44} fill={p.grass[1]} />
            <ellipse cx={102} cy={896} rx={76} ry={36} fill={p.grass[2]} />
            <ellipse cx={-12} cy={900} rx={66} ry={40} fill={p.grass[0]} />
            <ellipse cx={1580} cy={886} rx={86} ry={42} fill={p.grass[1]} />
            <ellipse cx={1526} cy={902} rx={70} ry={32} fill={p.grass[2]} />
            <ellipse cx={1612} cy={904} rx={66} ry={38} fill={p.grass[0]} />
            {isCool && (
              <g opacity={0.94}>
                <ellipse cx={38} cy={841} rx={58} ry={9} transform="rotate(-6 38 841)" fill={p.snowShade} />
                <ellipse cx={36} cy={836} rx={52} ry={7} transform="rotate(-6 36 836)" fill={p.snowCore} />
                <ellipse cx={104} cy={866} rx={44} ry={7.5} transform="rotate(4 104 866)" fill={p.snowShade} />
                <ellipse cx={102} cy={862} rx={38} ry={5.5} transform="rotate(4 102 862)" fill={p.snowCore} />
                <ellipse cx={1582} cy={848} rx={58} ry={9} transform="rotate(5 1582 848)" fill={p.snowShade} />
                <ellipse cx={1580} cy={844} rx={52} ry={7} transform="rotate(5 1580 844)" fill={p.snowCore} />
                <ellipse cx={1524} cy={874} rx={40} ry={6.5} transform="rotate(-5 1524 874)" fill={p.snowShade} />
                <ellipse cx={1522} cy={871} rx={34} ry={5} transform="rotate(-5 1522 871)" fill={p.snowCore} />
              </g>
            )}
          </g>
        </g>
      </g>

      {/* Hot-season night fireflies */}
      {isHot && isNight && (
        <g className="scene-fireflies" data-scene-depth="0.62">
          <g className="scene-desktop">
            <Fireflies uid={uid} prefix="d" specs={FIREFLIES_DESKTOP} color={p.firefly} />
          </g>
          <g className="scene-mobile">
            <Fireflies uid={uid} prefix="m" specs={FIREFLIES_MOBILE} color={p.firefly} />
          </g>
        </g>
      )}

      {/* Rainy-season rain sheets over the whole scene */}
      {isRainy && (
        <g className="scene-rainfield" opacity={p.rainOpacity}>
          <g className="scene-desktop">
            <RainSheet uid={uid} drops={RAIN.desktopFar} color={p.rain} layer="far" />
            <RainSheet uid={uid} drops={RAIN.desktopNear} color={p.rain} layer="near" />
          </g>
          <g className="scene-mobile">
            <RainSheet uid={uid} drops={RAIN.mobileFar} color={p.rain} layer="far" />
            <RainSheet uid={uid} drops={RAIN.mobileNear} color={p.rain} layer="near" />
          </g>
        </g>
      )}

      {/* Cool-season snowfall over the whole scene */}
      {isCool && (
        <g className="scene-snowfield">
          <g className="scene-desktop">
            <SnowSheet uid={uid} flakes={SNOW.desktopFar} color={isNight ? "#D8E4FF" : "#FFFFFF"} layer="far" />
            <SnowSheet uid={uid} flakes={SNOW.desktopNear} color={isNight ? "#EDF3FF" : "#FFFFFF"} layer="near" />
          </g>
          <g className="scene-mobile">
            <SnowSheet uid={uid} flakes={SNOW.mobileFar} color={isNight ? "#D8E4FF" : "#FFFFFF"} layer="far" />
            <SnowSheet uid={uid} flakes={SNOW.mobileNear} color={isNight ? "#EDF3FF" : "#FFFFFF"} layer="near" />
          </g>
        </g>
      )}
    </svg>
  );
}
