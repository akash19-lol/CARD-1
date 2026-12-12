import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

const DOOR_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

const doorImageStyle = (left: string): React.CSSProperties => ({
  position: "absolute",
  top: "50%",
  left,
  width: "max(100cqw, calc(100cqh * var(--img-ratio)))",
  height: "max(100cqh, calc(100cqw / var(--img-ratio)))",
  transform: "translate(-50%, -50%)",
});

function EnvelopeArt() {
  return (
    <img
      src="/images/envelope-doors.webp"
      alt=""
      className="cover-img"
      fetchPriority="high"
      draggable={false}
    />
  );
}

export function EnvelopeOverlay({
  guest,
  family,
  onOpen,
  onDone,
}: {
  guest: string;
  family: boolean;
  onOpen: () => void;
  onDone: () => void;
}) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    window.setTimeout(onDone, 2700);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Tap to open the invitation"
      onClick={triggerOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen();
        }
      }}
      className="fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 cursor-pointer select-none overflow-hidden outline-none"
      style={{
        containerType: "size",
        background: "linear-gradient(180deg, #072219 0%, #03120d 100%)",
      }}
    >
      {/* Golden inner light bloom */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 58% at 50% 48%, rgba(255,232,185,0.92), rgba(216,164,92,0.45) 48%, rgba(216,164,92,0) 78%)",
        }}
        initial={{ opacity: 0 }}
        animate={opening ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 2.6, times: [0, 0.3, 0.6, 1], delay: 0.3 }}
      />

      {/* Left Door */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        animate={opening ? { x: "-102%" } : { x: 0 }}
        transition={{ duration: 1.6, ease: DOOR_EASE, delay: 0.7 }}
      >
        <div style={doorImageStyle("100%")}>
          <EnvelopeArt />
        </div>
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,10,7,0), rgba(2,10,7,0.45))",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        />
      </motion.div>

      {/* Right Door */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        animate={opening ? { x: "102%" } : { x: 0 }}
        transition={{ duration: 1.6, ease: DOOR_EASE, delay: 0.7 }}
      >
        <div style={doorImageStyle("0%")}>
          <EnvelopeArt />
        </div>
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-10"
          style={{
            background:
              "linear-gradient(270deg, rgba(2,10,7,0), rgba(2,10,7,0.45))",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        />
      </motion.div>

      {/* Center Wax Seal aligned to envelope bow */}
      <div style={doorImageStyle("50%")} className="pointer-events-none">
        <motion.div
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            width: "21%",
            aspectRatio: "1",
            translate: "-50% -50%",
          }}
          animate={opening ? { scale: 0.82, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: opening ? 0.45 : 0,
            ease: "easeInOut",
          }}
        >
          {!opening && <div className="seal-glow" style={{ inset: "3%" }} />}
          <img
            src="/images/seal.webp"
            alt=""
            className="absolute inset-0 h-full w-full rounded-full object-cover"
            draggable={false}
          />
          <div className="absolute overflow-hidden rounded-full" style={{ inset: "5%" }}>
            <motion.div
              className="absolute inset-y-[-20%] w-1/2"
              style={{
                background:
                  "linear-gradient(105deg, rgba(255,255,255,0), rgba(255,248,220,0.85), rgba(255,255,255,0))",
                mixBlendMode: "screen",
              }}
              initial={{ x: "-120%" }}
              animate={opening ? { x: "260%" } : { x: "-120%" }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>

      {/* Overlap-proof Flex Column Overlay for Any Phone Screen */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            key="ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-between px-5 pt-[max(18px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))]"
          >
            {/* Top Frosted Header (kept compact above the seal) */}
            <div className="flex w-full flex-col items-center gap-2">
              <div className="glass-pill flex flex-col items-center rounded-full px-5 py-1.5 text-center">
                {guest && (
                  <p className="font-script gold text-[28px] leading-tight">
                    {guest}
                  </p>
                )}
                <p className="font-display text-[13.5px] italic tracking-wide text-ink">
                  {family
                    ? "You & your family are cordially invited"
                    : "You are cordially invited"}
                </p>
              </div>

              <div className="glass-card flex w-full max-w-[340px] flex-col items-center px-5 py-3 text-center">
                <p className="label text-[10px] text-deco">
                  {weddingConfig.occasionLong}
                </p>
                <p className="font-script gold shimmer mt-0.5 whitespace-nowrap text-[38px] leading-[1.1]">
                  {weddingConfig.groomShortName}{" "}
                  <span className="font-display text-[22px] italic">&amp;</span>{" "}
                  {weddingConfig.brideShortName}
                </p>
                <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  {weddingConfig.countdownDateLabel}
                </p>
              </div>
            </div>

            {/* Bottom Tap Pill */}
            <div className="glass-pill rounded-full px-7 py-2.5">
              <p className="hint text-[11.5px] font-bold uppercase tracking-[0.26em] text-deco">
                Tap to open
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
