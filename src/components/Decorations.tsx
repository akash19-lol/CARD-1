import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: EASE },
    transitionEnd: { filter: "none" },
  },
};

export const sacredRevealVariants: Variants = {
  hidden: { opacity: 0, clipPath: "inset(-30% -6% -40% 106%)" },
  show: {
    opacity: 1,
    clipPath: "inset(-30% -6% -40% -6%)",
    transition: { duration: 1.4, ease: EASE },
    transitionEnd: { clipPath: "none" },
  },
};

export function RevealBlock({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div variants={revealVariants} className={className} style={style}>
      {children}
    </motion.div>
  );
}

export function SacredText({
  text,
  className,
  lang = "sa",
}: {
  text: string;
  className?: string;
  lang?: string;
}) {
  const [shimmer, setShimmer] = useState(false);
  return (
    <motion.p
      variants={sacredRevealVariants}
      lang={lang}
      className={className}
      onAnimationComplete={(def) => {
        if (def === "show") setShimmer(true);
      }}
    >
      <span className={`gold ${shimmer ? "shimmer" : ""}`}>{text}</span>
    </motion.p>
  );
}

function ChampagneGoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCE6B4" />
        <stop offset="50%" stopColor="#D8A45C" />
        <stop offset="100%" stopColor="#F7DC9F" />
      </linearGradient>
    </defs>
  );
}

export function Flourish({
  width = 160,
  className,
}: {
  width?: number;
  className?: string;
}) {
  const id = `fl-gold-${width}`;
  return (
    <svg
      width={width}
      height={width * 0.12}
      viewBox="0 0 200 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ChampagneGoldDefs id={id} />
      <g stroke={`url(#${id})`} strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 12 H74" />
        <path d="M126 12 H194" />
        <path d="M74 12 c 6 -9, 15 -9, 18 -2 c 2 5, -4 7, -6 3" />
        <path d="M126 12 c -6 -9, -15 -9, -18 -2 c -2 5, 4 7, 6 3" />
        <path d="M74 12 c 6 9, 15 9, 18 2" />
        <path d="M126 12 c -6 9, -15 9, -18 2" />
      </g>
      <path d="M100 5 l5 7 -5 7 -5 -7 z" fill={`url(#${id})`} />
      <circle cx="4" cy="12" r="1.6" fill={`url(#${id})`} />
      <circle cx="196" cy="12" r="1.6" fill={`url(#${id})`} />
    </svg>
  );
}

export function RingsIcon({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.64}
      viewBox="0 0 110 70"
      fill="none"
      aria-hidden="true"
    >
      <ChampagneGoldDefs id="ring-champagne" />
      <circle cx="66" cy="44" r="19" stroke="url(#ring-champagne)" strokeWidth="2.6" />
      <circle cx="44" cy="44" r="19" stroke="url(#ring-champagne)" strokeWidth="2.6" />
      <path
        d="M59.56 54.9 A19 19 0 0 1 50.5 61.85"
        stroke="#2E0B16"
        strokeWidth="5"
      />
      <path
        d="M59.56 54.9 A19 19 0 0 1 50.5 61.85"
        stroke="url(#ring-champagne)"
        strokeWidth="2.6"
      />
      <path d="M44 13 l5 5 -5 6 -5 -6 z" fill="url(#ring-champagne)" />
      <path
        d="M30 14 h3 M31.5 12.5 v3 M78 18 h3 M79.5 16.5 v3"
        stroke="url(#ring-champagne)"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MandalaWatermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      fill="none"
      stroke="#F7DC9F"
      strokeWidth="0.6"
    >
      <circle cx="100" cy="100" r="92" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="76" />
      <circle cx="100" cy="100" r="56" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="34" />
      {Array.from({ length: 12 }, (_, idx) => (
        <g key={idx} transform={`rotate(${idx * 30} 100 100)`}>
          <path d="M100 8 C110 28 110 42 100 56 C90 42 90 28 100 8 Z" />
          <path d="M100 66 C106 76 106 86 100 94 C94 86 94 76 100 66 Z" />
        </g>
      ))}
    </svg>
  );
}

const LEAF_COORDS: [number, number, number][] = [
  [96, 201, 200],
  [74, 193, 150],
  [56, 178, 205],
  [43, 158, 160],
  [36, 135, 215],
  [35, 112, 170],
  [41, 90, 225],
  [51, 70, 185],
];

export function Monogram() {
  const pathVar: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 2.2, ease: "easeInOut" },
    },
  };

  const leafVar = (i: number): Variants => ({
    hidden: { opacity: 0, scale: 0.4 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { delay: 0.5 + 0.14 * i, duration: 0.7 },
    },
  });

  const wreathHalf = (
    <>
      <motion.path
        d="M118 205 C 78 201, 41 172, 35 130 C 31 98, 41 71, 62 50"
        variants={pathVar}
      />
      <motion.path
        d="M62 50 C 70 40, 82 38, 88 46 C 92 52, 86 58, 80 54"
        variants={pathVar}
      />
      {LEAF_COORDS.map(([x, y, rot], idx) => (
        <g key={idx} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <motion.path
            variants={leafVar(idx)}
            style={{ transformBox: "fill-box", transformOrigin: "0% 50%" }}
            d="M0 0 C 4 -6, 12 -7, 17 -3 C 12 1, 5 2, 0 0 Z"
            fill="rgba(247,220,159,0.28)"
          />
        </g>
      ))}
      <motion.circle
        variants={leafVar(9)}
        cx="80"
        cy="54"
        r="1.8"
        fill="url(#mono-champagne)"
        stroke="none"
      />
      <motion.circle
        variants={leafVar(10)}
        cx="30"
        cy="120"
        r="1.6"
        fill="url(#mono-champagne)"
        stroke="none"
      />
    </>
  );

  return (
    <motion.div
      className="monogram relative mx-auto"
      style={{ width: 196, height: 180 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
      aria-label={`${weddingConfig.groomInitial} & ${weddingConfig.brideInitial} monogram`}
      role="img"
    >
      <motion.svg
        viewBox="0 0 240 220"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="url(#mono-champagne)"
        strokeWidth="1.3"
        strokeLinecap="round"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
      >
        <ChampagneGoldDefs id="mono-champagne" />
        <g>{wreathHalf}</g>
        <g transform="translate(240 0) scale(-1 1)">{wreathHalf}</g>
        <motion.path
          variants={leafVar(11)}
          d="M120 26 C 123 32, 123 39, 120 43 C 117 39, 117 32, 120 26 Z M120 43 C 114 40, 110 34, 112 29 C 115 33, 118 38, 120 43 Z M120 43 C 126 40, 130 34, 128 29 C 125 33, 122 38, 120 43 Z"
          fill="rgba(247,220,159,0.28)"
          stroke="url(#mono-champagne)"
          strokeWidth="0.9"
        />
        <motion.circle
          variants={leafVar(11)}
          cx="120"
          cy="206"
          r="2.6"
          fill="url(#mono-champagne)"
          stroke="none"
        />
      </motion.svg>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
        variants={{
          hidden: { opacity: 0, filter: "blur(8px)", scale: 0.96 },
          show: {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            transition: { duration: 1.3, delay: 0.25 },
            transitionEnd: { filter: "none" },
          },
        }}
      >
        <span
          className="font-script gold shimmer flex items-baseline"
          style={{ fontSize: 56, lineHeight: 1.2, transform: "translateY(8px)" }}
        >
          <span>{weddingConfig.groomInitial}</span>
          <span className="font-display italic" style={{ fontSize: 28, margin: "0 0.14em" }}>
            &amp;
          </span>
          <span>{weddingConfig.brideInitial}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

const PETALS = [
  { left: 12, delay: 0, dur: 13, size: 14, sway: 3.2 },
  { left: 30, delay: 4.5, dur: 15, size: 11, sway: 2.6 },
  { left: 52, delay: 2, dur: 12, size: 16, sway: 3.8 },
  { left: 70, delay: 7, dur: 14, size: 12, sway: 2.9 },
  { left: 86, delay: 3.2, dur: 16, size: 13, sway: 3.4 },
  { left: 42, delay: 9, dur: 13.5, size: 10, sway: 2.4 },
];

export function PetalOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <div
          key={idx}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <span style={{ animationDuration: `${p.sway}s` }}>
            <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25">
              <defs>
                <radialGradient id={`pg${idx}`} cx="35%" cy="30%" r="80%">
                  <stop offset="0%" stopColor="#FFF5E6" />
                  <stop offset="65%" stopColor="#F5C396" />
                  <stop offset="100%" stopColor="#C97E63" />
                </radialGradient>
              </defs>
              <path
                d="M10 1 C 17 6, 19 15, 10 24 C 1 15, 3 6, 10 1 Z"
                fill={`url(#pg${idx})`}
                opacity="0.72"
              />
              <path
                d="M10 4 C 11 10, 11 16, 10 21"
                stroke="#F7DC9F"
                strokeWidth="0.5"
                fill="none"
                opacity="0.55"
              />
            </svg>
          </span>
        </div>
      ))}
    </div>
  );
}

export function GoldDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const count = Math.round(Math.min(38, (width * height) / 14000));
    const particles = Array.from({ length: count }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      r: rand(0.6, 1.8),
      vy: rand(0.12, 0.35),
      drift: rand(0.2, 0.7),
      phase: rand(0, Math.PI * 2),
      tw: rand(0.6, 1.6),
    }));

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 16.7;
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.vy * dt;
        p.phase += 0.012 * p.tw * dt;
        p.x += 0.15 * Math.sin(p.phase) * p.drift * dt;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = rand(0, width);
        }
        const alpha = 0.28 + 0.32 * (0.5 + 0.5 * Math.sin(2 * p.phase));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 3.2 * p.r);
        g.addColorStop(0, `rgba(255, 246, 224, ${alpha})`);
        g.addColorStop(0.45, `rgba(242, 198, 120, ${0.65 * alpha})`);
        g.addColorStop(1, "rgba(242, 198, 120, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2 * p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

export function PinIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <circle cx="12" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
