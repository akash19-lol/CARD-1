import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

const targetMs = new Date(weddingConfig.countdownTargetISO).getTime();

function computeParts(nowMs: number) {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    done: diff === 0,
    parts: [
      { label: "Days", value: Math.floor(diff / 86400000) },
      { label: "Hours", value: Math.floor(diff / 3600000) % 24 },
      { label: "Mins", value: Math.floor(diff / 60000) % 60 },
      { label: "Secs", value: Math.floor(diff / 1000) % 60 },
    ],
  };
}

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};

const getSnapshot = () => 1000 * Math.floor(Date.now() / 1000);

export function Countdown() {
  const now = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const state = now === null ? null : computeParts(now);

  if (state?.done) {
    return (
      <p className="font-display max-w-[18rem] text-[17px] italic leading-relaxed text-ink">
        With divine blessings, the {weddingConfig.occasionLong} of{" "}
        {weddingConfig.groomShortName} &amp; {weddingConfig.brideShortName} has
        taken place. Thank you for your warm wishes!
      </p>
    );
  }

  const parts = state?.parts ?? computeParts(targetMs).parts;

  return (
    <div className="grid w-full grid-cols-4 gap-2.5" role="timer" aria-live="off">
      {parts.map((item) => (
        <div
          key={item.label}
          className="glass-card flex flex-col items-center rounded-2xl px-1 pb-2.5 pt-3"
        >
          <div className="relative h-[36px] w-full overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={state ? item.value : "x"}
                className="font-display gold absolute inset-0 flex items-center justify-center text-[30px] font-bold tabular-nums leading-none"
                initial={{ opacity: 0, y: -14, rotateX: 70 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 14, rotateX: -70 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              >
                {state ? String(item.value).padStart(2, "0") : "--"}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
