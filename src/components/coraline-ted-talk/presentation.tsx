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
  body?: (ctx: { step: number }) => ReactNode;
};

const MOOD = ["Atmosphere.", "Curiosity.", "Suspense."] as const;

const SLIDES: SlideDef[] = [
  {
    id: "why",
    eyebrow: "A completely unnecessary TED Talk",
    title: "Why Coraline Is One of the Greatest Animated Movies Ever Made.",
    subtitle: "And what it gets right about being brave.",
    support: "Presented by Geoffrey Crawford",
    notes:
      "Today, I'm going to talk about one of my absolute favorite movies, Coraline, and why I think it's one of the best introductions to spooky movies for kids who are ready for them.",
    photo: "/coraline-ted-talk/hero-atmosphere.jpg",
  },
  {
    id: "handmade",
    eyebrow: "Stop-motion",
    title: "An Entire World, Built by Hand.",
    support: "Physical puppets. Miniature sets. Frame-by-frame animation.",
    notes:
      "First of all, the animation is incredible. It's stop-motion, meaning artists physically move puppets and photograph them frame by frame. The amount of detail that goes into creating these miniature worlds is absolutely ridiculous.",
    photo: "/coraline-ted-talk/laika-faces-paranorman.jpg",
    body: () => (
      <div className="co-fact">
        <strong>6,333 printed faces. ~207,000 expressions.</strong>
        <span>
          Coraline pioneered 3D-printed replacement faces in stop-motion
          (LAIKA · Hollywood Reporter). Exhibit photo of LAIKA face plates.
        </span>
      </div>
    ),
  },
  {
    id: "spooky",
    eyebrow: "Story craft",
    title: "Spooky Doesn't Have to Mean Graphic.",
    support: "Atmosphere. Curiosity. Suspense.",
    notes:
      "What I love about this style of movie is that it creates suspense through atmosphere, music, and curiosity. It doesn't need graphic violence to make you feel like something isn't quite right.",
    photo: "/coraline-ted-talk/atmosphere-split.jpg",
    steps: 3,
    body: ({ step }) => (
      <div className="co-mood">
        {MOOD.map((word, i) => (
          <span
            key={word}
            className={step > i ? "is-shown" : undefined}
            style={step > i ? { animationDelay: `${i * 50}ms` } : undefined}
          >
            {word}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: "brave",
    eyebrow: "The hero",
    title: "My Favorite Kind of Hero.",
    notes:
      "But the biggest reason I love this movie is Coraline herself. She's not a superhero. She's genuinely scared, and she has to go through some really difficult things. But she chooses to face her fears anyway, and ultimately defeats the villain. That's my favorite kind of character.",
    photo: "/coraline-ted-talk/brave-coraline-cosplay.jpg",
    photoClassName: "is-portrait",
    steps: 2,
    contentClassName: "is-hero-points",
    body: ({ step }) => (
      <div className="co-brave">
        <p className={`co-brave-line${step > 0 ? " is-shown" : ""}`}>
          She&apos;s Scared.
        </p>
        <p
          className={`co-brave-line${step > 1 ? " is-shown" : ""}`}
          style={step > 1 ? { animationDelay: "40ms" } : undefined}
        >
          She&apos;s Still Brave.
        </p>
      </div>
    ),
  },
  {
    id: "lesson",
    eyebrow: "The takeaway",
    title: "Being Brave Doesn't Mean You're Not Scared.",
    support: "It means choosing to move forward despite your fear.",
    notes:
      "And I think that's such a great lesson to show kids. You don't have to be fearless to be brave. You can be scared and still overcome something difficult. And if you're wondering how much I love this movie, I actually have a tattoo dedicated to it. So clearly, I'm a completely unbiased source.",
    photo: "/coraline-ted-talk/closing-stars.jpg",
    photoClassName: "is-center-dark",
    contentClassName: "is-center",
    body: () => <p className="co-thanks">Thank you for coming to my TED Talk.</p>,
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
                  {active && isLast ? (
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
