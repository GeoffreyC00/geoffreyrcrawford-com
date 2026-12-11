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

type SlideDef = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  support?: string;
  notes: string;
  steps?: number;
  contentClassName?: string;
  photo?: string;
  photoClassName?: string;
  visual?: (ctx: { step: number }) => ReactNode;
  body?: (ctx: { step: number }) => ReactNode;
};

const SPOOKY = ["Lighting.", "Atmosphere.", "Suspense."] as const;
const HERO = ["Ordinary.", "Vulnerable.", "Determined."] as const;
const BIAS = ["Extensive research.", "Collectibles.", "Permanent commitment."] as const;

const SLIDES: SlideDef[] = [
  {
    id: "why",
    eyebrow: "A completely unnecessary TED Talk",
    title: "Why Coraline Is One of the Greatest Animated Movies Ever Made.",
    subtitle: "2009 · PG · Stop-Motion Animation · LAIKA",
    support: "Presented by Geoffrey Crawford",
    notes:
      "Today, I'm going to talk about one of my absolute favorite movies, Coraline, and why I think it's such a great introduction to spooky storytelling.",
    photo: "/coraline-ted-talk/01-coraline-raincoat.jpg",
  },
  {
    id: "detail",
    eyebrow: "Stop-motion craft",
    title: "An Entire World, Built by Hand.",
    notes:
      "First, the animation is incredible. It's stop-motion, meaning artists physically move puppets and photograph them frame by frame. They created over 6,000 faces, allowing for approximately 207,000 expression combinations.",
    photo: "/coraline-ted-talk/02-garden-bts.jpg",
    contentClassName: "is-wide",
    visual: () => (
      <div
        className="co-inset"
        style={{
          backgroundImage: "url(/coraline-ted-talk/02-replacement-faces.jpg)",
        }}
        role="img"
        aria-label="LAIKA replacement face plates from Coraline"
      />
    ),
    body: () => (
      <div className="co-stats">
        <div className="co-stat">
          <strong>6,333</strong>
          <span>3D-printed faces</span>
        </div>
        <div className="co-stat">
          <strong>~207,000</strong>
          <span>expression combinations</span>
        </div>
        <div className="co-stat">
          <strong>90–100 sec</strong>
          <span>finished film per week</span>
        </div>
      </div>
    ),
  },
  {
    id: "spooky",
    eyebrow: "Story craft",
    title: "You Don't Need Graphic Violence to Create Fear.",
    notes:
      "What I love about spooky movies like this is that they create fear through atmosphere, curiosity, and suspense. Even something familiar can become unsettling when you change the way it's presented.",
    photo: "/coraline-ted-talk/03-dual-worlds.jpg",
    steps: 3,
    contentClassName: "is-hero-points",
    body: ({ step }) => (
      <div className="co-mood">
        {SPOOKY.map((word, i) => (
          <span
            key={word}
            className={step > i ? "is-shown" : undefined}
            style={step > i ? { animationDelay: `${i * 45}ms` } : undefined}
          >
            {word}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "perfection",
    eyebrow: "The other world",
    title: "Not Everything That Looks Perfect Is Good.",
    support: "What we want isn't always what we need.",
    notes:
      "The movie also teaches an interesting lesson about gratitude. Coraline discovers a world where everything seems better, but eventually realizes that her imperfect real life is worth protecting.",
    contentClassName: "is-wide is-split-copy",
    visual: () => (
      <div className="co-split" aria-hidden="true">
        <div
          className="co-split-pane"
          style={{
            backgroundImage: "url(/coraline-ted-talk/04-pink-palace-concept.jpg)",
          }}
        >
          <span>Real world</span>
        </div>
        <div
          className="co-split-pane is-other"
          style={{
            backgroundImage: "url(/coraline-ted-talk/04-other-garden.jpg)",
          }}
        >
          <span>Other World</span>
        </div>
      </div>
    ),
  },
  {
    id: "hero",
    eyebrow: "The hero",
    title: "No Superpowers. Just Courage.",
    notes:
      "But my absolute favorite aspect of this movie is the main character. She's not a superhero. She's an ordinary kid who finds herself in an extraordinary situation. She's genuinely scared, but she chooses to face her fears anyway.",
    photo: "/coraline-ted-talk/05-coraline-determined.jpg",
    steps: 3,
    contentClassName: "is-hero-points",
    body: ({ step }) => (
      <div className="co-mood">
        {HERO.map((word, i) => (
          <span
            key={word}
            className={step > i ? "is-shown" : undefined}
            style={step > i ? { animationDelay: `${i * 45}ms` } : undefined}
          >
            {word}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "lesson",
    eyebrow: "The takeaway",
    title: "Being Brave Doesn't Mean You're Not Scared.",
    support: "Fear and courage can coexist.",
    notes:
      "And that's what I think makes this such a great story for younger audiences who are ready for spooky movies. She doesn't have to become fearless to defeat the villain. She can be scared and still be brave.",
    photo: "/coraline-ted-talk/06-cherry-blossoms-bts.jpg",
    photoClassName: "is-center-dark is-portrait",
    contentClassName: "is-center",
  },
  {
    id: "bias",
    eyebrow: "Full disclosure",
    title: "Am I Slightly Biased?",
    notes:
      "And if you're wondering how much I love this movie, I actually own collectibles and have a tattoo dedicated to it. So clearly, I'm a completely unbiased source. Thank you for coming to my TED Talk.",
    photo: "/coraline-ted-talk/07-laika-figurine.jpg",
    photoClassName: "is-center-dark",
    contentClassName: "is-center",
    steps: 1,
    body: ({ step }) => (
      <>
        <p className={`co-reveal${step > 0 ? " is-shown" : ""}`}>Absolutely.</p>
        {step > 0 ? (
          <div className="co-bias-list">
            {BIAS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ) : null}
        {step > 0 ? (
          <p className="co-thanks">Thank you for coming to my TED Talk.</p>
        ) : null}
      </>
    ),
  },
];

export function CoralineTedTalkPresentation() {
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
      if (s.photo) {
        const img = new Image();
        img.src = s.photo;
      }
    }
    for (const src of [
      "/coraline-ted-talk/04-pink-palace-concept.jpg",
      "/coraline-ted-talk/04-other-garden.jpg",
      "/coraline-ted-talk/02-replacement-faces.jpg",
    ]) {
      const img = new Image();
      img.src = src;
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
      className="co-root"
      role="application"
      aria-label="Coraline TED Talk presentation"
    >
      <div className="co-stage">
        <div className="co-frame">
          {SLIDES.map((s, i) => {
            const active = i === index;
            const photoStyle: CSSProperties | undefined = s.photo
              ? { backgroundImage: `url(${s.photo})` }
              : undefined;
            return (
              <section
                key={s.id}
                className={`co-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
              >
                {s.photo || s.photoClassName ? (
                  <div
                    className={`co-photo${s.photo ? " is-motion" : ""}${
                      s.photoClassName ? ` ${s.photoClassName}` : ""
                    }`}
                    style={photoStyle}
                    role="img"
                    aria-label=""
                  />
                ) : null}
                {active && s.visual ? s.visual({ step }) : null}
                <div
                  className={`co-content${
                    s.contentClassName ? ` ${s.contentClassName}` : ""
                  }`}
                >
                  {s.eyebrow ? <p className="co-eyebrow">{s.eyebrow}</p> : null}
                  <h1 className="co-title">{s.title}</h1>
                  {s.subtitle ? <p className="co-subtitle">{s.subtitle}</p> : null}
                  {s.support ? <p className="co-support">{s.support}</p> : null}
                  {active && s.body ? s.body({ step }) : null}
                  {active && isLast && step >= maxStep ? (
                    <div style={{ marginTop: "1.25rem" }}>
                      <button type="button" className="co-btn" onClick={restart}>
                        Restart
                      </button>
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}

          {notesOpen ? (
            <aside className="co-notes" aria-live="polite">
              <strong>Speaker notes</strong>
              {slide.notes}
            </aside>
          ) : null}

          <div className="co-controls">
            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="co-btn"
                onClick={goPrev}
                disabled={index === 0 && step === 0}
              >
                Prev
              </button>
              <button
                type="button"
                className="co-btn"
                onClick={goNext}
                disabled={isLast && step >= maxStep}
              >
                Next
              </button>
            </div>

            <div className="co-progress" aria-label="Slide progress">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`co-dot${i === index ? " is-active" : ""}`}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
              <span className="co-counter">{progressLabel}</span>
            </div>

            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="co-btn"
                onClick={() => setNotesOpen((v) => !v)}
                aria-pressed={notesOpen}
              >
                {notesOpen ? "Hide notes" : "Notes"}
              </button>
              <button
                type="button"
                className="co-btn"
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
