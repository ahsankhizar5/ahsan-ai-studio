"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

interface ProofAnchor {
  id: string;
  positionClass: string;
  baseRotate: number;
  cursorFactor: number;
  exitStart: number;
  exitEnd: number;
  exitX: number;
  exitY: number;
  exitRotate: number;
}

// 4 bold, generously spaced proof anchors (zero clutter, zero duplicate section copy)
const PROOF_ANCHORS: ProofAnchor[] = [
  {
    id: "eer",
    positionClass: "top-[10%] left-[4%] sm:top-[13%] sm:left-[5.5%] lg:left-[6.5%] max-w-[43vw] sm:max-w-none",
    baseRotate: -1.6,
    cursorFactor: 18,
    exitStart: 0.04,
    exitEnd: 0.42,
    exitX: -120,
    exitY: -65,
    exitRotate: -7,
  },
  {
    id: "tests",
    positionClass: "top-[10%] right-[4%] sm:top-[13%] sm:right-[5.5%] lg:right-[6.5%] max-w-[43vw] sm:max-w-none",
    baseRotate: 1.6,
    cursorFactor: 18,
    exitStart: 0.06,
    exitEnd: 0.44,
    exitX: 120,
    exitY: -65,
    exitRotate: 7,
  },
  {
    id: "pintech",
    positionClass: "bottom-[14%] left-[4%] sm:bottom-[15%] sm:left-[5.5%] lg:left-[6.5%] max-w-[43vw] sm:max-w-none",
    baseRotate: 1.5,
    cursorFactor: 15,
    exitStart: 0.08,
    exitEnd: 0.46,
    exitX: -110,
    exitY: 72,
    exitRotate: 8,
  },
  {
    id: "repos",
    positionClass: "bottom-[14%] right-[4%] sm:bottom-[15%] sm:right-[5.5%] lg:right-[6.5%] max-w-[43vw] sm:max-w-none",
    baseRotate: -1.5,
    cursorFactor: 15,
    exitStart: 0.1,
    exitEnd: 0.48,
    exitX: 110,
    exitY: 72,
    exitRotate: -8,
  },
];

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function StorySection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const isLight = theme === "light";

  const trackRef = useRef<HTMLDivElement | null>(null);
  const clipLayerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const frameBorderRef = useRef<HTMLDivElement | null>(null);
  const portalGlowRef = useRef<HTMLDivElement | null>(null);
  const actTwoScrimRef = useRef<HTMLDivElement | null>(null);
  const actTwoCopyRef = useRef<HTMLDivElement | null>(null);
  const exitVeilRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const pieceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stateRef = useRef({
    targetProgress: 0,
    smoothProgress: 0,
    targetNx: 0,
    targetNy: 0,
    smoothNx: 0,
    smoothNy: 0,
    vw: 1440,
    vh: 900,
  });

  useEffect(() => {
    const readTheme = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      setTheme(attr === "light" ? "light" : "dark");
    };
    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Two-Act 60fps GPU scroll + cursor choreography
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const st = stateRef.current;

    const measure = () => {
      st.vw = window.innerWidth || 1440;
      st.vh = window.innerHeight || 900;
    };

    const computeScrollTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = -rect.top;
      st.targetProgress = clamp01(scrolled / scrollable);
    };

    const applyVisuals = (p: number, nx: number, ny: number) => {
      const vw = st.vw;
      const vh = st.vh;

      // Act 1: Centered 9:16 portrait expands smoothly to full-screen by p = 0.60
      const isCompact = vw < 640;
      const initH = isCompact
        ? Math.min(vh * 0.39, 315)
        : Math.min(vh * 0.56, 510);
      const initW = Math.min(vw * 0.58, initH * (9 / 16));

      const expandT = easeInOutQuart(clamp01(p / 0.6));
      const padX = ((vw - initW) / 2) * (1 - expandT);
      const padY = ((vh - initH) / 2) * (1 - expandT);
      const radius = 6 * (1 - expandT);

      if (clipLayerRef.current) {
        clipLayerRef.current.style.clipPath = `inset(${padY.toFixed(2)}px ${padX.toFixed(2)}px ${padY.toFixed(2)}px ${padX.toFixed(2)}px round ${radius.toFixed(2)}px)`;
      }

      if (frameBorderRef.current) {
        frameBorderRef.current.style.top = `${padY.toFixed(2)}px`;
        frameBorderRef.current.style.bottom = `${padY.toFixed(2)}px`;
        frameBorderRef.current.style.left = `${padX.toFixed(2)}px`;
        frameBorderRef.current.style.right = `${padX.toFixed(2)}px`;
        frameBorderRef.current.style.borderRadius = `${radius.toFixed(2)}px`;
        frameBorderRef.current.style.opacity = `${clamp01(1 - expandT * 1.45).toFixed(3)}`;
      }

      if (portalGlowRef.current) {
        portalGlowRef.current.style.opacity = `${(0.75 * (1 - expandT * 0.9)).toFixed(3)}`;
      }

      if (imageRef.current) {
        const imgScale = 1.14 - expandT * 0.14;
        const imgShiftY = (0.5 - expandT) * 20;
        const imgShiftX = prefersReducedMotion ? 0 : -nx * 8 * (1 - expandT * 0.6);
        imageRef.current.style.transform = `translate3d(${imgShiftX.toFixed(2)}px, ${imgShiftY.toFixed(2)}px, 0px) scale(${imgScale.toFixed(4)})`;
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = `${clamp01(1 - p * 5).toFixed(3)}`;
      }

      // Act 2: Full-screen monumental manifesto payoff (crisp entrance p = 0.46..0.62, solid hold through 0.90, clean exit 0.90..1.0)
      const actTwoEnter = easeOutCubic(clamp01((p - 0.46) / 0.16));
      const actTwoExit = easeOutCubic(clamp01((p - 0.9) / 0.1));
      const actTwoAlpha = clamp01(actTwoEnter * (1 - actTwoExit));

      if (actTwoScrimRef.current) {
        actTwoScrimRef.current.style.opacity = `${(actTwoAlpha * 0.72).toFixed(3)}`;
      }

      if (actTwoCopyRef.current) {
        const riseY = (1 - actTwoEnter) * 44 - actTwoExit * 28;
        const scale = 0.95 + actTwoEnter * 0.05;
        actTwoCopyRef.current.style.opacity = `${actTwoAlpha.toFixed(3)}`;
        actTwoCopyRef.current.style.transform = `translate3d(0px, ${riseY.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`;
      }

      // Bottom dissolution veil melting smoothly into Selected Systems
      if (exitVeilRef.current) {
        const exitT = clamp01((p - 0.86) / 0.14);
        exitVeilRef.current.style.opacity = `${exitT.toFixed(3)}`;
      }

      // Animate the 4 outer proof anchors smoothly outward as the portal expands
      for (let i = 0; i < PROOF_ANCHORS.length; i++) {
        const node = pieceRefs.current[i];
        if (!node) continue;
        const cfg = PROOF_ANCHORS[i];
        const rawT = clamp01((p - cfg.exitStart) / (cfg.exitEnd - cfg.exitStart));
        const t = easeOutCubic(rawT);

        const mouseWeight = 1 - t;
        const mx = prefersReducedMotion ? 0 : nx * cfg.cursorFactor * mouseWeight;
        const my = prefersReducedMotion ? 0 : ny * cfg.cursorFactor * 0.72 * mouseWeight;

        const tx = mx + cfg.exitX * t;
        const ty = my + cfg.exitY * t;
        const baseRot = isCompact ? 0 : cfg.baseRotate;
        const rot = baseRot + cfg.exitRotate * t;
        const sc = 1 - 0.14 * t;
        const alpha = clamp01(1 - t * 1.15);

        node.style.opacity = `${alpha.toFixed(3)}`;
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      }
    };

    measure();
    computeScrollTarget();
    st.smoothProgress = st.targetProgress;
    applyVisuals(st.smoothProgress, 0, 0);

    let rafId = 0;
    const tick = () => {
      computeScrollTarget();
      const lerpP = prefersReducedMotion ? 1 : 0.22;
      const lerpM = prefersReducedMotion ? 1 : 0.12;

      st.smoothProgress += (st.targetProgress - st.smoothProgress) * lerpP;
      st.smoothNx += (st.targetNx - st.smoothNx) * lerpM;
      st.smoothNy += (st.targetNy - st.smoothNy) * lerpM;

      applyVisuals(st.smoothProgress, st.smoothNx, st.smoothNy);

      const settled =
        Math.abs(st.targetProgress - st.smoothProgress) < 0.0005 &&
        Math.abs(st.targetNx - st.smoothNx) < 0.001 &&
        Math.abs(st.targetNy - st.smoothNy) < 0.001;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const kickLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => kickLoop();
    const onResize = () => {
      measure();
      kickLoop();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const intervalKick = window.setInterval(() => {
      if (
        Math.abs(st.targetNx - st.smoothNx) > 0.002 ||
        Math.abs(st.targetNy - st.smoothNy) > 0.002
      ) {
        kickLoop();
      }
    }, 60);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearInterval(intervalKick);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = rect.width > 0 ? ((event.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    const ny = rect.height > 0 ? ((event.clientY - rect.top) / rect.height) * 2 - 1 : 0;
    stateRef.current.targetNx = Math.max(-1, Math.min(1, nx));
    stateRef.current.targetNy = Math.max(-1, Math.min(1, ny));
  };

  const handleMouseLeave = () => {
    stateRef.current.targetNx = 0;
    stateRef.current.targetNy = 0;
  };

  return (
    <section
      id="workflow"
      aria-label="Production engineering workflow"
      className={`relative w-full transition-colors duration-300 ${
        isLight ? "bg-[#FCFCFC] text-[#3E4044]" : "bg-[#16191D] text-[#FCFCFC]"
      }`}
    >
      {/* Natural Editorial Header Matching Selected Systems, Experience, and Recognition */}
      <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-4 sm:pb-6">
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b ${
            isLight ? "border-[#3E4044]/16" : "border-[#FCFCFC]/12"
          }`}
        >
          <h2
            className={`uppercase leading-[0.9] tracking-[0.02em] text-[clamp(1.9rem,4.6vw,3.5rem)] ${
              isLight ? "text-[#1A1D21]" : "text-[#FCFCFC]"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            ENGINEERING WORKFLOW
          </h2>
          <p
            className={`text-[13.5px] sm:text-[14.5px] leading-[1.6] max-w-[440px] ${
              isLight ? "text-[#3E4044]" : "text-[#A7ADB7]"
            }`}
          >
            How every backend moves from failure-mode specs and human review gates
            into tested production releases.
          </p>
        </div>
      </div>

      {/* Dedicated Scroll-Driven Two-Act Track */}
      <div ref={trackRef} className="relative w-full h-[270vh]">
      {/* Sticky full-viewport stage: Act 1 9:16 portal -> Act 2 full-screen manifesto climax */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Ambient Freezing Blue (#054960) Glow Behind Initial 9:16 Portal */}
        <div
          ref={portalGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute w-[480px] h-[580px] rounded-full blur-3xl z-0"
          style={{
            background: isLight
              ? "radial-gradient(ellipse at center, rgba(5, 73, 96, 0.16) 0%, rgba(252, 252, 252, 0) 75%)"
              : "radial-gradient(ellipse at center, rgba(5, 73, 96, 0.62) 0%, rgba(75, 168, 199, 0.2) 44%, rgba(22, 25, 29, 0) 76%)",
          }}
        />

        {/* Expanding Clipped Full-Bleed Centerpiece Chamber */}
        <div
          ref={clipLayerRef}
          className="absolute inset-0 z-10 overflow-hidden will-change-[clip-path]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imageRef}
            src="/images/story-sanctuary.jpg"
            alt="Architectural acoustic and AI glass engineering chamber illuminated in cinema teal and crimson"
            draggable={false}
            className="w-full h-full object-cover object-center will-change-transform select-none"
          />
        </div>

        {/* Crisp Gallery Border Hugging the 9:16 Portal */}
        <div
          ref={frameBorderRef}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 border ${
            isLight ? "border-[#0A0A0C]/22" : "border-[#F5F0E8]/24"
          }`}
        />

        {/* Act 2 Soft Center Vignette Scrim (Rises only at full-screen so headline reads razor-sharp) */}
        <div
          ref={actTwoScrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            opacity: 0,
            background:
              "radial-gradient(ellipse 72% 55% at 50% 50%, rgba(5, 9, 12, 0.86) 0%, rgba(5, 9, 12, 0.45) 55%, rgba(5, 9, 12, 0.15) 100%)",
          }}
        />

        {/* ACT 2 FULL-SCREEN PAYOFF: Monumental Centered Manifesto Reveal */}
        <div
          ref={actTwoCopyRef}
          className="pointer-events-none relative z-30 w-full max-w-[1040px] mx-auto px-6 sm:px-10 text-center flex flex-col items-center will-change-transform"
          style={{ opacity: 0, transform: "translate3d(0px, 44px, 0px) scale(0.95)" }}
        >
          <h2
            className="uppercase leading-[0.92] tracking-[0.015em] text-[clamp(2.2rem,5.8vw,5rem)] text-[#FAF5EE] drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            BUILT TO SURVIVE
            <br />
            PRODUCTION.
          </h2>
          <p className="mt-5 text-[14.5px] sm:text-[17px] leading-[1.6] font-medium text-[#DCE5E9] max-w-[560px] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
            Tested pipelines, human review gates, and models benchmarked on real
            failure modes.
          </p>
        </div>

        {/* Seamless Bottom Dissolution Veil Melting into Education & Recognition */}
        <div
          ref={exitVeilRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] z-30 bg-gradient-to-t ${
            isLight
              ? "from-[#FCFCFC] via-[#FCFCFC]/75 to-transparent"
              : "from-[#1F2126] via-[#1F2126]/75 to-transparent"
          }`}
          style={{ opacity: 0 }}
        />

        {/* ================================================================= */}
        {/* ACT 1: FOUR CLEAN WORKFLOW STAGES AROUND THE FREEZING BLUE PORTAL */}
        {/* ================================================================= */}

        {/* 1. Top-Left: Stage 01 — Scope & Contracts */}
        <div
          ref={(el) => {
            pieceRefs.current[0] = el;
          }}
          className={`pointer-events-none select-none absolute z-30 will-change-transform ${PROOF_ANCHORS[0].positionClass}`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[8px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.22em] uppercase mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#054960] shrink-0" />
            <span className={isLight ? "text-[#054960]" : "text-[#7CCCE3]"}>
              01 &middot; <span className="hidden sm:inline">SPEC &amp; </span>CONTRACTS
            </span>
          </div>
          <p
            className="text-[clamp(0.95rem,3.6vw,2.45rem)] leading-[0.94] tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            FAILURE MODES
            <br />
            FIRST
          </p>
          <p
            className={`hidden sm:block mt-2 font-mono text-[9.5px] tracking-[0.16em] uppercase ${
              isLight ? "text-[#3E4044]/75" : "text-[#A0A7B1]"
            }`}
          >
            TYPED SCHEMAS &middot; LATENCY BUDGETS
          </p>
        </div>

        {/* 2. Top-Right: Stage 02 — Guarded Architecture */}
        <div
          ref={(el) => {
            pieceRefs.current[1] = el;
          }}
          className={`pointer-events-none select-none absolute z-30 text-right will-change-transform ${PROOF_ANCHORS[1].positionClass}`}
        >
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 font-mono text-[8px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.22em] uppercase mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4BA8C7] shrink-0" />
            <span className={isLight ? "text-[#054960]" : "text-[#7CCCE3]"}>
              02 &middot; <span className="hidden sm:inline">GUARDED </span>PIPELINES
            </span>
          </div>
          <p
            className="text-[clamp(0.95rem,3.6vw,2.45rem)] leading-[0.94] tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            HUMAN REVIEW
            <br />
            GATES
          </p>
          <p
            className={`hidden sm:block mt-2 font-mono text-[9.5px] tracking-[0.16em] uppercase ${
              isLight ? "text-[#3E4044]/75" : "text-[#A0A7B1]"
            }`}
          >
            HMAC AUTH &middot; DETERMINISTIC ROLLBACK
          </p>
        </div>

        {/* 3. Bottom-Left: Stage 03 — Verification */}
        <div
          ref={(el) => {
            pieceRefs.current[2] = el;
          }}
          className={`pointer-events-none select-none absolute z-30 will-change-transform ${PROOF_ANCHORS[2].positionClass}`}
        >
          <p
            className={`font-mono text-[8px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.22em] uppercase mb-1 ${
              isLight ? "text-[#054960]" : "text-[#7CCCE3]"
            }`}
          >
            03 &middot; VERIFICATION
          </p>
          <p
            className="text-[clamp(0.95rem,3.6vw,2.35rem)] leading-[0.94] tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            BENCHMARK <span className={isLight ? "text-[#054960]" : "text-[#6CC3DC]"}>/</span>
            <br className="sm:hidden" /> TEST
          </p>
          <p
            className={`hidden sm:block mt-2 font-mono text-[9.5px] tracking-[0.16em] uppercase ${
              isLight ? "text-[#3E4044]/75" : "text-[#A0A7B1]"
            }`}
          >
            PYTEST SUITES &middot; HELD-OUT EVALS
          </p>
        </div>

        {/* 4. Bottom-Right: Stage 04 — Production Delivery */}
        <div
          ref={(el) => {
            pieceRefs.current[3] = el;
          }}
          className={`pointer-events-none select-none absolute z-30 text-right will-change-transform ${PROOF_ANCHORS[3].positionClass}`}
        >
          <p
            className={`font-mono text-[8px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.22em] uppercase mb-1 ${
              isLight ? "text-[#054960]" : "text-[#7CCCE3]"
            }`}
          >
            04 &middot; <span className="hidden sm:inline">PRODUCTION </span>DELIVERY
          </p>
          <p
            className="text-[clamp(0.95rem,3.6vw,2.35rem)] leading-[0.94] tracking-[0.02em]"
            style={{
              fontFamily: "var(--font-display)",
              color: "transparent",
              WebkitTextStroke: isLight
                ? "1.1px rgba(62, 64, 68, 0.85)"
                : "1.1px rgba(252, 252, 252, 0.85)",
            }}
          >
            SHIP LIVE
          </p>
          <p
            className={`hidden sm:block mt-2 font-mono text-[9.5px] tracking-[0.16em] uppercase ${
              isLight ? "text-[#3E4044]/75" : "text-[#A0A7B1]"
            }`}
          >
            DOCKERIZED APIS &middot; CI CHECKS
          </p>
        </div>

        {/* Bottom Center Minimal Scroll Cue (Fades immediately once scroll starts) */}
        <div
          ref={hintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 font-mono text-[9px] tracking-[0.26em] uppercase"
        >
          <span className={isLight ? "text-[#52525B]" : "text-[#71717A]"}>
            HOW I SHIP &middot; SCROLL
          </span>
          <span
            className={`block w-[1px] h-5 ${
              isLight ? "bg-[#0A0A0C]/40" : "bg-[#F5F0E8]/35"
            }`}
          />
        </div>
      </div>
      </div>
    </section>
  );
}
