"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { AirtimeDiagram } from "@/components/ghostrider-ted-talk/airtime-diagram";

type SlideDef = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  support?: string;
  institute?: string;
  notes: string;
  steps?: number;
  contentClassName?: string;
  photo?: string;
  photoClassName?: string;
  visual?: (ctx: { step: number }) => ReactNode;
  body?: (ctx: { step: number }) => ReactNode;
};

const WOOD_WORDS = ["The Sound.", "The Rattle.", "The Character."] as const;

const STATS = [
  { value: "4,533 ft", label: "of track" },
  { value: "118 ft", label: "tall" },
  { value: "56 mph", label: "top speed" },
  { value: "14", label: "airtime points" },
] as const;

const SLIDES: SlideDef[] = [
  {
    id: "opening",
    eyebrow: "A completely unnecessary TED Talk",
    title: "Why GhostRider Is the Greatest Wooden Roller Coaster of All Time",
    subtitle: "A Completely Unbiased Scientific Analysis",
    institute: "The Crawford Institute of Unnecessary Research",
    support: "Presented by Geoffrey Crawford",
    notes:
      "Today, my TED Talk is about why I believe GhostRider at Knott's Berry Farm is the greatest wooden roller coaster of all time.",
    photo: "/ghostrider-ted-talk/ghostrider-structure.jpg",
  },
  {
    id: "buffalo",
    eyebrow: "Origin story",
    title: "It Started in Buffalo.",
    subtitle: "Silver Comet — Grand Island, New York",
    notes:
      "Growing up in Buffalo, my first wooden roller coaster was the Silver Comet on Grand Island. And ever since then, I've absolutely loved wooden roller coasters.",
    photo: "/ghostrider-ted-talk/silver-comet.jpg",
  },
  {
    id: "wood",
    eyebrow: "Materials science",
    title: "You Don't Just Ride a Wooden Roller Coaster.",
    subtitle: "You Experience It.",
    notes:
      "There's something undeniable about the way a wooden roller coaster sounds and feels. It's loud, it rattles, and it feels completely different from a modern steel roller coaster. And that's exactly what makes it so much fun.",
    photo: "/ghostrider-ted-talk/ghostrider-track.jpg",
    steps: 3,
    body: ({ step }) => (
      <>
        <div className="gr-words">
          {WOOD_WORDS.map((word, i) => (
            <span
              key={word}
              className={`gr-word${step > i ? " is-shown" : ""}`}
            >
              {word}
            </span>
          ))}
        </div>
        {step >= 3 ? (
          <p className="gr-caption">Smoothness is overrated.</p>
        ) : null}
      </>
    ),
  },
  {
    id: "monster",
    eyebrow: "Enter GhostRider",
    title: "An Absolute Monster.",
    support: "One of the most impressive wooden roller coasters on the West Coast.",
    notes:
      "GhostRider takes that experience to another level. It's over 4,500 feet long, 118 feet tall, reaches 56 miles per hour, and packs an incredible amount of airtime into a single ride.",
    photo: "/ghostrider-ted-talk/ghostrider-wide.jpg",
    steps: 4,
    contentClassName: "is-wide",
    body: ({ step }) => (
      <>
        <div className="gr-stats">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`gr-stat${step > i ? " is-shown" : ""}`}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="gr-sources">
          Specs:{" "}
          <a
            href="https://rcdb.com/526.htm"
            target="_blank"
            rel="noreferrer"
          >
            RCDB
          </a>
          {" · "}
          <a
            href="https://www.sixflags.com/knotts/attractions/ghostrider"
            target="_blank"
            rel="noreferrer"
          >
            Knott&apos;s / Six Flags
          </a>
          {" · "}
          14 airtime points (RCDB)
        </p>
      </>
    ),
  },
  {
    id: "airtime",
    eyebrow: "Applied physics",
    title: "The Best Part? Airtime.",
    support: "That feeling when your body lifts out of your seat.",
    notes:
      "One of the best parts of any roller coaster is something called airtime. That's the feeling of lifting out of your seat as you go over a hill. GhostRider has a ton of it, which is one of the reasons the ride is so much fun.",
    photo: "/ghostrider-ted-talk/ghostrider-detail.jpg",
    visual: ({ step }) => (
      <div className="gr-diagram">
        <AirtimeDiagram animate={step >= 1} />
      </div>
    ),
    steps: 1,
  },
  {
    id: "wait",
    eyebrow: "Operations research",
    title: "Two Hours in Line.",
    subtitle: "Less Than Three Minutes on the Ride.",
    support: "Worth It? Absolutely.",
    notes:
      "On a busy day, you might wait two hours for a ride that lasts less than three minutes. Is that a reasonable use of your time? Probably not. Would I do it again? Absolutely. My recommendation is to go on a weekday if you can.",
    photo: "/ghostrider-ted-talk/ghostrider-night.jpg",
    photoClassName: "is-center-dark",
    contentClassName: "is-wide",
    body: () => (
      <>
        <div className="gr-wait">
          <div className="gr-wait-block big">
            <strong>~2 hrs</strong>
            <span>Busy-day wait*</span>
          </div>
          <div className="gr-wait-vs">vs</div>
          <div className="gr-wait-block small">
            <strong>2:40</strong>
            <span>Ride duration</span>
          </div>
        </div>
        <p className="gr-disclaimer">
          *Illustrative busy-day wait — not a guaranteed or average queue time.
          Official duration ~2 minutes 40 seconds (RCDB).
        </p>
      </>
    ),
  },
  {
    id: "verdict",
    eyebrow: "Final verdict",
    title: "Wood. Gravity. Perfection.",
    subtitle: "GhostRider: The Greatest Wooden Roller Coaster of All Time.*",
    support: "Thank you for coming to my TED Talk.",
    notes:
      "And that is why I believe GhostRider is the greatest wooden roller coaster of all time. Thank you for coming to my TED Talk.",
    photo: "/ghostrider-ted-talk/ghostrider-structure.jpg",
    photoClassName: "is-center-dark",
    contentClassName: "is-center",
    body: () => (
      <p className="gr-disclaimer">
        *According to Geoffrey Crawford, the world&apos;s leading expert on
        Geoffrey Crawford&apos;s opinions.
      </p>
    ),
  },
];

export function GhostRiderTedTalkPresentation() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const slide = SLIDES[index]!;
  const maxStep = slide.steps ?? 0;
  const isLast = index === SLIDES.length - 1;

  const goNext = useCallback(() => {
    if (step < maxStep) {
      setStep((s) => s + 1);
      return;
    }
    if (index < SLIDES.length - 1) {
      setIndex((i) => i + 1);
      setStep(0);
    }
  }, [index, maxStep, step]);

  const goPrev = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
      return;
    }
    if (index > 0) {
      const prev = SLIDES[index - 1]!;
      setIndex(index - 1);
      setStep(prev.steps ?? 0);
    }
  }, [index, step]);

  const goTo = useCallback((i: number) => {
    setIndex(i);
    setStep(0);
  }, []);

  const restart = useCallback(() => {
    setIndex(0);
    setStep(0);
    setNotesOpen(false);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = rootRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) await el.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      /* blocked */
    }
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setNotesOpen((v) => !v);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === "Home") {
        e.preventDefault();
        restart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, restart, toggleFullscreen]);

  useEffect(() => {
    for (const s of SLIDES) {
      if (!s.photo) continue;
      const img = new Image();
      img.src = s.photo;
    }
  }, []);

  const progressLabel = useMemo(
    () =>
      `${String(index + 1).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`,
    [index]
  );

  return (
    <div
      ref={rootRef}
      className="gr-root"
      role="application"
      aria-label="GhostRider TED Talk presentation"
    >
      <div className="gr-stage">
        <div className="gr-frame">
          {SLIDES.map((s, i) => {
            const active = i === index;
            const photoStyle: CSSProperties | undefined = s.photo
              ? { backgroundImage: `url(${s.photo})` }
              : undefined;
            return (
              <section
                key={s.id}
                className={`gr-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
              >
                {s.photo ? (
                  <div
                    className={`gr-photo${s.photoClassName ? ` ${s.photoClassName}` : ""}`}
                    style={photoStyle}
                    role="img"
                    aria-label=""
                  />
                ) : null}
                {active && s.visual ? s.visual({ step }) : null}
                <div
                  className={`gr-content${
                    s.contentClassName ? ` ${s.contentClassName}` : ""
                  }`}
                >
                  {s.eyebrow ? <p className="gr-eyebrow">{s.eyebrow}</p> : null}
                  <h1 className="gr-title">{s.title}</h1>
                  {s.subtitle ? <p className="gr-subtitle">{s.subtitle}</p> : null}
                  {s.support ? <p className="gr-support">{s.support}</p> : null}
                  {s.institute ? (
                    <p className="gr-institute">{s.institute}</p>
                  ) : null}
                  {active && s.body ? s.body({ step }) : null}
                  {active && isLast ? (
                    <div style={{ marginTop: "1.25rem" }}>
                      <button type="button" className="gr-btn" onClick={restart}>
                        Restart
                      </button>
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}

          {notesOpen ? (
            <aside className="gr-notes" aria-live="polite">
              <strong>Speaker notes</strong>
              {slide.notes}
            </aside>
          ) : null}

          <div className="gr-controls">
            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="gr-btn"
                onClick={goPrev}
                disabled={index === 0 && step === 0}
              >
                Prev
              </button>
              <button
                type="button"
                className="gr-btn"
                onClick={goNext}
                disabled={isLast && step >= maxStep}
              >
                Next
              </button>
            </div>

            <div className="gr-progress" aria-label="Slide progress">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`gr-dot${i === index ? " is-active" : ""}`}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
              <span className="gr-counter">{progressLabel}</span>
            </div>

            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="gr-btn"
                onClick={() => setNotesOpen((v) => !v)}
                aria-pressed={notesOpen}
              >
                {notesOpen ? "Hide notes" : "Notes"}
              </button>
              <button
                type="button"
                className="gr-btn"
                onClick={() => void toggleFullscreen()}
              >
                {isFullscreen ? "Exit full" : "Full screen"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
