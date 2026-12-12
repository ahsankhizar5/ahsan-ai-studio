"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

interface HonorBand {
  id: string;
  word: string;
  accentWord?: boolean;
  title: string;
  year: string;
  objectSrc: string;
  objectAlt: string;
  objectAlignClass: string;
  haloColor: string;
  scrollSlideDir: number;
}

const HONOR_BANDS: HonorBand[] = [
  {
    id: "degree",
    word: "DEGREE",
    title: "UET Taxila · B.E. Software Engineering (FYP Grade A)",
    year: "2022 - 2026",
    objectSrc: "/images/dk-prism.png",
    objectAlt: "3D iridescent chrome and crystal prism",
    objectAlignClass: "left-[54%] sm:left-[44%] lg:left-[28%]",
    haloColor: "rgba(5, 73, 96, 0.45)",
    scrollSlideDir: 1,
  },
  {
    id: "awards",
    word: "AWARDS",
    title: "4th Place, PINTECH '26 · Punjab HEC Expo",
    year: "2026",
    objectSrc: "/images/dk-trophy.png",
    objectAlt: "3D iridescent chrome and prism glass award trophy",
    objectAlignClass: "left-[54%] sm:left-[44%] lg:left-[36%]",
    haloColor: "rgba(108, 195, 220, 0.28)",
    scrollSlideDir: -1,
  },
  {
    id: "global",
    word: "TOP 20",
    accentWord: true,
    title: "Global AI Hackathon Finalist · 4th All Pakistan Prompt Eng.",
    year: "2026",
    objectSrc: "/images/dk-spark.png",
    objectAlt: "3D iridescent crystal optical spark object",
    objectAlignClass: "left-[54%] sm:left-[48%] lg:left-[54%]",
    haloColor: "rgba(5, 73, 96, 0.55)",
    scrollSlideDir: 1,
  },
  {
    id: "scholar",
    word: "SCHOLAR",
    accentWord: true,
    title: "PEEF Merit Scholar · 8 Consecutive Years",
    year: "2018 - 2026",
    objectSrc: "/images/dk-scholar.png",
    objectAlt: "3D iridescent chrome crystal compass star and laurel emblem",
    objectAlignClass: "left-[54%] sm:left-[46%] lg:left-[42%]",
    haloColor: "rgba(108, 195, 220, 0.32)",
    scrollSlideDir: -1,
  },
];

export function RecognitionSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [scrollActiveRow, setScrollActiveRow] = useState<string | null>(null);
  const [cursorTilt, setCursorTilt] = useState<{ id: string; x: number; y: number } | null>(null);
  const [headingRevealed, setHeadingRevealed] = useState(false);
  const [revealedRows, setRevealedRows] = useState<Record<string, boolean>>({});
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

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

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setHeadingRevealed(true);
      const all: Record<string, boolean> = {};
      HONOR_BANDS.forEach((b) => {
        all[b.id] = true;
      });
      setRevealedRows(all);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("data-band-id");
          if (id === "heading") {
            setHeadingRevealed(true);
          } else if (id) {
            setRevealedRows((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
          }
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -30px 0px" }
    );

    if (headingRef.current) obs.observe(headingRef.current);
    rowRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Continuous opposing horizontal scroll glide on all 4 display words
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const sec = sectionRef.current;
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const p = Math.max(-0.2, Math.min(1.2, (vh - rect.top) / (rect.height + vh)));
        const delta = (p - 0.5) * 46;

        const isCompact = window.innerWidth < 1024;
        let closestId: string | null = null;
        let closestDist = vh * 0.28;

        for (let i = 0; i < HONOR_BANDS.length; i++) {
          const w = wordRefs.current[i];
          if (w) {
            const x = delta * HONOR_BANDS[i].scrollSlideDir;
            w.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0px)`;
          }
          if (isCompact) {
            const rowEl = rowRefs.current[i];
            if (rowEl) {
              const r = rowEl.getBoundingClientRect();
              const centerDist = Math.abs(r.top + r.height * 0.5 - vh * 0.5);
              if (centerDist < closestDist) {
                closestDist = centerDist;
                closestId = HONOR_BANDS[i].id;
              }
            }
          }
        }

        if (isCompact) {
          setScrollActiveRow((prev) => (prev === closestId ? prev : closestId));
        } else {
          setScrollActiveRow((prev) => (prev === null ? prev : null));
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleBandMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    const ny = rect.height > 0 ? ((e.clientY - rect.top) / rect.height) * 2 - 1 : 0;
    setCursorTilt({ id, x: nx * 24, y: ny * 12 });
  };

  return (
    <section
      ref={sectionRef}
      id="recognition"
      aria-label="Education and recognition"
      className={`relative w-full overflow-x-clip py-12 sm:py-14 transition-colors duration-300 ${
        isLight ? "bg-[#FCFCFC] text-[#3E4044]" : "bg-[#1F2126] text-[#FCFCFC]"
      }`}
    >
      {/* Unified Tight Display Header */}
      <div
        ref={headingRef}
        data-band-id="heading"
        className={`w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 mb-8 sm:mb-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headingRevealed
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-12 scale-[0.96]"
        }`}
      >
        <h2
          className={`uppercase leading-[0.9] tracking-[0.02em] text-[clamp(1.9rem,4.6vw,3.5rem)] ${
            isLight ? "text-[#3E4044]" : "text-[#FCFCFC]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          EDUCATION &amp; RECOGNITION
        </h2>
      </div>

      {/* Full-Bleed Horizontal Ruled Bands on Deep Cool Gray / Ghost White */}
      <div
        className={`w-full border-t ${
          isLight ? "border-[#3E4044]/14" : "border-[#FCFCFC]/12"
        }`}
      >
        {HONOR_BANDS.map((band, idx) => {
          const effectiveActive = activeRow ?? scrollActiveRow;
          const isActive = effectiveActive === band.id;
          const isDimmed = activeRow !== null && activeRow !== band.id;
          const isVisible = Boolean(revealedRows[band.id]);
          const tilt = cursorTilt && cursorTilt.id === band.id ? cursorTilt : { x: 0, y: 0 };

          return (
            <div
              key={band.id}
              data-band-id={band.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                  setActiveRow(band.id);
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                  setActiveRow(null);
                  setCursorTilt(null);
                }
              }}
              onMouseMove={(e) => {
                if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                  handleBandMove(band.id, e);
                }
              }}
              onClick={() => setActiveRow((prev) => (prev === band.id ? null : band.id))}
              style={{ zIndex: isActive ? 30 : 10 }}
              className={`group relative w-full border-b cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isLight
                  ? "border-[#3E4044]/14 hover:bg-[#054960]/[0.04]"
                  : "border-[#FCFCFC]/12 hover:bg-[#054960]/[0.16]"
              } ${isVisible ? "translate-y-0 scale-100" : "translate-y-14 scale-[0.96]"} ${
                !isVisible ? "opacity-0" : isDimmed ? "opacity-30" : "opacity-100"
              }`}
            >
              <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-6 sm:py-8 lg:py-9 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
                {/* Left Rail: Crisp Year + Compact Credential Title */}
                <div className="lg:col-span-4 flex flex-col gap-1 z-20 transition-transform duration-300 ease-out group-hover:translate-x-2">
                  <span
                    className={`font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase ${
                      isLight ? "text-[#054960]" : "text-[#7CCCE3]"
                    }`}
                  >
                    {band.year}
                  </span>
                  <h3
                    className={`text-[14.5px] sm:text-[16px] font-bold tracking-[-0.015em] leading-[1.35] max-w-[340px] ${
                      isLight ? "text-[#3E4044]" : "text-[#FCFCFC]"
                    }`}
                  >
                    {band.title}
                  </h3>
                </div>

                {/* Right: Monumental Display Typography + True-Transparent 3D Chrome Cutout */}
                <div className="lg:col-span-8 relative flex items-center justify-start lg:justify-end select-none">
                  <div className="relative inline-flex items-center">
                    <span
                      ref={(el) => {
                        wordRefs.current[idx] = el;
                      }}
                      className={`uppercase leading-[0.84] tracking-[-0.02em] text-[clamp(2.8rem,8.8vw,7.2rem)] will-change-transform transition-colors duration-300 ${
                        band.accentWord
                          ? isLight
                            ? "text-[#054960]"
                            : "text-[#5EB9D6]"
                          : isLight
                          ? "text-[#3E4044]"
                          : "text-[#FCFCFC]"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {band.word}
                    </span>

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 ${band.objectAlignClass} w-[190px] h-[190px] sm:w-[240px] sm:h-[240px] -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500`}
                      style={{
                        background: band.haloColor,
                        opacity: isActive ? 1 : 0,
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 ${band.objectAlignClass} w-[96px] h-[96px] sm:w-[144px] sm:h-[144px] lg:w-[184px] lg:h-[184px] will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1.28,0.36,1)]`}
                      style={{
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? `translate3d(${tilt.x.toFixed(1)}px, calc(-50% + ${(tilt.y - 10).toFixed(1)}px), 0px) scale(1.14) rotate(${(tilt.x * 0.28).toFixed(1)}deg)`
                          : "translate3d(0px, calc(-50% + 40px), 0px) scale(0.38) rotate(-14deg)",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={band.objectSrc}
                        alt={band.objectAlt}
                        loading="lazy"
                        className={`w-full h-full object-contain ${
                          isLight
                            ? "drop-shadow-[0_20px_30px_rgba(10,10,12,0.28)]"
                            : "brightness-110 contrast-105 drop-shadow-[0_22px_36px_rgba(0,0,0,0.78)]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
