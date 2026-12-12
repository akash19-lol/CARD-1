import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { WeddingEvent } from "../data/weddingConfig";
import { downloadICS, getGoogleCalendarUrl, getMapsUrl } from "../utils/calendar";
import { CalendarIcon, PinIcon, RevealBlock } from "./Decorations";

export function CalendarMenu({
  ev,
  label = "Add to Calendar",
  className = "btn",
  icon,
}: {
  ev: WeddingEvent;
  label?: string;
  className?: string;
  icon?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div ref={wrapRef} className="relative w-full">
      <button
        type="button"
        className={className}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {icon}
        {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-card absolute bottom-[calc(100%+8px)] left-1/2 z-20 flex w-[220px] -translate-x-1/2 flex-col overflow-hidden rounded-2xl text-[14px]"
            style={{ background: "rgba(7, 34, 25, 0.94)" }}
          >
            <a
              role="menuitem"
              href={getGoogleCalendarUrl(ev)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3.5 text-center font-semibold text-ink active:bg-white/10"
              onClick={() => setOpen(false)}
            >
              Google Calendar
            </a>
            <div className="mx-4 h-px bg-[rgba(247,220,159,0.2)]" />
            <button
              role="menuitem"
              type="button"
              className="px-4 py-3.5 text-center font-semibold text-ink active:bg-white/10"
              onClick={() => {
                downloadICS(ev);
                setOpen(false);
              }}
            >
              Apple / Other
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EventsTimeline({ events }: { events: WeddingEvent[] }) {
  return (
    <div className="flex w-full flex-col gap-5">
      {events.map((ev) => {
        const mapsUrl = getMapsUrl(ev);
        const schedule = (ev.schedule ?? []).filter((s) => s.time);
        return (
          <RevealBlock key={ev.title} className="w-full">
            <article className="glass-card px-4 pb-5 pt-5 text-center">
              <div className="glass-pill mx-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-deco">
                <span>
                  {ev.day} · {ev.date}
                </span>
              </div>

              <h3 className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2.5">
                <span className="font-display text-[25px] font-semibold leading-tight text-ink">
                  {ev.title}
                </span>
                {ev.urdu && (
                  <span
                    dir="rtl"
                    lang="ur"
                    className="urdu gold text-[21px] leading-[1.6]"
                  >
                    {ev.urdu}
                  </span>
                )}
              </h3>

              <p className="mt-1 text-[13.5px] font-semibold text-accent">
                {ev.time}
              </p>

              <div className="glass-sub mt-3 flex flex-col items-center gap-1 rounded-2xl px-3 py-2.5 text-center">
                <div className="flex items-center gap-1.5 text-deco">
                  <PinIcon />
                  <p className="text-[15px] font-semibold leading-snug text-ink">
                    {ev.place}
                  </p>
                </div>
                {ev.address && (
                  <p className="whitespace-pre-line text-[13px] leading-snug text-ink-soft">
                    {ev.address}
                  </p>
                )}
              </div>

              {schedule.length > 0 && (
                <div className="mx-auto mt-4 w-full px-1">
                  <p className="label text-[10.5px] text-deco">Programme</p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {schedule.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-baseline gap-2 text-left"
                      >
                        <span className="text-[14px] font-semibold text-ink">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex-1 translate-y-[-3px] border-b border-dotted border-[rgba(247,220,159,0.3)]"
                        />
                        <span className="text-right text-[13px] font-medium text-ink-soft">
                          {item.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 grid w-full grid-cols-2 gap-2.5">
                {mapsUrl ? (
                  <a
                    className="btn btn-caps w-full px-2"
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <PinIcon /> Maps
                  </a>
                ) : (
                  <div className="hidden" />
                )}
                <div className={mapsUrl ? "w-full" : "col-span-2 w-full"}>
                  <CalendarMenu
                    ev={ev}
                    label="Save Date"
                    className="btn btn-primary btn-caps w-full px-2"
                    icon={<CalendarIcon />}
                  />
                </div>
              </div>
            </article>
          </RevealBlock>
        );
      })}
    </div>
  );
}
