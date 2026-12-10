import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DOCK_ITEMS = [
  { id: "invitation", label: "Invite", matchIds: ["verse", "saatphere", "invitation", "scratch", "countdown", "dear"] },
  { id: "events", label: "Events", matchIds: ["events"] },
  { id: "venues", label: "Venues", matchIds: ["venues", "blessing", "blessings"] },
  { id: "rsvp", label: "RSVP", matchIds: ["hosts", "rsvp", "footer"] },
];

export function MobileGlassDock({
  sectionIds,
  hasMusic,
  playing,
  onToggleMusic,
}: {
  sectionIds: string[];
  hasMusic: boolean;
  playing: boolean;
  onToggleMusic: () => void;
}) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "verse");

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { threshold: 0.35 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto flex w-full max-w-[430px] justify-center px-3">
      <motion.nav
        aria-label="Mobile quick navigation"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-pill pointer-events-auto flex w-full items-center justify-between gap-1 rounded-full p-1.5"
        style={{ background: "rgba(38, 9, 19, 0.72)" }}
      >
        <div className="flex flex-1 items-center gap-1">
          {DOCK_ITEMS.map((item) => {
            const isActive = item.matchIds.includes(activeId);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="relative flex min-h-[40px] flex-1 cursor-pointer items-center justify-center rounded-full px-2 text-[11.5px] font-bold uppercase tracking-[0.06em] transition-colors"
                style={{ color: isActive ? "#290912" : "#F3DFD6" }}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8dea3 0%, #d8a45c 52%, #f1cb82 100%)",
                      boxShadow: "0 4px 14px -4px rgba(216, 164, 92, 0.55)",
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>

        {hasMusic && (
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={playing ? "Pause music" : "Play music"}
            aria-pressed={playing}
            className="flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(247,220,159,0.32)] bg-white/10 active:scale-95"
          >
            <span
              className={`eq flex h-[15px] items-end gap-[2.5px] ${
                playing ? "playing" : ""
              }`}
            >
              {[12, 15, 9, 13].map((h, idx) => (
                <span
                  key={idx}
                  style={{
                    height: h,
                    transform: playing ? undefined : "scaleY(0.35)",
                  }}
                />
              ))}
            </span>
          </button>
        )}
      </motion.nav>
    </div>
  );
}

export function Toast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2">
      <AnimatePresence>
        {message && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="glass-pill absolute bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-semibold text-ink"
            style={{ background: "rgba(42, 10, 21, 0.9)" }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
