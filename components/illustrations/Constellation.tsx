export type ConstellationVariant = "left" | "center" | "right";

interface Star {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  duration: number;
  delay: number;
}

interface LineDef {
  x1: number; y1: number;
  x2: number; y2: number;
}

interface ConstellationDef {
  lines: LineDef[];
  stars: Star[];
}

const DEFS: Record<ConstellationVariant, ConstellationDef> = {
  left: {
    lines: [
      { x1: 10, y1: 60, x2: 35, y2: 40 },
      { x1: 35, y1: 40, x2: 55, y2: 55 },
      { x1: 55, y1: 55, x2: 70, y2: 20 },
    ],
    stars: [
      { cx: 10, cy: 60, r: 2, fill: "#cfc9dd", duration: 3.2, delay: 0 },
      { cx: 35, cy: 40, r: 3, fill: "#e8b04b", duration: 2.5, delay: 0.8 },
      { cx: 55, cy: 55, r: 2, fill: "#cfc9dd", duration: 3.8, delay: 1.5 },
      { cx: 70, cy: 20, r: 2, fill: "#cfc9dd", duration: 2.9, delay: 2.3 },
    ],
  },
  center: {
    lines: [
      { x1: 40, y1: 10, x2: 25, y2: 30 },
      { x1: 25, y1: 30, x2: 45, y2: 45 },
      { x1: 45, y1: 45, x2: 30, y2: 65 },
      { x1: 45, y1: 45, x2: 55, y2: 55 },
    ],
    stars: [
      { cx: 40, cy: 10, r: 2, fill: "#cfc9dd", duration: 3.5, delay: 0.3 },
      { cx: 25, cy: 30, r: 2, fill: "#cfc9dd", duration: 2.7, delay: 1.1 },
      { cx: 45, cy: 45, r: 3, fill: "#e8b04b", duration: 4.0, delay: 0   },
      { cx: 30, cy: 65, r: 2, fill: "#cfc9dd", duration: 3.1, delay: 1.9 },
      { cx: 55, cy: 55, r: 2, fill: "#cfc9dd", duration: 2.6, delay: 2.7 },
    ],
  },
  right: {
    lines: [
      { x1: 20, y1: 15, x2: 40, y2: 35 },
      { x1: 40, y1: 35, x2: 20, y2: 55 },
      { x1: 20, y1: 55, x2:  5, y2: 35 },
      { x1:  5, y1: 35, x2: 20, y2: 15 },
    ],
    stars: [
      { cx: 20, cy: 15, r: 2, fill: "#cfc9dd", duration: 2.8, delay: 0.6 },
      { cx: 40, cy: 35, r: 3, fill: "#e8b04b", duration: 3.6, delay: 1.4 },
      { cx: 20, cy: 55, r: 2, fill: "#cfc9dd", duration: 3.0, delay: 2.1 },
      { cx:  5, cy: 35, r: 2, fill: "#cfc9dd", duration: 2.5, delay: 0   },
    ],
  },
};

interface Props {
  variant: ConstellationVariant;
}

export default function Constellation({ variant }: Props) {
  const { lines, stars } = DEFS[variant];

  return (
    <div className={`constellation-wrap constellation-wrap--${variant}`} aria-hidden="true">
      <svg viewBox="0 0 80 80" fill="none">
        <g stroke="#cfc9dd" strokeWidth="0.6" opacity="0.5">
          {lines.map((l, i) => (
            <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
          ))}
        </g>
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill={s.fill}
            style={{
              animation: `starTwinkle ${s.duration}s ease-in-out infinite`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
