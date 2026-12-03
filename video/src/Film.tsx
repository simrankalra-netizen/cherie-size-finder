// Cherié: a 60-second brand film. It works in landscape (1920x1080) and vertical
// (1080x1920): each scene checks the video's shape and lays itself out to fit.
// Copy rule: fit, softness, comfort and honest sizing only. No fabric,
// sustainability or skin claims, no statistics, reviews or dates.
// The brand is always written "Cherié".

import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadJost } from "@remotion/google-fonts/Jost";
import { loadFont as loadSacramento } from "@remotion/google-fonts/Sacramento";
import { BraletteSketch, Cherries } from "./Cherries";

const serif = loadCormorant("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
loadCormorant("italic", { weights: ["600"], subsets: ["latin"] });
const sans = loadJost("normal", { weights: ["400", "500"], subsets: ["latin"] }).fontFamily;
const script = loadSacramento("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

const C = {
  cherry: "#630805",
  glow: "#7A0D0A",
  deep: "#460501",
  cream: "#EEDCC8",
  gold: "#CAA392",
  sparkle: "#F6E4CE",
  blush: "#E8B7C2",
  rose: "#B5525F",
  paper: "#F7F2EC",
  soft: "#E6D4C6",
};

// Scene timings in frames (30 frames = 1 second). Total: exactly 60 seconds.
const SCENES = [
  { id: "intro", from: 0, len: 240 }, //  0–8s   sparkles, then the monogram
  { id: "words", from: 240, len: 300 }, //  8–18s  Soft. Wire-free. Sized with care.
  { id: "bralette", from: 540, len: 360 }, // 18–30s  the first piece
  { id: "finder", from: 900, len: 360 }, // 30–42s  the size finder
  { id: "promise", from: 1260, len: 300 }, // 42–52s  our promise
  { id: "end", from: 1560, len: 240 }, // 52–60s  end card (holds still at the end)
] as const;
export const FILM_FRAMES = 1800;

const ease = Easing.bezier(0.2, 0.7, 0.2, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Is this the tall (phone) version? */
function useVertical() {
  const { width, height } = useVideoConfig();
  return height > width;
}

/** Soft entrance: fades in, rises and un-blurs, starting at frame `at`. */
function Enter({ at, dur = 30, rise = 30, style, children }: { at: number; dur?: number; rise?: number; style?: CSSProperties; children: ReactNode }) {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * rise}px)`, filter: `blur(${(1 - p) * 10}px)` }}>
      {children}
    </div>
  );
}

/** Fades a scene in (and out, unless it's the last one) so scenes cross softly. */
function SceneFade({ len, fadeOut, children }: { len: number; fadeOut: boolean; children: ReactNode }) {
  const f = useCurrentFrame();
  const o = fadeOut
    ? interpolate(f, [0, 18, len - 20, len], [0, 1, 1, 0], clamp)
    : interpolate(f, [0, 18], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
}

// ---------- Background ----------

function Sparkle({ x, y, size, phase, appear }: { x: string; y: string; size: number; phase: number; appear: number }) {
  const f = useCurrentFrame();
  const t = (Math.sin((f / 30) * 1.6 + phase) + 1) / 2;
  const fadeIn = interpolate(f, [appear, appear + 30], [0, 1], clamp);
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: fadeIn * (0.3 + t * 0.7),
        transform: `scale(${0.6 + t * 0.4}) rotate(${t * 20}deg)`,
      }}
    >
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill={C.sparkle} />
    </svg>
  );
}

const SPARKLES = [
  { x: "6%", y: "24%", size: 30, phase: 0, appear: 6 },
  { x: "86%", y: "11%", size: 22, phase: 1.3, appear: 16 },
  { x: "91%", y: "66%", size: 34, phase: 2.4, appear: 26 },
  { x: "7%", y: "77%", size: 20, phase: 3.1, appear: 36 },
  { x: "50%", y: "6%", size: 16, phase: 4.2, appear: 46 },
  { x: "73%", y: "88%", size: 18, phase: 5.0, appear: 56 },
  { x: "24%", y: "9%", size: 14, phase: 0.7, appear: 66 },
];

/** Cherry background with the logo's centre glow, drifting slowly, plus a thin gold frame. */
function Background() {
  const f = useCurrentFrame();
  const v = useVertical();
  const gx = 50 + Math.sin(f / 140) * 8;
  const gy = 46 + Math.cos(f / 170) * 6;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${gx}% ${gy}%, ${C.glow} 0%, ${C.cherry} 50%, ${C.deep} 100%)` }}>
      <div style={{ position: "absolute", inset: v ? 40 : 48, border: `1px solid ${C.gold}`, opacity: 0.5 }} />
      {SPARKLES.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}
    </AbsoluteFill>
  );
}

// ---------- Shared pieces ----------

const labelStyle: CSSProperties = {
  fontFamily: sans,
  fontWeight: 500,
  fontSize: 28,
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  color: C.gold,
};
const heading: CSSProperties = { fontFamily: serif, fontWeight: 600, color: C.cream, lineHeight: 1.08, margin: 0 };
const center: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
};

/** The website's hero monogram: a big italic "C" in a cream circle, with a turning ring of words. */
function Monogram({ size, turn }: { size: number; turn: number }) {
  const f = useCurrentFrame();
  const cIn = interpolate(f, [24, 70], [0, 1], { ...clamp, easing: ease });
  const nameIn = interpolate(f, [50, 90], [0, 1], { ...clamp, easing: ease });
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: C.cream,
        boxShadow: `0 0 0 2px ${C.gold}, 0 40px 100px rgba(20,0,0,0.5), 0 0 140px rgba(232,183,194,0.18)`,
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", inset: size * 0.04, borderRadius: "50%", border: `1px solid ${C.cherry}`, opacity: 0.6 }} />
      <svg viewBox="0 0 400 400" width={size} height={size} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <path id="ring" d="M200 200 m-150 0 a150 150 0 1 1 300 0 a150 150 0 1 1 -300 0" />
        </defs>
        <g transform={`rotate(${turn} 200 200)`}>
          <text fill={C.cherry} style={{ fontFamily: sans, fontWeight: 500, fontSize: 15, letterSpacing: "0.28em", textTransform: "uppercase" }}>
            <textPath href="#ring" startOffset="0" textLength="930" lengthAdjust="spacing">
              Soft · Wire-free · Sized with care · S · M · L · XL ·
            </textPath>
          </text>
        </g>
        <circle cx="200" cy="200" r="118" fill="none" stroke={C.cherry} strokeWidth="1" opacity="0.5" />
        <text
          x="196"
          y="258"
          textAnchor="middle"
          fill={C.cherry}
          opacity={cIn}
          style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 600, fontSize: 200, filter: `blur(${(1 - cIn) * 6}px)` }}
        >
          C
        </text>
        <text
          x="200"
          y="300"
          textAnchor="middle"
          fill={C.rose}
          opacity={nameIn}
          style={{ fontFamily: sans, fontWeight: 500, fontSize: 14, letterSpacing: "0.4em" }}
        >
          CHERIÉ
        </text>
      </svg>
    </div>
  );
}

// ---------- Scenes ----------

function Intro() {
  const f = useCurrentFrame();
  const v = useVertical();
  const float = Math.sin(f / 35) * 8;
  return (
    <AbsoluteFill style={center}>
      <Enter at={10} dur={50} rise={80}>
        <div style={{ transform: `translateY(${float}px)` }}>
          <Monogram size={v ? 720 : 600} turn={f * 0.2} />
        </div>
      </Enter>
      <Enter at={120} style={{ marginTop: v ? 80 : 48 }}>
        <span style={labelStyle}>Introducing our first drop</span>
      </Enter>
    </AbsoluteFill>
  );
}

function Words() {
  const v = useVertical();
  const size = v ? 128 : 160;
  return (
    <AbsoluteFill style={{ ...center, gap: v ? 30 : 16 }}>
      <Enter at={12} rise={40}>
        <h2 style={{ ...heading, fontSize: size }}>Soft.</h2>
      </Enter>
      <Enter at={62} rise={40}>
        <h2 style={{ ...heading, fontSize: size }}>Wire-free.</h2>
      </Enter>
      <Enter at={112} rise={40}>
        <h2 style={{ ...heading, fontSize: size, fontStyle: "italic", color: C.blush }}>Sized with care.</h2>
      </Enter>
    </AbsoluteFill>
  );
}

function Bralette() {
  const f = useCurrentFrame();
  const v = useVertical();
  const draw = interpolate(f, [20, 130], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const card = (
    <Enter at={6} rise={-40}>
      <div
        style={{
          width: v ? 640 : 560,
          background: C.paper,
          borderRadius: v ? "340px 340px 32px 32px" : "300px 300px 28px 28px",
          padding: v ? "80px 40px 56px" : "70px 40px 52px",
          boxShadow: "0 30px 80px rgba(20,0,0,0.4)",
          ...center,
        }}
      >
        <div style={{ width: v ? 420 : 380, height: v ? 420 : 380, borderRadius: "50%", background: "#F4D6DC", ...center }}>
          <BraletteSketch size={v ? 350 : 320} draw={draw} />
        </div>
        <p style={{ fontFamily: script, color: C.rose, fontSize: v ? 72 : 64, margin: "24px 0 0", lineHeight: 1.1 }}>the first piece</p>
      </div>
    </Enter>
  );
  const text = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: v ? "center" : "flex-start", textAlign: v ? "center" : "left", maxWidth: v ? 900 : 820 }}>
      <Enter at={50}>
        <span style={labelStyle}>Our first piece</span>
      </Enter>
      <Enter at={72} style={{ marginTop: 24 }}>
        <h2 style={{ ...heading, fontSize: v ? 104 : 100 }}>The soft wire-free bralette</h2>
      </Enter>
      <Enter at={140} style={{ marginTop: 30 }}>
        <p style={{ ...heading, fontSize: v ? 84 : 80 }}>₹1,499</p>
      </Enter>
    </div>
  );
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: v ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: v ? 70 : 120,
        padding: v ? "0 90px" : "0 160px",
      }}
    >
      {card}
      {text}
    </AbsoluteFill>
  );
}

function Finder() {
  const f = useCurrentFrame();
  const v = useVertical();
  const sizes = ["S", "M", "L", "XL"];
  return (
    <AbsoluteFill style={{ ...center, padding: v ? "0 90px" : "0 200px" }}>
      <Enter at={6}>
        <Cherries size={v ? 220 : 170} sway={Math.sin(f / 22) * 4} blink={f % 110 > 104 ? 0.15 : 1} />
      </Enter>
      <Enter at={24} style={{ marginTop: v ? 50 : 34 }}>
        <span style={labelStyle}>The Cherié size finder</span>
      </Enter>
      <Enter at={40} style={{ marginTop: 24 }}>
        <h2 style={{ ...heading, fontSize: v ? 112 : 110 }}>Find your size in a minute</h2>
      </Enter>
      <div style={{ display: "flex", gap: v ? 24 : 28, marginTop: v ? 70 : 52 }}>
        {sizes.map((s, i) => (
          <Enter key={s} at={100 + i * 16} rise={-30}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: v ? 170 : 150,
                height: v ? 170 : 150,
                borderRadius: "50%",
                border: `2px solid ${C.gold}`,
                fontFamily: serif,
                fontWeight: 600,
                fontSize: v ? 72 : 64,
                color: C.cream,
              }}
            >
              {s}
            </span>
          </Enter>
        ))}
      </div>
      <Enter at={200} style={{ marginTop: v ? 80 : 56 }}>
        <p style={{ ...heading, fontSize: v ? 76 : 70, fontStyle: "italic", color: C.blush }}>
          Two measurements.{v ? <br /> : " "}One honest answer.
        </p>
      </Enter>
    </AbsoluteFill>
  );
}

function OurPromise() {
  const v = useVertical();
  const line: CSSProperties = { ...heading, fontSize: v ? 96 : 96 };
  return (
    <AbsoluteFill style={{ ...center, padding: v ? "0 90px" : "0 200px", gap: v ? 56 : 34 }}>
      <Enter at={6}>
        <span style={labelStyle}>Our promise</span>
      </Enter>
      <Enter at={24}>
        <h2 style={line}>We won&apos;t guess.</h2>
      </Enter>
      <Enter at={84}>
        <h2 style={line}>Your measurements stay with you.</h2>
      </Enter>
      <Enter at={150} dur={40}>
        <p style={{ fontFamily: script, color: C.blush, fontSize: v ? 150 : 140, margin: 0, lineHeight: 1.1 }}>Made to fit you.</p>
      </Enter>
    </AbsoluteFill>
  );
}

function End() {
  const f = useCurrentFrame();
  const v = useVertical();
  // The ring stops turning for the last 3 seconds so the end card holds still.
  const turn = Math.min(f, 150) * 0.2;
  return (
    <AbsoluteFill style={center}>
      <Enter at={6} dur={40} rise={40}>
        <Monogram size={v ? 560 : 420} turn={turn} />
      </Enter>
      <Enter at={40} style={{ marginTop: v ? 80 : 44 }}>
        <p style={{ ...heading, fontSize: v ? 72 : 64 }}>₹1,499 · Sizes S to XL</p>
      </Enter>
      <Enter at={70} style={{ marginTop: v ? 60 : 36 }}>
        <span style={labelStyle}>Find your size at</span>
      </Enter>
      <Enter at={84} style={{ marginTop: 16 }}>
        <p style={{ fontFamily: sans, fontWeight: 500, fontSize: v ? 60 : 56, color: C.cream, margin: 0, letterSpacing: "0.02em" }}>
          cherie-india.vercel.app
        </p>
      </Enter>
    </AbsoluteFill>
  );
}

const VIEWS: Record<(typeof SCENES)[number]["id"], () => ReactNode> = {
  intro: Intro,
  words: Words,
  bralette: Bralette,
  finder: Finder,
  promise: OurPromise,
  end: End,
};

export function Film() {
  return (
    <AbsoluteFill style={{ backgroundColor: C.cherry }}>
      <Background />
      {SCENES.map((s, i) => {
        const View = VIEWS[s.id];
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.len}>
            <SceneFade len={s.len} fadeOut={i < SCENES.length - 1}>
              <View />
            </SceneFade>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
