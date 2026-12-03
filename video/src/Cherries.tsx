// The Cherié cherries from the logo, with small faces. Copied from the website's
// components/CherieCharacter.tsx so the video project stays separate.
// `sway` and `blink` are driven by the video frame instead of CSS.

const INK = "#1e0302";
const PINK = "#E8B7C2";
const CHERRY = "#630805";

function Face({ cx, blink }: { cx: number; blink: number }) {
  return (
    <g>
      <g transform={`translate(0 ${140 * (1 - blink)}) scale(1 ${blink})`}>
        <ellipse cx={cx - 10} cy="140" rx="3.4" ry="4.2" fill={INK} />
        <ellipse cx={cx + 10} cy="140" rx="3.4" ry="4.2" fill={INK} />
        <circle cx={cx - 9} cy="138.4" r="1.1" fill="#fff" />
        <circle cx={cx + 11} cy="138.4" r="1.1" fill="#fff" />
      </g>
      <circle cx={cx - 17} cy="151" r="5" fill={PINK} opacity="0.8" />
      <circle cx={cx + 17} cy="151" r="5" fill={PINK} opacity="0.8" />
      <path d={`M${cx - 6} 149 Q${cx} 156 ${cx + 6} 149`} stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Cherry({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="148" r="36" fill="#6e0b09" />
      <circle cx={cx - 6} cy="140" r="27" fill="#9a1a14" opacity="0.75" />
      <ellipse cx={cx - 15} cy="127" rx="7" ry="4" fill="#fff" opacity="0.75" transform={`rotate(-30 ${cx - 15} 127)`} />
    </g>
  );
}

export function Cherries({ size, sway, blink }: { size: number; sway: number; blink: number }) {
  return (
    <svg viewBox="-20 -20 240 240" width={size} height={size}>
      <circle cx="100" cy="100" r="118" fill="#EEDCC8" />
      <circle cx="100" cy="100" r="108" fill="none" stroke={CHERRY} strokeWidth="1" />
      <g transform={`translate(0 6) rotate(${sway} 100 20)`}>
        <path d="M100 20 C 112 6, 134 4, 148 14 C 134 26, 114 28, 100 20 Z" fill={CHERRY} />
        <path d="M100 20 C 96 50, 78 80, 68 114" stroke="#4a1408" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M100 20 C 104 50, 122 80, 132 114" stroke="#4a1408" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <Cherry cx={66} />
        <Cherry cx={134} />
        <Face cx={66} blink={blink} />
        <Face cx={134} blink={blink} />
      </g>
    </svg>
  );
}

/**
 * A soft wire-free bralette line drawing (an illustration, not a product photo).
 * `draw` goes 0 → 1: the outline draws itself, then the soft fill fades in.
 */
export function BraletteSketch({ size, draw }: { size: number; draw: number }) {
  const line = Math.min(1, draw / 0.75);
  const fill = Math.max(0, (draw - 0.6) / 0.4);
  const stroke = {
    stroke: CHERRY,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1 - line,
  };
  return (
    <svg viewBox="0 0 320 240" width={size} height={(size * 240) / 320}>
      <path d="M112 34 C114 60 116 80 118 98" fill="none" {...stroke} />
      <path d="M208 34 C206 60 204 80 202 98" fill="none" {...stroke} />
      <path d="M72 152 C80 118 98 98 118 98 C136 104 152 124 160 152 Z" fill="#F7F2EC" fillOpacity={fill} {...stroke} />
      <path d="M160 152 C168 124 184 104 202 98 C222 98 240 118 248 152 Z" fill="#F7F2EC" fillOpacity={fill} {...stroke} />
      <path d="M96 140 C104 124 114 114 124 110" fill="none" {...stroke} stroke="#B5525F" strokeWidth={1.2} />
      <path d="M224 140 C216 124 206 114 196 110" fill="none" {...stroke} stroke="#B5525F" strokeWidth={1.2} />
      <path d="M64 152 L256 152 C259 164 259 178 256 190 L64 190 C61 178 61 164 64 152 Z" fill="#E6D5BD" fillOpacity={fill} {...stroke} />
      <path d="M68 171 L252 171" fill="none" stroke={CHERRY} strokeWidth={1} strokeDasharray="2 4" opacity={fill} />
    </svg>
  );
}
