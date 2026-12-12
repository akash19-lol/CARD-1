import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { WeddingEvent } from "../data/weddingConfig";
import { formatSlashDate } from "../utils/calendar";

const ARCH_PATH =
  "M0 300 L0 118 C0 66 44 40 86 24 C102 18 112 10 118 0 C124 10 134 18 150 24 C192 40 236 66 236 118 L236 300 Z";

function paintChampagneFoil(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createLinearGradient(0, 0, 236, 300);
  grad.addColorStop(0, "#e7c682");
  grad.addColorStop(0.28, "#fdf1d3");
  grad.addColorStop(0.52, "#c68b45");
  grad.addColorStop(0.75, "#f5dc9f");
  grad.addColorStop(1, "#a67032");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 236, 300);

  const count = Math.round(70800 / 136);
  for (let i = 0; i < count; i++) {
    const x = 236 * Math.random();
    const y = 300 * Math.random();
    const r = 1.3 * Math.random() + 0.2;
    ctx.fillStyle =
      Math.random() > 0.45
        ? `rgba(255,252,240,${0.35 + 0.6 * Math.random()})`
        : `rgba(110,70,22,${0.22 + 0.32 * Math.random()})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,254,248,0.95)";
  for (let i = 0; i < 9; i++) {
    const x = 20 + 196 * Math.random();
    const y = 50 + 230 * Math.random();
    const s = 4 + 7 * Math.random();
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }
}

export function ScratchCard({
  ev,
  title,
}: {
  ev: WeddingEvent;
  title?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef(0);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 236 * dpr;
    canvas.height = 300 * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    paintChampagneFoil(ctx);
  }, []);

  const toLocal = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 236,
      y: ((e.clientY - rect.top) / rect.height) * 300,
    };
  };

  const scratchAt = (pt: { x: number; y: number }) => {
    if (!started) setStarted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 40;
    ctx.beginPath();
    const prev = lastPtRef.current ?? pt;
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x + 0.01, pt.y);
    ctx.stroke();
    lastPtRef.current = pt;

    if (++strokesRef.current % 10 === 0 && !revealed) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 96) {
        total++;
        if (data[i] < 40) cleared++;
      }
      if (total > 0 && cleared / total > 0.48) {
        setRevealed(true);
        navigator.vibrate?.([20, 40, 20]);
      }
    }
  };

  return (
    <div
      className="relative mx-auto select-none"
      style={{
        width: 236,
        height: 300,
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      {/* Frosted dark-glass revealed card */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-10 text-center"
        style={{
          clipPath: `path("${ARCH_PATH}")`,
          background:
            "linear-gradient(155deg, rgba(255,255,255,0.92), rgba(246,238,225,0.85))",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <p className="label text-[10.5px] text-deco">Save the date</p>
        <p className="font-script gold mt-1 text-[38px] leading-[1.1]">
          {title ?? ev.title}
        </p>
        <p className="font-caps gold mt-1 text-[22px] font-semibold tracking-[0.06em]">
          {formatSlashDate(ev)}
        </p>
        <div className="my-2.5 h-px w-24 bg-[linear-gradient(90deg,transparent,#F7DC9F,transparent)]" />
        <p className="font-display text-[15px] italic leading-snug text-ink-soft">
          {ev.day}
          <br />
          {ev.time}
        </p>
      </div>

      {/* Gold foil canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Scratch to reveal the date"
        role="img"
        className="absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-1000"
        style={{
          clipPath: `path("${ARCH_PATH}")`,
          touchAction: "none",
          opacity: revealed ? 0 : 1,
          pointerEvents: revealed ? "none" : "auto",
        }}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          setStarted(true);
          lastPtRef.current = null;
          scratchAt(toLocal(e));
        }}
        onPointerMove={(e) => {
          if (e.buttons) scratchAt(toLocal(e));
        }}
        onPointerUp={() => {
          lastPtRef.current = null;
        }}
      />

      {/* Arch border */}
      <svg
        className="pointer-events-none absolute inset-0"
        width={236}
        height={300}
        viewBox="0 0 236 300"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <path d={ARCH_PATH} fill="none" stroke="rgba(247,220,159,0.75)" strokeWidth="2.2" />
        <path
          d={ARCH_PATH}
          fill="none"
          stroke="rgba(247,220,159,0.35)"
          strokeWidth="1"
          transform="translate(7.08 9) scale(0.94)"
        />
      </svg>

      {/* Hand swipe hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[52%] flex flex-col items-center transition-opacity duration-500"
        style={{ opacity: started ? 0 : 1 }}
      >
        <motion.svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="rgba(255,250,240,0.95)"
          stroke="#4A1A0E"
          strokeWidth="1.3"
          animate={started ? { x: 0 } : { x: [-14, 14, -14], rotate: [-8, 8, -8] }}
          transition={{
            duration: 2.4,
            repeat: started ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5V4a1.5 1.5 0 0 1 3 0v6m0-1a1.5 1.5 0 0 1 3 0v4.5a6.5 6.5 0 0 1-6.5 6.5h-.6a6 6 0 0 1-4.6-2.2l-3-3.8a1.6 1.6 0 0 1 2.4-2.1L9 14" />
        </motion.svg>
        <p
          className="label mt-1.5 text-[10px] text-[#3a160c]"
          style={{ textShadow: "0 1px 0 rgba(255,248,225,0.75)" }}
        >
          Swipe to reveal
        </p>
      </div>

      {/* Reveal burst particles */}
      <AnimatePresence>
        {revealed &&
          Array.from({ length: 10 }, (_, idx) => {
            const angle = (idx / 10) * Math.PI * 2;
            return (
              <motion.span
                key={idx}
                className="pointer-events-none absolute left-1/2 top-1/2 block h-2 w-2 rounded-full"
                style={{ background: "radial-gradient(circle,#fff9e6,#D8A45C)" }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                animate={{
                  x: 130 * Math.cos(angle),
                  y: 150 * Math.sin(angle),
                  opacity: 0,
                  scale: 1.2,
                }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
}
