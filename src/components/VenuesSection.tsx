import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import type { WeddingEvent } from "../data/weddingConfig";
import { getMapsUrl } from "../utils/calendar";
import { PinIcon, RevealBlock } from "./Decorations";

export function VenuesSection({ venues }: { venues: WeddingEvent[] }) {
  const [active, setActive] = useState(0);
  const [qrMap, setQrMap] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      venues.map(async (v) => {
        const url =
          getMapsUrl(v) ??
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            v.mapEmbed || v.place
          )}`;
        const svg = await QRCode.toString(url, {
          type: "svg",
          margin: 0,
          width: 124,
          color: { dark: "#290912", light: "#FFF8F0" },
        });
        return [v.title, svg] as const;
      })
    ).then((entries) => {
      if (!cancelled) {
        setQrMap(Object.fromEntries(entries));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [venues]);

  const current = venues[active] ?? venues[0];
  if (!current) return null;
  const mapsUrl = getMapsUrl(current);

  const shortTabLabel = (title: string) =>
    title
      .replace(/ Ceremony$/i, "")
      .replace(/^Shubh /i, "")
      .replace(/ & /g, " · ");

  return (
    <>
      {venues.length > 1 && (
        <RevealBlock className="w-full">
          <div
            role="tablist"
            className="glass-pill mx-auto flex w-full flex-wrap rounded-2xl p-1.5"
          >
            {venues.map((v, idx) => (
              <button
                key={v.title}
                role="tab"
                type="button"
                aria-selected={idx === active}
                onClick={() => setActive(idx)}
                className="relative min-h-[44px] flex-1 cursor-pointer rounded-xl px-2 text-[11.5px] font-bold uppercase tracking-[0.06em] transition-colors"
                style={{ color: idx === active ? "#290912" : "#DFC3B8" }}
              >
                {idx === active && (
                  <motion.span
                    layoutId="venue-tab"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8dea3 0%, #d8a45c 52%, #f1cb82 100%)",
                      boxShadow: "0 6px 16px -6px rgba(216, 164, 92, 0.55)",
                    }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  />
                )}
                <span className="relative">{shortTabLabel(v.title)}</span>
              </button>
            ))}
          </div>
        </RevealBlock>
      )}

      <RevealBlock className="mt-4 w-full">
        <AnimatePresence mode="wait">
          <motion.article
            key={current.title}
            role="tabpanel"
            className="glass-card px-4 pb-5 pt-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-display text-[25px] font-semibold leading-tight text-ink">
              {current.title}
            </h3>
            <p className="mt-1 text-[16px] font-semibold text-deco">
              {current.place}
            </p>
            {current.address && (
              <p className="whitespace-pre-line text-[13.5px] text-ink-soft">
                {current.address}
              </p>
            )}

            {/* Public no-API-key Google Maps embed */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-[rgba(247,220,159,0.3)] bg-black/25 p-1">
              <iframe
                title={`Map to ${current.place}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  current.mapEmbed || current.address || current.place
                )}&z=15&output=embed`}
                className="block h-[190px] w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {qrMap[current.title] && (
              <div className="mt-4 flex flex-col items-center">
                <div
                  className="rounded-2xl border border-[rgba(247,220,159,0.5)] bg-[#FFF8F0] p-2.5 shadow-lg"
                  dangerouslySetInnerHTML={{ __html: qrMap[current.title] }}
                />
                <p className="label mt-2 text-[10.5px] text-deco">
                  Scan to locate
                </p>
              </div>
            )}

            {mapsUrl && (
              <a
                className="btn btn-primary btn-caps mt-4 w-full"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon /> Open in Google Maps
              </a>
            )}
          </motion.article>
        </AnimatePresence>
      </RevealBlock>
    </>
  );
}
