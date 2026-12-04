import { Fragment, useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  3 Event FAQs + Themes (cycled by swinging/clicking the pendulum)   */
/* ------------------------------------------------------------------ */

const FAQ_SLIDES = [
  {
    question: "Need full AV stage production?",
    answer:
      "We supply line-array sound, LED screens, lighting rigs, and on-site technicians across Nairobi and 6 Kenyan counties.",
    theme: "tealGold",
  },
  {
    question: "Planning an important  celebration?",
    answer:
      "From bespoke floral & balloon installations to bouncy castles and concession carts—styling and fun handled by one crew.",
    theme: "amberNight",
  },
  {
    question: "Hiring equipment & event gear?",
    answer:
      "Clear-span tents, luxury pagodas, seating, and backup generators delivered, anchored, and struck on schedule.",
    theme: "goldObsidian",
  },
];

const THEMES = {
  tealGold: {
    bg: "#0F2A2A",
    fg: "#FFFFFF",
    accent: "#D97706",
    muted: "#B5B0B8",
    tagBg: "#F5D033",
    tagInk: "#0D0A0E",
    rope: "#F5D033",
    ctaBg: "#FFFFFF",
    ctaInk: "#0D0A0E",
    wash: "#F5D033",
  },
  amberNight: {
    bg: "#141016",
    fg: "#FFFFFF",
    accent: "#F5D033",
    muted: "#C7C3C9",
    tagBg: "#D97706",
    tagInk: "#FFFFFF",
    rope: "#D97706",
    ctaBg: "#F5D033",
    ctaInk: "#0D0A0E",
    wash: "#D97706",
  },
  goldObsidian: {
    bg: "#F5D033",
    fg: "#0D0A0E",
    accent: "#0F2A2A",
    muted: "#0D0A0E",
    tagBg: "#0F2A2A",
    tagInk: "#F5D033",
    rope: "#0F2A2A",
    ctaBg: "#0F2A2A",
    ctaInk: "#FFFFFF",
    wash: "#0F2A2A",
  },
};

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+";

/* ================================================================== */
/*  SLOW TRANSITIONS: Increase numbers below to make animations slower  */
/* ================================================================== */
const EASE = "cubic-bezier(0.22,1,0.36,1)";
const BG_MS = 1400;             // <-- Section & tag dot background color fade (was 680)
const HEADLINE_MS = 1300;       // <-- Total headline scramble-settle duration (was 720)
const ACCENT_MS = 1100;         // <-- Text, border, rope, tag & button color fade (was 560)
const ANSWER_EXIT_MS = 320;     // <-- Old answer fade-out duration (was 170)
const ANSWER_ENTER_MS = 750;    // <-- New answer fade-in duration (was 440)
const ANSWER_ENTER_DELAY = 400; // <-- Delay before new answer starts fading in (was 260)

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/* ------------------------------------------------------------------ */
/*  Controlled Scramble Headline (progressive settle, minimal noise)  */
/* ------------------------------------------------------------------ */

function ScrambleText({ text, animate, sequenceKey }) {
  const target = text.toUpperCase();
  const [cells, setCells] = useState(() =>
    target.split("").map((ch) => ({ ch, live: false }))
  );
  const prevRef = useRef(target);
  const rafRef = useRef(0);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    const next = target.split("");
    const prev = prevRef.current.split("");
    prevRef.current = target;

    if (!animate) {
      setCells(next.map((ch) => ({ ch, live: false })));
      return;
    }

    const settleSpan = Math.min(420, HEADLINE_MS * 0.36);
    const waveWindow = Math.max(120, HEADLINE_MS - settleSpan);
    const stepDelay = waveWindow / Math.max(next.length, 1);
    const FRAME = 45;
    const start = performance.now();
    let lastPaint = 0;

    const tick = (now) => {
      if (now - lastPaint >= FRAME) {
        lastPaint = now;
        const elapsed = now - start;
        let allSettled = true;

        const out = next.map((ch, i) => {
          if (ch === " ") return { ch, live: false };
          const charStart = i * stepDelay;
          const charEnd = charStart + settleSpan;

          if (elapsed >= charEnd) {
            return { ch, live: false };
          }
          allSettled = false;

          if (elapsed < charStart) {
            return {
              ch: prev[i] && prev[i] !== " " ? prev[i] : ch,
              live: true,
            };
          }

          const progress = (elapsed - charStart) / settleSpan;
          const glyphIndex =
            Math.floor(progress * 6 + i * 3 + elapsed / 120) % GLYPHS.length;
          return {
            ch: progress > 0.78 ? ch : GLYPHS[glyphIndex],
            live: true,
          };
        });

        setCells(out);
        if (allSettled) return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, animate, sequenceKey]);

  const words = [];
  let current = [];
  cells.forEach((c) => {
    if (c.ch === " ") {
      words.push(current);
      current = [];
    } else {
      current.push(c);
    }
  });
  words.push(current);

  return (
    <span aria-hidden="true">
      {words.map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">
            {word.map((c, ci) => (
              <span
                key={ci}
                className="inline-block"
                style={{
                  opacity: c.live ? 0.78 : 1,
                  transition: `opacity 450ms ${EASE}`,
                }}
              >
                {c.ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Supporting Text with Exit-to-Enter Choreography                    */
/* ------------------------------------------------------------------ */

function AnswerText({ text, color, reduced, sequenceKey }) {
  const [displayedText, setDisplayedText] = useState(text);
  const [phase, setPhase] = useState("idle");
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      setDisplayedText(text);
      setPhase("idle");
      return;
    }

    if (reduced) {
      setDisplayedText(text);
      setPhase("idle");
      return;
    }

    setPhase("exiting");

    const swapTimer = window.setTimeout(() => {
      setDisplayedText(text);
      setPhase("entering");
    }, ANSWER_EXIT_MS);

    const settleTimer = window.setTimeout(() => {
      setPhase("idle");
    }, ANSWER_EXIT_MS + ANSWER_ENTER_DELAY + ANSWER_ENTER_MS);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(settleTimer);
    };
  }, [text, sequenceKey, reduced]);

  let style = {
    color,
    opacity: 1,
    transform: "translateY(0px)",
    transition: `opacity ${ANSWER_ENTER_MS}ms ${EASE}, transform ${ANSWER_ENTER_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
  };

  if (phase === "exiting") {
    style = {
      color,
      opacity: 0,
      transform: "translateY(-6px)",
      transition: `opacity ${ANSWER_EXIT_MS}ms ${EASE}, transform ${ANSWER_EXIT_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
    };
  } else if (phase === "entering") {
    style = {
      color,
      opacity: 0,
      transform: "translateY(8px)",
      transition: `color ${ACCENT_MS}ms ${EASE}`,
    };
  }

  const [entered, setEntered] = useState(true);
  useEffect(() => {
    if (phase === "entering") {
      setEntered(false);
      const t = window.setTimeout(() => {
        setEntered(true);
      }, ANSWER_ENTER_DELAY);
      return () => clearTimeout(t);
    }
    setEntered(true);
  }, [phase]);

  const finalStyle =
    phase === "entering" && entered
      ? {
          color,
          opacity: 1,
          transform: "translateY(0px)",
          transition: `opacity ${ANSWER_ENTER_MS}ms ${EASE}, transform ${ANSWER_ENTER_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
        }
      : style;

  return (
    <p className="text-xs leading-relaxed md:text-sm" style={finalStyle}>
      {displayedText}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Swinging Pendulum Tag                                              */
/* ------------------------------------------------------------------ */

function Pendulum({ mark, reduced, onSwingAdvance }) {
  const pivotRef = useRef(null);
  const ropeRef = useRef(null);
  const onAdvanceRef = useRef(onSwingAdvance);
  onAdvanceRef.current = onSwingAdvance;

  const sim = useRef({
    a: 0.55,
    w: 0,
    prevW: 0,
    drag: false,
    lastA: 0,
    lastT: 0,
    moved: 0,
    lastSwitchAt: 0,
    armedLeftTurn: false,
  });

  useEffect(() => {
    const s = sim.current;
    if (reduced) {
      s.a = 0;
      s.w = 0;
    }
    let raf;
    let last = performance.now();
    s.lastSwitchAt = last + 1200;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const rope = ropeRef.current;

      if (rope) {
        const L = rope.offsetHeight + 18;
        const g = 750; // <-- Pendulum swing speed (lower = slower swing)
        const w0sq = g / L;
        const isNarrow = window.innerWidth < 768;
        const TARGET_AMP = isNarrow ? 0.5 : 0.62;

        if (!s.drag) {
          const damping = reduced ? 3.5 : 0.38;
          const steps = 2;
          const h = dt / steps;
          for (let i = 0; i < steps; i++) {
            const energy = s.a * s.a + (s.w * s.w) / w0sq;
            const pump = !reduced && energy < TARGET_AMP * TARGET_AMP ? 0.9 : 0;
            const acc =
              -w0sq * Math.sin(s.a) - damping * s.w + pump * s.w;
            s.w += acc * h;
            s.a += s.w * h;
          }

          if (
            !reduced &&
            Math.abs(s.a) < 0.05 &&
            Math.abs(s.w) < 0.3
          ) {
            s.w += (Math.random() < 0.5 ? -1 : 1) * 1.8;
          }

          // Arm when swinging left (w < 0) past the left threshold (a < -0.25)
          if (s.w < 0 && s.a < -0.25) {
            s.armedLeftTurn = true;
          }

          // Trigger ONLY at the far-left turning point when it starts swinging left-to-right (w > 0)
          if (
            !reduced &&
            s.armedLeftTurn &&
            s.prevW <= 0 &&
            s.w > 0 &&
            s.a < -0.25 &&
            now - s.lastSwitchAt > 1200
          ) {
            s.armedLeftTurn = false;
            s.lastSwitchAt = now;
            onAdvanceRef.current?.();
          }

          // Disarm if it passes right past center without turning on the left
          if (s.a > 0.1) {
            s.armedLeftTurn = false;
          }

          s.prevW = s.w;
        }

        rope.style.transform = `rotate(${s.a}rad)`;
        rope.style.setProperty("--tag-rot", `${-s.a * 0.35}rad`);
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const onPointerDown = (e) => {
    const s = sim.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.drag = true;
    s.moved = 0;
    s.w = 0;
    s.prevW = 0;
    s.armedLeftTurn = false;
    s.lastA = s.a;
    s.lastT = performance.now();
  };

  const onPointerMove = (e) => {
    const s = sim.current;
    if (!s.drag || !pivotRef.current) return;
    const p = pivotRef.current.getBoundingClientRect();
    const dx = e.clientX - p.left;
    const dy = Math.max(40, e.clientY - p.top);
    const a = Math.max(-1.25, Math.min(1.25, Math.atan2(dx, dy)));
    const now = performance.now();
    const dt = Math.max((now - s.lastT) / 1000, 0.001);
    s.w = (a - s.lastA) / dt;
    s.moved += Math.abs(a - s.lastA) * 400;
    s.lastA = a;
    s.lastT = now;
    s.a = a;
  };

  const onPointerUp = (e) => {
    const s = sim.current;
    if (!s.drag) return;
    s.drag = false;
    s.w = Math.max(-8.5, Math.min(8.5, s.w));
    s.prevW = s.w;
    if (s.a < -0.25) {
      s.armedLeftTurn = true;
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (s.moved < 6) {
      s.lastSwitchAt = performance.now();
      s.armedLeftTurn = false;
      s.w = Math.max(s.w, 3.2);
      onAdvanceRef.current?.();
    } else {
      s.lastSwitchAt = performance.now();
    }
  };

  return (
    <>
      <span
        ref={pivotRef}
        className="staxx-pivot pointer-events-none absolute top-0 h-0 w-0"
      />
      <div
        ref={ropeRef}
        className="staxx-pivot staxx-pendulum absolute top-0 z-20 w-0 origin-top will-change-transform"
      >
        <span
          className="absolute top-0 -left-[1px] h-full w-[2px]"
          style={{
            backgroundColor: "var(--hero-rope)",
            transition: `background-color ${ACCENT_MS}ms ${EASE}`,
          }}
        />
        <button
          type="button"
          aria-label="Swing or click to cycle event FAQs"
          title="Drag, flick, or click to cycle FAQs"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClick={(e) => {
            if (e.detail === 0) onAdvanceRef.current?.();
          }}
          className="staxx-tag font-display-condensed absolute -left-7 grid h-14 w-14 cursor-grab touch-none place-items-center pt-1.5 text-base font-normal tracking-wider shadow-2xl select-none active:cursor-grabbing"
          style={{
            top: "calc(100% - 10px)",
            transformOrigin: "50% 10px",
            transform: "rotate(var(--tag-rot, 0rad))",
            backgroundColor: "var(--hero-tag-bg)",
            color: "var(--hero-tag-ink)",
            transition: `background-color ${ACCENT_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
          }}
        >
          <span
            className="absolute top-1.5 left-1/2 -ml-1 h-2 w-2 rounded-full"
            style={{
              backgroundColor: "var(--hero-bg)",
              transition: `background-color ${BG_MS}ms ${EASE}`,
            }}
          />
          {mark}
        </button>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero Component                                                     */
/* ------------------------------------------------------------------ */

export default function Hero({ handleLinkClick }) {
  const reduced = usePrefersReducedMotion();
  const [faqIndex, setFaqIndex] = useState(0);
  const [sequenceKey, setSequenceKey] = useState(0);
  const [washActive, setWashActive] = useState(false);
  const isFirstRender = useRef(true);

  const currentFaq = FAQ_SLIDES[faqIndex];
  const theme = THEMES[currentFaq.theme] ?? THEMES.tealGold;

  const selectFaq = useCallback((nextIndexOrUpdater) => {
    setFaqIndex((prev) => {
      const resolved =
        typeof nextIndexOrUpdater === "function"
          ? nextIndexOrUpdater(prev)
          : nextIndexOrUpdater;
      return ((resolved % FAQ_SLIDES.length) + FAQ_SLIDES.length) % FAQ_SLIDES.length;
    });
    setSequenceKey((k) => k + 1);
  }, []);

  const cycleFaq = useCallback(() => {
    selectFaq((prev) => prev + 1);
  }, [selectFaq]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (reduced) return;

    setWashActive(true);
    const fadeOutTimer = window.setTimeout(() => {
      setWashActive(false);
    }, 350);

    return () => clearTimeout(fadeOutTimer);
  }, [sequenceKey, reduced]);

  const fgTransition = `color ${ACCENT_MS}ms ${EASE}`;
  const ctaTransition = `background-color ${ACCENT_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}, border-color ${ACCENT_MS}ms ${EASE}, transform 240ms ${EASE}`;

  return (
    <section
      className="relative -mt-20 flex min-h-[90vh] min-h-[100svh] flex-col justify-between overflow-hidden border-b border-white/15 md:-mt-20"
      style={{
        backgroundColor: theme.bg,
        color: theme.fg,
        transition: `background-color ${BG_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
        "--hero-bg": theme.bg,
        "--hero-fg": theme.fg,
        "--hero-accent": theme.accent,
        "--hero-muted": theme.muted,
        "--hero-tag-bg": theme.tagBg,
        "--hero-tag-ink": theme.tagInk,
        "--hero-rope": theme.rope,
      }}
    >
      <style>{`
        .staxx-pivot { left: 50%; }
        @media (min-width: 1024px) {
          .staxx-pivot { left: 50%; }
        }
        .staxx-pendulum { height: clamp(260px, 88vh, 620px); }
        @media (max-width: 768px) {
          .staxx-pendulum { height: clamp(210px, 74vh, 380px); }
        }
      `}</style>

      {/* Subtle continuity wash to bridge contrasting theme shifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          backgroundColor: theme.wash,
          opacity: reduced ? 0 : washActive ? 0.14 : 0,
          transition: `opacity 950ms ${EASE}, background-color ${BG_MS}ms ${EASE}`,
        }}
      />

      <Pendulum mark="SH" reduced={reduced} onSwingAdvance={cycleFaq} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pt-25 pb-10 md:px-10 md:pt-24 md:pb-12">
        {/* Top Row: FAQ Counter & Swing Prompt */}
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-2 border px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase"
            style={{
              borderColor: "currentColor",
              opacity: 0.85,
              transition: `color ${ACCENT_MS}ms ${EASE}, border-color ${ACCENT_MS}ms ${EASE}`,
            }}
          >
            <span
              className="h-1.5 w-1.5"
              style={{
                backgroundColor: theme.accent,
                transition: `background-color ${ACCENT_MS}ms ${EASE}`,
              }}
            />
            staxx hyper events
          </span>
          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase opacity-70">
            home of creative experiences
          </span>
        </div>

        {/* Middle Row: Headline & Intro Grid */}
        <div className="my-auto grid grid-cols-1 items-end gap-10 py-8 lg:grid-cols-[1.55fr_1fr]">
          <div>
            <h1
              className="font-display-condensed pt-2 text-4xl font-normal leading-[0.94] sm:text-6xl md:pt-1 lg:text-[4.25rem]"
              aria-label={currentFaq.question}
            >
              <ScrambleText
                text={currentFaq.question}
                animate={!reduced}
                sequenceKey={sequenceKey}
              />
            </h1>
            <p
              className="font-display-condensed mt-3 text-xl font-normal tracking-wide uppercase sm:text-2xl"
              style={{ color: theme.accent, transition: fgTransition }}
            >
              Staxx-HyperKids &bull; Nairobi &amp; Beyond
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-transparent p-2 lg:p-6">
            <AnswerText
              text={currentFaq.answer}
              color={theme.muted}
              reduced={reduced}
              sequenceKey={sequenceKey}
            />

            {/* Manual FAQ Indicator Dots */}
            <div className="flex items-center gap-2">
              {FAQ_SLIDES.map((item, idx) => (
                <button
                  key={item.question}
                  type="button"
                  aria-label={`View FAQ ${idx + 1}: ${item.question}`}
                  onClick={() => selectFaq(idx)}
                  className="h-1.5 cursor-pointer"
                  style={{
                    width: idx === faqIndex ? "28px" : "10px",
                    backgroundColor:
                      idx === faqIndex ? theme.accent : "currentColor",
                    opacity: idx === faqIndex ? 1 : 0.3,
                    transition: `width 650ms ${EASE}, opacity 380ms ${EASE}, background-color ${ACCENT_MS}ms ${EASE}`,
                  }}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="/request-event-quote"
                onClick={(e) => handleLinkClick?.(e, "/request-event-quote")}
                className="group inline-flex items-center gap-3 border py-1.5 pr-1.5 pl-4 text-[10px] font-semibold tracking-[0.14em] uppercase no-underline hover:scale-[1.02] md:text-[11px]"
                style={{
                  backgroundColor: theme.ctaBg,
                  color: theme.ctaInk,
                  borderColor: theme.ctaBg,
                  transition: ctaTransition,
                }}
              >
                <span>Get a free Quote</span>
                <span
                  className="flex h-6 w-6 items-center justify-center text-xs transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{
                    backgroundColor: theme.bg,
                    color: theme.fg,
                    transition: `background-color ${BG_MS}ms ${EASE}, color ${ACCENT_MS}ms ${EASE}`,
                  }}
                >
                  &rarr;
                </span>
              </a>

              <a
                href="/event-equipment-supplies"
                onClick={(e) =>
                  handleLinkClick?.(e, "/event-equipment-supplies")
                }
                className="group inline-flex items-center gap-3 border bg-transparent py-1.5 pr-1.5 pl-4 text-[10px] font-semibold tracking-[0.14em] uppercase no-underline hover:scale-[1.02] md:text-[11px]"
                style={{
                  borderColor: "currentColor",
                  color: theme.fg,
                  transition: ctaTransition,
                }}
              >
                <span>Event Supplies</span>
                <span
                  className="flex h-6 w-6 items-center justify-center text-xs"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, currentColor 15%, transparent)",
                    transition: `background-color ${ACCENT_MS}ms ${EASE}`,
                  }}
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Trust / Spec Bar */}
        <div className="overflow-hidden border-y border-white/15 bg-[#141016] py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
          <div
            className="flex w-max"
            style={{
              animation: reduced
                ? "none"
                : "marqueeLtr 25s linear infinite",
            }}
          >
            {[false, true].map((isCopy) => (
              <div
                key={isCopy ? "copy" : "main"}
                className="flex shrink-0 items-center gap-12 pr-12"
                aria-hidden={isCopy || undefined}
              >
                <span className="inline-flex items-center gap-3">
                  Sound, LED screens &amp; stage production
                </span>
                <span className="inline-flex items-center gap-3">
                   Serving Nairobi, Kiambu, Nakuru, Machakos, Murang&rsquo;a &amp; Kajiado
                </span>
                <span className="inline-flex items-center gap-3">
                   AV, styling &amp; equipment from one team
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}