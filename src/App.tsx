import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { weddingConfig } from "./data/weddingConfig";
import { weddingAudio } from "./utils/audio";
import { sanitizeGuestName } from "./utils/calendar";
import {
  CalendarIcon,
  Flourish,
  GoldDustCanvas,
  Monogram,
  PetalOverlay,
  RevealBlock,
  RingsIcon,
  SacredText,
} from "./components/Decorations";
import { EnvelopeOverlay } from "./components/EnvelopeOverlay";
import { FrameSection, OpenedContext, PaperSection } from "./components/SectionWrappers";
import { ScratchCard } from "./components/ScratchCard";
import { Countdown } from "./components/Countdown";
import { CalendarMenu, EventsTimeline } from "./components/EventsSection";
import { MobileGlassDock } from "./components/FloatingUI";

const enabledEvents = weddingConfig.events.filter((e) => e.enabled);
const scratchEvent = weddingConfig.events.find(
  (e) => e.title === weddingConfig.scratchRevealEvent
);

const sectionIds = [
  "verse",
  "qubool",
  "invitation",
  ...(scratchEvent ? ["scratch"] : []),
  "countdown",
  "dear",
  "events",
  "footer",
];

const noopSub = () => () => {};
const getSearch = () => window.location.search;

function SectionHeader({
  label,
  title,
}: {
  label?: string;
  title: string;
}) {
  return (
    <RevealBlock className="mb-5 flex flex-col items-center">
      {label && (
        <span className="glass-pill mb-2 inline-block rounded-full px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.2em] text-deco">
          {label}
        </span>
      )}
      <h2 className="font-script gold shimmer text-[46px] leading-[1.15]">
        {title}
      </h2>
      <Flourish width={140} className="mt-1.5" />
    </RevealBlock>
  );
}

export default function App() {
  const searchStr = useSyncExternalStore(noopSub, getSearch, () => "");
  const params = new URLSearchParams(searchStr);
  const guest = sanitizeGuestName(params.get("to"));
  const family =
    Boolean(guest) &&
    ["1", "yes", "true"].includes((params.get("family") ?? "").toLowerCase());

  const [doorState, setDoorState] = useState<"closed" | "opening" | "open">(
    "closed"
  );
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", doorState !== "open");
  }, [doorState]);

  const handleOpenEnvelope = useCallback(() => {
    setDoorState("opening");
    navigator.vibrate?.(30);
    if (!weddingConfig.hasMusic) return;
    weddingAudio.play().then((ok) => setPlaying(ok));
  }, []);

  const handleToggleMusic = () => {
    if (playing) {
      weddingAudio.pause();
      setPlaying(false);
    } else {
      weddingAudio.play().then((ok) => setPlaying(ok));
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop" aria-hidden="true" />

      <OpenedContext.Provider value={doorState !== "closed"}>
        <main className="card pb-24">
          <div className="ambient-orb-1" aria-hidden="true" />
          <div className="ambient-orb-2" aria-hidden="true" />
          <div className="ambient-orb-3" aria-hidden="true" />

          {/* 1. Opening Qur'an Verse */}
          <FrameSection id="verse" frame="couple" label="The verse">
            <RevealBlock className="w-full">
              <div className="glass-card px-5 py-6">
                <SacredText
                  text={weddingConfig.openingVerse.arabic}
                  lang="ar"
                  className="arabic text-[32px]"
                />
                <Flourish width={130} className="mx-auto my-2.5" />
                <p className="font-display text-[18px] italic leading-snug text-ink">
                  {weddingConfig.openingVerse.translation}
                </p>
                <p className="label mt-3 text-[10.5px] text-deco">
                  {weddingConfig.openingVerse.reference}
                </p>
              </div>
            </RevealBlock>
          </FrameSection>

          {/* 2. S & A Monogram & Qubool Hai */}
          <FrameSection
            id="qubool"
            frame="couple"
            label="Qubool Hai"
            overlay={<PetalOverlay />}
          >
            <RevealBlock className="w-full">
              <div className="glass-card px-4 py-5">
                <Monogram />
                <p className="font-display mt-1 text-[17px] italic text-ink-soft">
                  {weddingConfig.vowSection.leadIn}
                </p>
                <SacredText
                  text={weddingConfig.vowSection.urdu}
                  lang="ur"
                  className="urdu -mt-1 text-[38px]"
                />
                <p className="label -mt-1 text-[11px] text-deco">
                  {weddingConfig.vowSection.label}
                </p>
              </div>
            </RevealBlock>
          </FrameSection>

          {/* 3. Formal Bismillah Invitation */}
          <FrameSection
            id="invitation"
            frame="plain"
            label="The invitation"
            overlay={<PetalOverlay />}
          >
            <RevealBlock className="w-full">
              <div className="glass-card px-4 py-5">
                <SacredText
                  text={weddingConfig.bismillah.arabic}
                  lang="ar"
                  className="arabic text-[22px] leading-[1.55]"
                />
                <p className="font-display text-[13px] italic text-ink-soft">
                  {weddingConfig.bismillah.translation}
                </p>
                <p className="mt-2.5 whitespace-pre-line text-[15px] font-bold leading-snug text-deco">
                  {weddingConfig.inviters}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">
                  Request the pleasure of your gracious presence on the
                  auspicious occasion of the{" "}
                  <span className="font-semibold text-deco">
                    {weddingConfig.occasionLong}
                  </span>{" "}
                  {weddingConfig.relationText}
                </p>

                <div className="mt-2.5">
                  <p className="font-script gold shimmer text-[35px] leading-[1.12]">
                    {weddingConfig.groomName}
                  </p>
                  <p className="whitespace-pre-line text-[12px] font-medium leading-snug text-ink-soft">
                    {weddingConfig.groomParents}
                  </p>
                </div>

                <div className="my-1 flex justify-center">
                  <RingsIcon size={44} />
                </div>

                <div>
                  <p className="font-script gold shimmer text-[35px] leading-[1.12]">
                    {weddingConfig.brideName}
                  </p>
                  <p className="whitespace-pre-line text-[12px] font-medium leading-snug text-ink-soft">
                    {weddingConfig.brideParents}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </FrameSection>

          {/* 4. Scratch to Reveal */}
          {scratchEvent && (
            <FrameSection id="scratch" frame="plain" label="Scratch to reveal">
              <RevealBlock className="w-full">
                <div className="glass-card flex flex-col items-center px-5 py-6">
                  <h2 className="font-script gold shimmer text-[42px] leading-[1.15]">
                    Scratch to Reveal
                  </h2>
                  <Flourish width={125} className="mx-auto mb-4 mt-1" />
                  <ScratchCard
                    ev={scratchEvent}
                    title={weddingConfig.scratchRevealTitle}
                  />
                  <div className="mt-5 w-full max-w-[240px]">
                    <CalendarMenu
                      ev={scratchEvent}
                      label="Save the Date"
                      className="btn btn-primary btn-caps w-full"
                      icon={<CalendarIcon />}
                    />
                  </div>
                </div>
              </RevealBlock>
            </FrameSection>
          )}

          {/* 5. Countdown */}
          <FrameSection
            id="countdown"
            frame="plain"
            label={`Countdown to the ${weddingConfig.occasion}`}
          >
            <RevealBlock className="w-full">
              <div className="glass-card px-4 py-6">
                <SacredText
                  text={weddingConfig.countdownBlessing}
                  lang="ar"
                  className="arabic text-[30px]"
                />
                <p className="font-script gold shimmer mt-0.5 text-[36px] leading-[1.2]">
                  Counting the days
                </p>
                <Flourish width={130} className="mx-auto my-3" />
                <Countdown />
                <div className="glass-pill mx-auto mt-5 inline-flex flex-col rounded-2xl px-5 py-2.5">
                  <p className="text-[13.5px] font-bold text-ink">
                    {weddingConfig.countdownDateLabel}
                  </p>
                  <p className="text-[12.5px] font-semibold text-deco">
                    {weddingConfig.countdownTimeLabel}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </FrameSection>

          {/* 6. Dear Family & Friends Letter */}
          <FrameSection id="dear" frame="plain" label="Our invitation">
            <RevealBlock>
              <span className="glass-pill inline-block rounded-full px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.2em] text-deco">
                Our Invitation
              </span>
              <h2 className="font-script gold shimmer mt-2 text-[42px] leading-[1.12]">
                Dear Family &amp; Friends
              </h2>
            </RevealBlock>
            <RevealBlock className="relative mt-6 w-full">
              <div id="letter" className="glass-card px-5 pb-6 pt-9">
                <p className="text-[14.5px] leading-[1.7] text-ink">
                  {weddingConfig.letter}
                </p>
                <p className="font-display mt-4 text-[15px] italic text-ink-soft">
                  With love,
                </p>
                <p className="font-script gold shimmer mt-1 text-[34px] leading-[1.15]">
                  {weddingConfig.groomShortName} &amp; {weddingConfig.brideShortName}
                </p>
              </div>
              <span
                className="absolute left-1/2 top-0 z-10 flex h-[48px] w-[48px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/90"
                style={{
                  background:
                    "linear-gradient(135deg, #d7b26d 0%, #edd399 48%, #b88b4a 100%)",
                  boxShadow: "0 8px 20px -6px rgba(184, 139, 74, 0.45)",
                }}
                aria-hidden="true"
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3A2614"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="5.5" width="18" height="13" rx="2" />
                  <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
                </svg>
              </span>
            </RevealBlock>
          </FrameSection>

          {/* 7. Wedding Events Timeline */}
          <PaperSection id="events" label="Wedding events">
            <SectionHeader label="Celebrating Together" title="Wedding Events" />
            <EventsTimeline events={enabledEvents} />
          </PaperSection>

          {/* 8. Footer */}
          <PaperSection id="footer" label="Thank you">
            <div className="glass-card flex w-full flex-col items-center px-5 py-8">
              <Monogram />
              <RevealBlock>
                <p className="font-script gold shimmer mt-1 text-[40px] leading-[1.15]">
                  {weddingConfig.groomShortName} &amp;{" "}
                  {weddingConfig.brideShortName}
                </p>
              </RevealBlock>
              <RevealBlock>
                <p className="font-display text-[15px] italic text-ink-soft">
                  Thank you for being a part of our story.
                </p>
              </RevealBlock>
              <RevealBlock>
                <Flourish width={150} className="mx-auto my-3.5" />
              </RevealBlock>
              <SacredText
                text={weddingConfig.footerBlessing.arabic}
                lang="ar"
                className="arabic text-[23px] leading-[1.8]"
              />
              <RevealBlock>
                <p className="font-display mt-1 text-[14.5px] italic leading-snug text-ink-soft">
                  {weddingConfig.footerBlessing.translation}
                </p>
              </RevealBlock>
              <RevealBlock>
                <p className="font-script gold shimmer mt-3 text-[44px] leading-[1.15]">
                  {weddingConfig.footerBlessing.closingWord}
                </p>
              </RevealBlock>
              <RevealBlock>
                <span className="glass-pill mt-3 inline-block rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-deco">
                  {weddingConfig.hashtag}
                </span>
              </RevealBlock>
              <RevealBlock className="mt-5">
                <p className="label text-[10px] text-ink-soft">
                  With warm regards
                </p>
                <p className="font-display mt-1 text-[18px] font-semibold text-ink">
                  {weddingConfig.regardsLine1}
                </p>
                <p className="text-[13.5px] text-ink-soft">
                  {weddingConfig.regardsLine2}
                </p>
              </RevealBlock>
            </div>
          </PaperSection>
        </main>
      </OpenedContext.Provider>

      {doorState !== "closed" && <GoldDustCanvas />}
      {doorState === "open" && (
        <MobileGlassDock
          sectionIds={sectionIds}
          hasMusic={weddingConfig.hasMusic}
          playing={playing}
          onToggleMusic={handleToggleMusic}
        />
      )}

      <AnimatePresence>
        {doorState !== "open" && (
          <motion.div
            key="env"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <EnvelopeOverlay
              guest={guest}
              family={family}
              onOpen={handleOpenEnvelope}
              onDone={() => setDoorState("open")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
