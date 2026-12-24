"use client";

import { useEffect, useRef, useState } from "react";

// A simulated spectrogram drawn as a surface. Time runs right to left,
// frequency rises away from the viewer, and height is loudness. Each kind of
// sound has its own shape: whale calls are curved ridges, clicks are thin
// walls, engines are long parallel ridges. A sound lights up once it crosses
// the listening line: cyan to white for animals, sand for people.
// The colors below mirror the theme tokens in app/globals.css; a canvas
// cannot read CSS variables per stroke cheaply, so they are repeated here.

const ROWS = 58;
const DEPTH = 3.4;
const SPEED = 0.085; // screen widths per second, at the front edge
const LISTEN = 0.2; // where the listening line sits, in world units
const CELL = 1.2; // one sound per cell of time
const VESSEL_CELL = 3.6;
const SHADES = 14;
const BG = "#2541b2";

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Smooth noise along time, different on every row.
const noise = (x: number, row: number) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i, row) * (1 - u) + hash(i + 1, row) * u;
};

const bump = (d: number, width: number) => Math.exp(-((d / width) ** 2));
const fade = (p: number, edge: number) =>
  smooth(0, edge, p) * smooth(1, 1 - edge, p);

type Sound = {
  label: string;
  human?: boolean;
  length: number;
  band: [number, number]; // frequencies it can reach, so other rows skip it
  // Loudness at p (0 to 1 through the sound) and v (0 low, 1 high frequency).
  level: (p: number, v: number, seed: number) => number;
  // Where the label's stem stands: time, frequency and height.
  tag: [number, number, number];
};

const upcall: Sound = {
  label: "right whale",
  length: 0.62,
  band: [0, 0.85],
  level: (p, v, seed) =>
    bump(v - 0.08 - seed * 0.14 - 0.44 * Math.pow(p, 1.7), 0.05) * fade(p, 0.18),
  tag: [0.8, 0.45, 0.98],
};

// A phrase of five notes, each with a quieter overtone.
const humpback: Sound = {
  label: "humpback song",
  length: 0.98,
  band: [0, 1],
  level: (p, v, seed) => {
    const n = Math.min(4, Math.floor(p * 5));
    const q = (p * 5 - n) / 0.84;
    if (q >= 1) return 0;
    const bend = [q, 1 - q, 4 * q * (1 - q), 1 - q, q][n];
    const f = 0.13 + 0.05 * seed + 0.05 * (n % 3) + 0.17 * bend;
    return (
      (bump(v - f, 0.038) * 0.85 + bump(v - f * 2.1, 0.042) * 0.5) * fade(q, 0.25)
    );
  },
  tag: [0.52, 0.62, 0.95],
};

// Short, evenly spaced and spread across the whole band.
const clicks: Sound = {
  label: "sperm whale clicks",
  length: 0.8,
  band: [0, 1],
  level: (p, v) => {
    const x = p * 9;
    const d = ((x - Math.floor(x) - 0.5) / 9) * 0.8;
    return bump(d, 0.013) * (0.18 + 0.4 * smooth(0.05, 0.7, v)) * fade(p, 0.12);
  },
  tag: [0.61, 0.8, 0.56],
};

// Hard strikes with an echo that dies faster at high frequency.
const pile: Sound = {
  label: "pile driving",
  human: true,
  length: 0.95,
  band: [0, 1],
  level: (p, v) => {
    const x = p * 4;
    const d = ((x - Math.floor(x)) / 4) * 0.95;
    const echo = smooth(0, 0.014, d) * Math.exp(-d / (0.02 + 0.06 * (1 - v)));
    return echo * 1.15 * (1 - 0.72 * smooth(0.1, 0.95, v)) * smooth(1, 0.96, p);
  },
  tag: [0.52, 0.55, 0.6],
};

// Engine tones: parallel lines that drift down as the ship goes by.
const vessel: Sound = {
  label: "vessel",
  human: true,
  length: 2.3,
  band: [0.52, 1],
  level: (p, v) => {
    const drift = 0.045 * smooth(0.3, 0.7, p);
    const throb = 0.82 + 0.18 * Math.sin(p * 150);
    return (
      (bump(v - 0.66 + drift, 0.02) * 0.42 +
        bump(v - 0.78 + drift, 0.02) * 0.5 +
        bump(v - 0.9 + drift, 0.02) * 0.42) *
      throb *
      fade(p, 0.25)
    );
  },
  tag: [0.3, 0.78, 0.4],
};

const ORDER = [upcall, clicks, upcall, humpback, pile];

type Event = { sound: Sound; start: number; seed: number };

// Every sound that overlaps the stretch of time from t0 to t1.
function eventsBetween(t0: number, t1: number) {
  const events: Event[] = [];
  const add = (sound: Sound, start: number, seed: number) => {
    if (start < t1 && start + sound.length > t0) events.push({ sound, start, seed });
  };
  for (let k = Math.floor(t0 / CELL) - 1; k <= t1 / CELL; k++) {
    const sound = ORDER[((k % ORDER.length) + ORDER.length) % ORDER.length];
    add(sound, k * CELL + hash(k, 7) * (CELL - sound.length), hash(k, 3));
  }
  for (let k = Math.floor(t0 / VESSEL_CELL) - 1; k <= t1 / VESSEL_CELL; k++) {
    add(vessel, k * VESSEL_CELL + 1.1, hash(k, 5));
  }
  return events;
}

export default function Soundscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mono = getComputedStyle(document.body).fontFamily;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let clock = 40;
    let rise = reduced.matches ? 1 : 0;

    const draw = () => {
      const narrow = w < 640;
      const horizon = h * (narrow ? 0.61 : 0.59);
      const floor = h * 1.04;
      const unit = narrow ? w * 1.7 : w;
      const amp = Math.min(h * 0.17, 150) * smooth(0, 1, rise);
      const now = clock * SPEED;
      const step = narrow ? 4 : 5;

      const zAt = (v: number) => 1 + v * DEPTH;
      const yAt = (z: number) => horizon + (floor - horizon) * ((1 / z - 0.2) / 0.8);
      const xAt = (world: number, z: number) => w / 2 + (world * unit) / z;

      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";

      const reach = (w / 2 + step) / unit;
      const visible = eventsBetween(now - reach * zAt(1), now + reach * zAt(1));

      for (let r = ROWS - 1; r >= 0; r--) {
        const v = r / (ROWS - 1);
        const z = zAt(v);
        const y0 = yAt(z);
        const near = 1 - v;
        const lift = amp / Math.pow(z, 0.7);
        // Lit segments, grouped by brightness so each group is one stroke.
        const lit = new Map<number, Path2D>();
        const here = visible.filter(
          ({ sound, start }) =>
            v >= sound.band[0] &&
            v <= sound.band[1] &&
            start < now + reach * z &&
            start + sound.length > now - reach * z
        );
        let px = 0;
        let py = 0;

        const ridge = new Path2D();
        for (let x = -step; x <= w + step; x += step) {
          const world = ((x - w / 2) * z) / unit;
          const t = world + now;
          let animal = 0;
          let human = 0;
          for (const { sound, start, seed } of here) {
            const p = (t - start) / sound.length;
            if (p <= 0 || p >= 1) continue;
            const level = sound.level(p, v, seed);
            if (sound.human) human += level;
            else animal += level;
          }
          const e = animal + human;
          const n = noise(t * 34, r) * 0.13 + noise(t * 9, r + 90) * 0.09;
          const y = y0 - (n + e * 0.95) * lift;
          if (x === -step) ridge.moveTo(x, y);
          else {
            ridge.lineTo(x, y);
            const glow = e * smooth(LISTEN + 0.02, LISTEN - 0.05, world);
            if (glow > 0.05) {
              const shade = Math.min(SHADES, Math.ceil(glow * SHADES));
              const key = human > animal ? -shade : shade;
              let path = lit.get(key);
              if (!path) lit.set(key, (path = new Path2D()));
              path.moveTo(px, py);
              path.lineTo(x, y);
            }
          }
          px = x;
          py = y;
        }
        // Hide whatever sits behind this ridge, then draw its edge.
        const body = new Path2D(ridge);
        body.lineTo(w + step, h + 40);
        body.lineTo(-step, h + 40);
        ctx.fillStyle = BG;
        ctx.fill(body);
        ctx.strokeStyle = `rgba(170,190,245,${0.11 + near * 0.33})`;
        ctx.lineWidth = 0.6 + near * 0.5;
        ctx.stroke(ridge);

        for (const [key, path] of lit) {
          const g = Math.abs(key) / SHADES;
          const [red, green, blue] =
            key < 0
              ? [240 + g * 15, 200 + g * 36, 150 + g * 55]
              : [6 + g * 249, 190 + g * 65, 225 + g * 30];
          ctx.strokeStyle = `rgba(${red | 0},${green | 0},${blue | 0},${Math.min(1, g * 1.5)})`;
          ctx.lineWidth = 0.8 + g * (0.7 + near);
          ctx.stroke(path);
        }
      }

      // The listening line, lying on the surface.
      const zFar = zAt(1);
      const line = ctx.createLinearGradient(0, yAt(zFar), 0, h);
      line.addColorStop(0, "rgba(6,190,225,0)");
      line.addColorStop(1, "rgba(6,190,225,0.75)");
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xAt(LISTEN, zFar), yAt(zFar));
      ctx.lineTo(xAt(LISTEN, 1), yAt(1));
      ctx.stroke();

      // Name each sound once it has crossed the line.
      ctx.font = `10px ${mono}`;
      ctx.textBaseline = "middle";
      for (const { sound, start } of visible) {
        const [p, v, height] = sound.tag;
        const z = zAt(v);
        const world = start + sound.length * p - now;
        const x = xAt(world, z);
        const alpha =
          smooth(LISTEN - 0.03, LISTEN - 0.1, world) *
          smooth(w * (narrow ? 0.08 : 0.17), w * (narrow ? 0.2 : 0.25), x) *
          smooth(0.6, 1, rise);
        if (alpha <= 0) continue;
        const top = yAt(z) - (height * amp) / Math.pow(z, 0.7);
        // Ships overlap other sounds, so their labels stand a little taller.
        const stem = sound === vessel ? 48 : 30;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sound.human ? "#f3cf9f" : "#06bee1";
        ctx.beginPath();
        ctx.moveTo(x, top - 4);
        ctx.lineTo(x, top - stem);
        ctx.lineTo(x + 8, top - stem);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.fillText(sound.label, x + 13, top - stem);
        ctx.globalAlpha = 1;
      }
    };

    const tick = (ms: number) => {
      const dt = Math.min(0.05, last ? (ms - last) / 1000 : 0);
      last = ms;
      if (!pausedRef.current) {
        clock += dt;
        rise = Math.min(1, rise + dt / 1.8);
        draw();
      }
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduced.matches) {
        rise = 1;
        draw();
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reduced.addEventListener("change", start);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", start);
    };
  }, []);

  const toggle = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="soundscape pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      <button
        type="button"
        onClick={toggle}
        className="label -my-3 cursor-pointer py-3 transition-colors hover:text-foreground motion-reduce:hidden"
      >
        {paused ? "Play" : "Pause"} simulated audio
      </button>
    </>
  );
}
