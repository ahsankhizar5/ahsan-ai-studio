"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

interface ExperienceBand {
  num: string;
  role: string;
  company: string;
  period: string;
  badge: string;
  stack: string[];
  outcome: string;
}

const EXPERIENCE_BANDS: ExperienceBand[] = [
  {
    num: "01",
    role: "Software Engineer Intern",
    company: "Qadri Group",
    period: "Jul - Aug 2025",
    badge: "CAD Automation",
    stack: ["C#", "WinForms", "SolidWorks API"],
    outcome: "Automated repetitive CAD drafting inside mechanical design pipelines.",
  },
  {
    num: "02",
    role: "Data Science Intern",
    company: "DevelopersHub Corp",
    period: "May - Jun 2025",
    badge: "Best Intern Award",
    stack: ["Python", "Pandas", "SQL", "Power BI"],
    outcome: "Internship Best Award for reproducible analytics and model evaluation.",
  },
  {
    num: "03",
    role: "Web Development Intern",
    company: "Prodigy InfoTech",
    period: "Sep - Oct 2024",
    badge: "UI Engineering",
    stack: ["HTML5", "CSS3", "JavaScript"],
    outcome: "Shipped responsive cross-browser web interfaces with clean layout architecture.",
  },
];

export function ExperienceSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [hoveredBand, setHoveredBand] = useState<string | null>(null);
  const [scrollActiveBand, setScrollActiveBand] = useState<string | null>(null);
  const [headingRevealed, setHeadingRevealed] = useState(false);
  const [revealedBands, setRevealedBands] = useState<Record<string, boolean>>({});
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const bandRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numeralRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const archImgRef = useRef<HTMLImageElement | null>(null);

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
      EXPERIENCE_BANDS.forEach((b) => {
        all[b.num] = true;
      });
      setRevealedBands(all);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.getAttribute("data-exp-reveal");
          if (key === "heading") {
            setHeadingRevealed(true);
          } else if (key) {
            setRevealedBands((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
          }
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -30px 0px" }
    );

    if (headingRef.current) obs.observe(headingRef.current);
    bandRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Continuous top-to-bottom scroll parallax on architectural banner + living horizontal drift on 01/02/03 numerals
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
        const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));

        if (archImgRef.current) {
          const shift = (p - 0.5) * 48;
          const scale = 1.12 + p * 0.05;
          archImgRef.current.style.transform = `translate3d(0px, ${shift.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`;
        }

        let closestNum: string | null = null;
        let closestDist = vh * 0.34;
        const isCompact = window.innerWidth < 1024;

        for (let i = 0; i < EXPERIENCE_BANDS.length; i++) {
          const numEl = numeralRefs.current[i];
          const rowEl = bandRefs.current[i];
          if (!numEl || !rowEl) continue;
          const r = rowEl.getBoundingClientRect();
          const rowP = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.42)));
          const riseY = (1 - rowP) * 22;
          numEl.style.transform = `translate3d(0px, ${riseY.toFixed(1)}px, 0px)`;

          if (isCompact) {
            const centerDist = Math.abs(r.top + r.height * 0.5 - vh * 0.5);
            if (centerDist < closestDist) {
              closestDist = centerDist;
              closestNum = EXPERIENCE_BANDS[i].num;
            }
          }
        }

        if (isCompact) {
          setScrollActiveBand((prev) => (prev === closestNum ? prev : closestNum));
        } else {
          setScrollActiveBand((prev) => (prev === null ? prev : null));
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

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Industrial experience"
      className={`relative w-full overflow-x-clip transition-colors duration-300 ${
        isLight ? "bg-[#1A1D21] text-[#FCFCFC]" : "bg-[#FCFCFC] text-[#26282C]"
      }`}
    >
      {/* Top Monochrome Brutalist Architecture Banner */}
      <div className="relative w-full h-[185px] sm:h-[260px] lg:h-[310px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={archImgRef}
          src="/images/exp-architecture.jpg"
          alt="Monochrome brutalist glass skyscrapers rising into a stark white sky"
          loading="lazy"
          className={`w-full h-full object-cover object-center grayscale will-change-transform ${
            isLight ? "contrast-125 brightness-90" : "contrast-115 brightness-105"
          }`}
        />
        {/* Crisp top edge transition directly from Stack ribbon without foggy banding */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[26%]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(252,252,252,0.55) 0%, rgba(252,252,252,0) 100%)"
              : "linear-gradient(180deg, rgba(28,30,34,0.85) 0%, rgba(28,30,34,0) 100%)",
          }}
        />
        {/* Bottom architectural dissolve cleanly into Ghost White (#FCFCFC) or Deep Slate (#1A1D21) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%]"
          style={{
            background: isLight
              ? "linear-gradient(0deg, #1A1D21 0%, rgba(26,29,33,0.92) 42%, rgba(26,29,33,0) 100%)"
              : "linear-gradient(0deg, #FCFCFC 0%, rgba(252,252,252,0.94) 44%, rgba(252,252,252,0) 100%)",
          }}
        />
        <div
          ref={headingRef}
          data-exp-reveal="heading"
          className={`absolute inset-x-0 bottom-4 sm:bottom-6 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingRevealed
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-12 scale-[0.96]"
          }`}
        >
          <h2
            className={`uppercase leading-[0.88] tracking-[0.015em] text-[clamp(2rem,4.7vw,3.65rem)] ${
              isLight ? "text-[#FCFCFC]" : "text-[#1A1D21]"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            INDUSTRIAL EXPERIENCE
          </h2>

          <div
            className={`inline-flex items-center gap-2 self-start sm:self-end px-3.5 py-1.5 rounded-full border font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase ${
              isLight
                ? "bg-[#054960]/40 border-[#6CC3DC]/35 text-[#8AD4EA]"
                : "bg-[#054960] border-[#054960] text-[#FCFCFC]"
            }`}
          >
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-[#6CC3DC]" : "bg-[#8AD4EA]"
              }`}
            />
            <span>03 ROLES · 2024 - 2025</span>
          </div>
        </div>
      </div>

      {/* Crisp Ghost White Editorial Ledger (01 / 02 / 03) */}
      <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-4 sm:pt-6 pb-12 sm:pb-14">
        <div
          className={`flex flex-col divide-y ${
            isLight
              ? "divide-[#FCFCFC]/12 border-y border-[#FCFCFC]/12"
              : "divide-[#3E4044]/14 border-y border-[#3E4044]/14"
          }`}
        >
          {EXPERIENCE_BANDS.map((band, idx) => {
            const activeNum = hoveredBand ?? scrollActiveBand;
            const isDimmed = hoveredBand !== null && hoveredBand !== band.num;
            const isActive = activeNum === band.num;
            const isVisible = Boolean(revealedBands[band.num]);

            return (
              <div
                key={band.num}
                data-exp-reveal={band.num}
                ref={(el) => {
                  bandRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setHoveredBand(band.num);
                  }
                }}
                onMouseLeave={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setHoveredBand(null);
                  }
                }}
                className={`group relative transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isLight
                    ? isActive
                      ? "bg-[#054960]/20"
                      : "hover:bg-[#054960]/20"
                    : isActive
                    ? "bg-[#054960]/[0.055]"
                    : "hover:bg-[#054960]/[0.045]"
                } ${
                  isVisible ? "translate-y-0 scale-100" : "translate-y-12 scale-[0.97]"
                } ${!isVisible ? "opacity-0" : isDimmed ? "opacity-45" : "opacity-100"}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center py-6 sm:py-8 px-4 sm:px-6">
                  {/* Left: Crisp Freezing Blue Gradient Numeral + Period */}
                  <div className="lg:col-span-3 flex items-baseline lg:flex-col lg:items-start justify-between gap-2">
                    <span
                      className={`font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase ${
                        isLight ? "text-[#9EA6B0]" : "text-[#3E4044]/75"
                      }`}
                    >
                      {band.period}
                    </span>

                    <div className="overflow-hidden h-[70px] sm:h-[90px] lg:h-[104px] select-none">
                      <span
                        ref={(el) => {
                          numeralRefs.current[idx] = el;
                        }}
                        className="block leading-[0.84] tracking-[-0.04em] text-[4.8rem] sm:text-[6.4rem] lg:text-[7.4rem] will-change-transform transition-all duration-300"
                        style={{
                          fontFamily: "var(--font-display)",
                          backgroundImage: isLight
                            ? isActive
                              ? "linear-gradient(180deg, #8AD4EA 10%, #054960 100%)"
                              : "linear-gradient(180deg, #FCFCFC 25%, #6CC3DC 100%)"
                            : isActive
                            ? "linear-gradient(180deg, #054960 20%, #0D6E8E 100%)"
                            : "linear-gradient(180deg, #054960 15%, #3E4044 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {band.num}
                      </span>
                    </div>
                  </div>

                  {/* Center: Authoritative Company + Role + Highlight Badge */}
                  <div className="lg:col-span-4 flex flex-col gap-2">
                    <span
                      className={`inline-flex items-center self-start px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold tracking-[0.16em] uppercase transition-colors duration-200 ${
                        band.num === "02"
                          ? isLight
                            ? "bg-[#6CC3DC]/20 text-[#8AD4EA] border border-[#6CC3DC]/35"
                            : "bg-[#054960] text-[#FCFCFC] border border-[#054960]"
                          : isLight
                          ? "bg-[#FCFCFC]/8 text-[#C8D0D8] border border-[#FCFCFC]/15"
                          : "bg-[#3E4044]/[0.08] text-[#3E4044] border border-[#3E4044]/16"
                      }`}
                    >
                      {band.badge}
                    </span>
                    <h3
                      className={`text-[21px] sm:text-[24px] font-bold tracking-[-0.02em] leading-[1.12] transition-transform duration-300 group-hover:translate-x-1 ${
                        isLight ? "text-[#FCFCFC]" : "text-[#1A1D21]"
                      }`}
                    >
                      {band.company}
                    </h3>
                    <p
                      className={`text-[13.5px] font-medium ${
                        isLight ? "text-[#B6BFC8]" : "text-[#3E4044]"
                      }`}
                    >
                      {band.role}
                    </p>
                  </div>

                  {/* Right: High-Contrast Outcome + Interactive Freezing Blue Stack Chips */}
                  <div className="lg:col-span-5 flex flex-col gap-3.5">
                    <p
                      className={`text-[14px] sm:text-[14.5px] leading-[1.6] font-normal ${
                        isLight ? "text-[#E4E9EE]" : "text-[#2B2E33]"
                      }`}
                    >
                      {band.outcome}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {band.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-full font-mono text-[9.5px] font-semibold tracking-[0.12em] uppercase border transition-colors duration-200 ${
                            isLight
                              ? isActive
                                ? "bg-[#6CC3DC] border-[#6CC3DC] text-[#141619]"
                                : "bg-[#054960]/35 border-[#6CC3DC]/30 text-[#8AD4EA]"
                              : isActive
                              ? "bg-[#054960] border-[#054960] text-[#FCFCFC]"
                              : "bg-[#054960]/[0.07] border-[#054960]/22 text-[#054960]"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
