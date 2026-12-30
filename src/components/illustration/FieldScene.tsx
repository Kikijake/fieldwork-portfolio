import type { ReactNode } from "react";

type SceneVariant = "day" | "golden";

type TreePalette = {
  leaves: [string, string, string, string, string];
  trunk: string;
  trunkLight: string;
  shadow: string;
};

type ScenePalette = {
  skyTop: string;
  skyMid: string;
  skyLow: string;
  sunCore: string;
  sunEdge: string;
  glow: string;
  glowOpacity: number;
  cloud: string;
  cloudShade: string;
  mountainFar: [string, string];
  mountainNear: [string, string];
  mountainHaze: string;
  hillFar: [string, string];
  hillSun: [string, string];
  hillMid: [string, string];
  hillFront: [string, string];
  hillDeep: [string, string];
  path: [string, string];
  pathShade: string;
  tree: TreePalette;
  fieldShadow: string;
  speck: string;
  grass: [string, string, string, string, string];
  signWood: string;
  signWoodDark: string;
  signText: string;
};

const DAY: ScenePalette = {
  skyTop: "#5FAFDA",
  skyMid: "#8EC9E6",
  skyLow: "#E4EED8",
  sunCore: "#FFFBE9",
  sunEdge: "#FFE59D",
  glow: "#FFF2C4",
  glowOpacity: 0.62,
  cloud: "#FFFDF4",
  cloudShade: "#B8DCE9",
  mountainFar: ["#7CA7B8", "#A8C9CE"],
  mountainNear: ["#5C8D8B", "#87B3A9"],
  mountainHaze: "#D7E7DD",
  hillFar: ["#A4C783", "#7EAD75"],
  hillSun: ["#B9D27A", "#78AC69"],
  hillMid: ["#76A565", "#4F8A5B"],
  hillFront: ["#5C9860", "#32704F"],
  hillDeep: ["#3D7B54", "#245C43"],
  path: ["#F8ECC8", "#EAD6A3"],
  pathShade: "#CDB883",
  tree: {
    leaves: ["#1D4B39", "#2B6448", "#3E8055", "#69A65E", "#A2C66B"],
    trunk: "#4C3628",
    trunkLight: "#8A6648",
    shadow: "#123B2D",
  },
  fieldShadow: "#173F31",
  speck: "#E7F0C2",
  grass: ["#1E503D", "#286347", "#3E7D51", "#68A15A", "#9AC067"],
  signWood: "#C99758",
  signWoodDark: "#6B452D",
  signText: "#FFF7E4",
};

const GOLDEN: ScenePalette = {
  skyTop: "#7BA9C7",
  skyMid: "#E7C9A2",
  skyLow: "#F3B768",
  sunCore: "#FFF4CE",
  sunEdge: "#FFB65B",
  glow: "#FFD58A",
  glowOpacity: 0.8,
  cloud: "#FFE5BE",
  cloudShade: "#D19A86",
  mountainFar: ["#777C94", "#B1857F"],
  mountainNear: ["#4F6971", "#7B7E73"],
  mountainHaze: "#EBC08A",
  hillFar: ["#C2AE6C", "#8F9A61"],
  hillSun: ["#D2A953", "#9A8E47"],
  hillMid: ["#8A904F", "#526E4B"],
  hillFront: ["#6B7D45", "#355941"],
  hillDeep: ["#3F5A40", "#1F3E37"],
  path: ["#FFDF9C", "#DDAF6B"],
  pathShade: "#A97955",
  tree: {
    leaves: ["#173A33", "#254C3B", "#3D6242", "#7B8749", "#D2A553"],
    trunk: "#3C2B25",
    trunkLight: "#7A5541",
    shadow: "#102C28",
  },
  fieldShadow: "#142F2C",
  speck: "#FFE0A3",
  grass: ["#18372F", "#254B39", "#3C6140", "#6D7F45", "#BB9C4F"],
  signWood: "#B67F4B",
  signWoodDark: "#573628",
  signText: "#FFF2D8",
};

const OAK_BLOBS = [
  { x: -88, y: -260, rx: 88, ry: 74, tone: 1 },
  { x: 8, y: -300, rx: 106, ry: 86, tone: 2 },
  { x: 92, y: -256, rx: 86, ry: 72, tone: 3 },
  { x: -40, y: -212, rx: 80, ry: 62, tone: 1 },
  { x: 50, y: -208, rx: 80, ry: 60, tone: 2 },
  { x: -8, y: -356, rx: 78, ry: 60, tone: 2 },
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

function Tree({
  uid,
  x,
  y,
  scale,
  seed,
  palette,
  sway = 0.7,
  mirror = false,
}: {
  uid: string;
  x: number;
  y: number;
  scale: number;
  seed: number;
  palette: TreePalette;
  sway?: number;
  mirror?: boolean;
}) {
  const dabs = makeCanopyDabs(seed, palette.leaves);
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>
      <ellipse cx={10} cy={4} rx={102} ry={13} fill={palette.shadow} opacity={0.32} />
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
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  highlight: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={0.92}>
      <rect x={-4} y={-26} width={8} height={30} rx={3} fill="#4A5340" />
      <ellipse cx={0} cy={-56} rx={34} ry={38} fill={color} />
      <ellipse cx={-22} cy={-42} rx={26} ry={25} fill={color} />
      <ellipse cx={22} cy={-44} rx={26} ry={27} fill={color} />
      <ellipse cx={10} cy={-70} rx={20} ry={18} fill={highlight} opacity={0.65} />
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

function FlowerField() {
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
          {group.items.map((flower) => (
            <Flower key={flower.seed} {...flower} />
          ))}
        </g>
      ))}
    </g>
  );
}

function GrassField({ palette }: { palette: ScenePalette }) {
  return (
    <g>
      {GRASS_CLUMPS.map((clump) => (
        <GrassClump key={clump.seed} {...clump} palette={palette} />
      ))}
    </g>
  );
}

export function FieldScene({
  uid,
  variant = "day",
  className = "",
}: {
  uid: string;
  variant?: SceneVariant;
  className?: string;
}) {
  const p = variant === "day" ? DAY : GOLDEN;
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      className={`field-scene ${className}`}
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
        <linearGradient id={id("path")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.path[0]} />
          <stop offset="100%" stopColor={p.path[1]} />
        </linearGradient>
      </defs>

      <rect x="-40" y="-40" width="1680" height="1000" fill={url("sky")} />

      {/* Sky: sun, clouds and birds */}
      <g data-scene-layer="sky">
        <g data-scene-depth="0.16">
          <g className="scene-desktop">
            <g transform="translate(1112 190)">
              <circle r="320" fill={url("glow")} />
              <g className="scene-sun-pulse">
                <circle r="112" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.34" />
                <circle r="87" fill={url("sun")} />
              </g>
            </g>
          </g>
          <g className="scene-mobile">
            <g transform="translate(822 170)">
              <circle r="280" fill={url("glow")} />
              <g className="scene-sun-pulse">
                <circle r="96" fill="none" stroke={p.sunCore} strokeWidth="2" opacity="0.34" />
                <circle r="75" fill={url("sun")} />
              </g>
            </g>
          </g>
        </g>

        <g data-scene-depth="0.34">
          <g className="scene-desktop">
            <Cloud x={286} y={178} scale={1.08} className="scene-cloud scene-cloud-a" fill={p.cloud} shade={p.cloudShade} />
            <Cloud x={710} y={104} scale={0.62} opacity={0.82} className="scene-cloud scene-cloud-b" fill={p.cloud} shade={p.cloudShade} />
            <Cloud x={1480} y={238} scale={0.8} opacity={0.78} className="scene-cloud scene-cloud-c" fill={p.cloud} shade={p.cloudShade} />
            <Cloud x={530} y={314} scale={0.46} opacity={0.58} className="scene-cloud scene-cloud-d" fill={p.cloud} shade={p.cloudShade} />
          </g>
          <g className="scene-mobile">
            <Cloud x={690} y={106} scale={0.54} opacity={0.84} className="scene-cloud scene-cloud-b" fill={p.cloud} shade={p.cloudShade} />
            <Cloud x={940} y={264} scale={0.46} opacity={0.7} className="scene-cloud scene-cloud-c" fill={p.cloud} shade={p.cloudShade} />
          </g>
        </g>

        <g className="scene-desktop" data-scene-depth="0.22" opacity="0.48" fill="none" stroke={p.tree.trunk} strokeLinecap="round" strokeWidth="3">
          <path className="scene-bird scene-bird-a" d="M872 152 Q884 142 896 152 Q908 142 920 152" transform="translate(0 0)" />
          <path className="scene-bird scene-bird-b" d="M954 118 Q962 111 970 118 Q978 111 986 118" opacity="0.7" />
          <path className="scene-bird scene-bird-c" d="M1004 186 Q1011 180 1018 186 Q1025 180 1032 186" opacity="0.6" />
        </g>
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
          <g fill={p.sunCore} opacity="0.72">
            <path d="M342 486 L366 526 L346 520 L332 530 L310 510 Z" />
            <path d="M574 458 L600 502 L580 494 L562 504 L548 488 Z" />
            <path d="M1268 492 L1294 530 L1274 520 L1258 532 L1242 512 Z" />
            <path d="M1492 500 L1510 532 L1494 524 L1480 534 L1468 518 Z" />
          </g>
          <path
            d="M-60 652 C124 606 286 586 440 616 C594 646 722 636 862 598 C1004 560 1140 570 1276 600 C1414 630 1524 618 1660 588 L1660 780 L-60 780 Z"
            fill={url("mtnNear")}
          />
          <rect x="-20" y="612" width="1640" height="72" fill={p.mountainHaze} opacity="0.22" />
        </g>
      </g>

      {/* Rolling fields, winding path and midground trees */}
      <g data-scene-layer="mid">
        <g data-scene-depth="0.4">
          <path
            d="M-60 664 C160 614 380 630 612 652 C834 674 1084 604 1326 616 C1472 624 1582 608 1660 598 L1660 980 L-60 980 Z"
            fill={url("hillFar")}
          />
          <path
            d="M640 664 C842 624 1024 600 1220 612 C1396 624 1532 612 1660 596 L1660 980 L560 980 Z"
            fill={url("hillSun")}
            opacity={variant === "day" ? 0.72 : 0.78}
          />
          <path
            d="M-60 690 C124 652 318 636 516 654 C702 672 842 698 1000 720 C772 750 432 760 -60 764 Z"
            fill={url("hillMid")}
          />
          <path
            d="M-60 736 C168 692 402 704 636 732 C838 756 1018 764 1206 738 C1372 714 1528 694 1660 708 L1660 980 L-60 980 Z"
            fill={url("hillFront")}
          />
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

          <DistantTree x={92} y={654} scale={0.46} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={146} y={660} scale={0.33} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />
          <DistantTree x={214} y={650} scale={0.4} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={794} y={632} scale={0.26} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={1046} y={620} scale={0.31} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={1110} y={628} scale={0.24} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />
          <DistantTree x={1508} y={624} scale={0.4} color={p.tree.leaves[1]} highlight={p.tree.leaves[3]} />
          <DistantTree x={1568} y={632} scale={0.3} color={p.tree.leaves[0]} highlight={p.tree.leaves[2]} />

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
          {/* Sunlit path winding through the meadow */}
          <path
            d="M1012 624 C1000 648 940 666 912 690 C884 714 898 740 950 758 C1010 780 1000 818 912 840 C832 860 812 880 798 930 L900 930 C914 886 970 870 1030 846 C1106 816 1092 776 1012 748 C960 732 956 714 984 696 C1014 678 1038 650 1026 624 Z"
            fill={p.pathShade}
            opacity="0.48"
            transform="translate(7 2)"
          />
          <path
            d="M1012 624 C1000 648 940 666 912 690 C884 714 898 740 950 758 C1010 780 1000 818 912 840 C832 860 812 880 798 930 L900 930 C914 886 970 870 1030 846 C1106 816 1092 776 1012 748 C960 732 956 714 984 696 C1014 678 1038 650 1026 624 Z"
            fill={url("path")}
          />
          <g fill="none" stroke={p.pathShade} strokeWidth="2.4" strokeLinecap="round" opacity="0.48">
            <path d="M932 704 C920 722 936 738 968 750" />
            <path d="M983 786 C1000 802 986 822 942 836" />
            <path d="M858 894 C878 880 904 874 936 868" />
          </g>

          {/* Midground trees rooted behind the foreground meadow */}
          <Tree uid={`${uid}-mid-left`} x={592} y={822} scale={0.56} seed={31} palette={p.tree} sway={0.85} />
          <Tree uid={`${uid}-mid-right`} x={1122} y={750} scale={0.5} seed={47} palette={p.tree} sway={0.9} mirror />
          <g className="scene-mobile">
            <Tree uid={`${uid}-mobile-left`} x={694} y={788} scale={0.56} seed={91} palette={p.tree} sway={0.8} />
          </g>

        </g>
      </g>

      {/* Framing trees, signpost, grasses and wildflowers */}
      <g data-scene-layer="near">
        <g data-scene-depth="0.58">
          <g className="scene-desktop">
            <Tree uid={`${uid}-hero-right`} x={1452} y={838} scale={1.16} seed={7} palette={p.tree} sway={0.62} mirror />
          </g>
          <g className="scene-mobile">
            <Tree uid={`${uid}-hero-mobile`} x={1042} y={846} scale={1.03} seed={7} palette={p.tree} sway={0.62} mirror />
          </g>
        </g>

        <g data-scene-depth="0.78">
          <g className="scene-mobile">
            <Tree uid={`${uid}-mobile-left-front`} x={632} y={910} scale={0.8} seed={59} palette={p.tree} sway={0.7} />
          </g>

          <g className="scene-desktop" transform="translate(1376 0)">
            <ellipse cx={0} cy={904} rx={54} ry={10} fill={p.fieldShadow} opacity="0.38" />
            <rect x={-7} y={686} width={14} height={224} rx={4} fill={p.signWoodDark} />
            <rect x={-3} y={686} width={4} height={218} rx={2} fill={p.signWood} opacity="0.42" />
            <g transform="rotate(-3 0 722)">
              <rect x={-100} y={702} width={200} height={44} rx={8} fill={p.signWoodDark} />
              <rect x={-96} y={696} width={196} height={44} rx={8} fill={p.signWood} />
              <path d="M-88 704 C-20 698 48 700 92 706 L90 713 C34 707 -28 706 -86 712 Z" fill={p.cloud} opacity="0.24" />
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

          <GrassField palette={p} />
          <FlowerField />

          {/* A few low bushes frame the bottom corners */}
          <g opacity="0.96">
            <ellipse cx={36} cy={880} rx={82} ry={44} fill={p.grass[1]} />
            <ellipse cx={102} cy={896} rx={76} ry={36} fill={p.grass[2]} />
            <ellipse cx={-12} cy={900} rx={66} ry={40} fill={p.grass[0]} />
            <ellipse cx={1580} cy={886} rx={86} ry={42} fill={p.grass[1]} />
            <ellipse cx={1526} cy={902} rx={70} ry={32} fill={p.grass[2]} />
            <ellipse cx={1612} cy={904} rx={66} ry={38} fill={p.grass[0]} />
          </g>
        </g>
      </g>
    </svg>
  );
}
