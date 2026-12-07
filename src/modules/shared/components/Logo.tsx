type LogoProps = {
  size?: number;
  className?: string;
};

const ACCENT = "hsl(var(--accent-primary))";
const INK = "#f4f4f5";
const S_PATH = "M68 34C68 16 32 16 32 34C32 52 68 48 68 66C68 84 32 84 32 66";
const RING_RADIUS = 40;
const DOT_ANGLE = -48;

type Geometry = {
  ringOpacity: number;
  ringWidth: number;
  sWidth: number;
  dotRadius: number;
  tail: { span: number; segments: number; widthFrom: number; widthTo: number; opacityFrom: number; opacityTo: number };
};

// Large: thin ring, long soft tail. Small (navbar, sidebar banner): heavier strokes, shorter tail.
const FULL: Geometry = { ringOpacity: 0.22, ringWidth: 2.5, sWidth: 8, dotRadius: 7.5, tail: { span: 95, segments: 32, widthFrom: 1, widthTo: 5, opacityFrom: 0.1, opacityTo: 0.85 } };
const SMALL: Geometry = { ringOpacity: 0.38, ringWidth: 5, sWidth: 11, dotRadius: 10, tail: { span: 80, segments: 12, widthFrom: 3, widthTo: 8, opacityFrom: 0.35, opacityTo: 0.95 } };

const point = (angle: number) => {
  const rad = (angle * Math.PI) / 180;
  return { x: +(50 + RING_RADIUS * Math.cos(rad)).toFixed(2), y: +(50 + RING_RADIUS * Math.sin(rad)).toFixed(2) };
};

const arc = (from: number, to: number) => {
  const a = point(from);
  const b = point(to);
  return `M${a.x} ${a.y}A${RING_RADIUS} ${RING_RADIUS} 0 0 1 ${b.x} ${b.y}`;
};

const buildTail = ({ span, segments, widthFrom, widthTo, opacityFrom, opacityTo }: Geometry["tail"]) =>
  Array.from({ length: segments }, (_, i) => {
    const t = i / (segments - 1);
    const from = DOT_ANGLE - span + (span * i) / segments;
    const to = DOT_ANGLE - span + (span * (i + 1)) / segments + 0.25;
    return { d: arc(from, to), width: widthFrom + (widthTo - widthFrom) * t, opacity: opacityFrom + (opacityTo - opacityFrom) * t };
  });

const TAILS = { full: buildTail(FULL.tail), small: buildTail(SMALL.tail) };
const DOT = point(DOT_ANGLE);

/**
 * Ring + monoline S + accent dot with a comet tail. Icon only: never put a name next to it.
 * Dark theme only, no background. The dot and tail follow --accent-primary.
 * Mirrors docs/redesign/logo/logo-mark.svg (>= 40px) and logo-mark-small.svg (< 40px).
 */
export const Logo = ({ size = 24, className }: LogoProps) => {
  const isSmall = size < 40;
  const g = isSmall ? SMALL : FULL;
  const tail = isSmall ? TAILS.small : TAILS.full;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ display: "block" }} aria-hidden>
      <circle cx="50" cy="50" r={RING_RADIUS} stroke={INK} strokeOpacity={g.ringOpacity} strokeWidth={g.ringWidth} />
      {tail.map((segment) => (
        <path key={segment.d} d={segment.d} stroke={ACCENT} strokeOpacity={segment.opacity} strokeWidth={segment.width} />
      ))}
      <path d={S_PATH} stroke={INK} strokeWidth={g.sWidth} strokeLinecap="round" />
      <circle cx={DOT.x} cy={DOT.y} r={g.dotRadius} fill={ACCENT} />
    </svg>
  );
};
