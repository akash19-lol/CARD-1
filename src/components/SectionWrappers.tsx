import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IslamicStarWatermark } from "./Decorations";

export const OpenedContext = createContext(false);

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

function useInViewOnce(
  ref: React.RefObject<HTMLElement | null>,
  amount: number
) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: amount }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, amount, visible]);

  return visible;
}

const PLAIN_FRAME_BG: React.CSSProperties = {
  background:
    'url("/images/frame-top.webp") center top / 100% auto no-repeat, url("/images/frame-bottom.webp") center bottom / 100% auto no-repeat, url("/images/frame-band.webp") center calc(100cqw * 380 / 941) / 100% auto repeat-y',
};

export function FrameSection({
  id,
  frame,
  label,
  overlay,
  children,
}: {
  id: string;
  frame: "couple" | "plain";
  label: string;
  overlay?: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const opened = useContext(OpenedContext);
  const inView = useInViewOnce(ref, 0.2);

  return (
    <section
      ref={ref}
      id={id}
      data-section="true"
      aria-label={label}
      className={`frame-section ${
        frame === "couple"
          ? "frame-section-couple"
          : "pt-[22cqw] pb-[max(26cqw,88px)] px-[11.5cqw]"
      }`}
    >
      {frame === "couple" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'url("/images/couple-muslim-white.webp") center bottom / cover no-repeat',
          }}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={PLAIN_FRAME_BG}
          />
          <IslamicStarWatermark />
        </>
      )}
      {overlay}
      <motion.div
        className="safe-zone"
        variants={staggerContainer}
        initial="hidden"
        animate={opened && inView ? "show" : "hidden"}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function PaperSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const opened = useContext(OpenedContext);
  const inView = useInViewOnce(ref, 0.08);

  return (
    <section
      ref={ref}
      id={id}
      data-section="true"
      aria-label={label}
      className="paper-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={PLAIN_FRAME_BG}
      />
      <IslamicStarWatermark />
      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        animate={opened && inView ? "show" : "hidden"}
      >
        {children}
      </motion.div>
    </section>
  );
}
