"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

const MARQUEE_ROW_ONE = [
  { name: "Python", icon: "/tech/python.svg" },
  { name: "PyTorch", icon: "/tech/pytorch.svg" },
  { name: "FastAPI", icon: "/tech/fastapi.svg" },
  { name: "PostgreSQL", icon: "/tech/postgresql.svg" },
  { name: "Docker", icon: "/tech/docker.svg" },
  { name: "Scikit-learn", icon: "/tech/scikitlearn.svg" },
  { name: "Pandas", icon: "/tech/pandas.svg" },
  { name: "Gemini", icon: "/tech/googlegemini.svg" },
] as const;

const MARQUEE_ROW_TWO = [
  { name: "Next.js", icon: "/tech/nextdotjs.svg" },
  { name: "TypeScript", icon: "/tech/typescript.svg" },
  { name: "React", icon: "/tech/react.svg" },
  { name: "Notion API", icon: "/tech/notion.svg" },
  { name: "Streamlit", icon: "/tech/streamlit.svg" },
  { name: "Vite", icon: "/tech/vite.svg" },
  { name: "Git", icon: "/tech/git.svg" },
  { name: "GitHub", icon: "/tech/github.svg" },
] as const;

export function StackSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [revealed, setRevealed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isLight = theme === "light";

  useEffect(() => {
    setMounted(true);
  }, []);

  const sectionRef = useRef<HTMLElement | null>(null);
  const rowOneShiftRef = useRef<HTMLDivElement | null>(null);
  const rowTwoShiftRef = useRef<HTMLDivElement | null>(null);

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
      setRevealed(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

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
        const travelP = (vh - rect.top) / (rect.height + vh);
        const shift = (travelP - 0.5) * 190;
        if (rowOneShiftRef.current) {
          rowOneShiftRef.current.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0px, 0px)`;
        }
        if (rowTwoShiftRef.current) {
          rowTwoShiftRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0px, 0px)`;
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
      id="stack"
      aria-label="Production stack glassmorphism ribbon"
      className="relative w-full overflow-hidden py-0 transition-colors duration-300"
      style={{
        background: isLight ? "#FCFCFC" : "#1C1E22",
      }}
    >
      {/* Subtle Freezing Blue (#054960) Atmospheric Light Behind the Frosted Glass Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[200px] rounded-full blur-3xl"
        style={{
          background: isLight
            ? "radial-gradient(ellipse at center, rgba(5, 73, 96, 0.14) 0%, rgba(252, 252, 252, 0) 74%)"
            : "radial-gradient(ellipse at center, rgba(5, 73, 96, 0.72) 0%, rgba(108, 195, 220, 0.16) 45%, rgba(28, 30, 34, 0) 76%)",
        }}
      />

      {/* Original Architectural Frosted Glassmorphism Bar */}
      <div
        className={`relative z-10 w-full py-8 sm:py-10 backdrop-blur-2xl border-y transition-opacity duration-700 ${
          isLight
            ? "bg-[#FCFCFC]/68 border-[#054960]/18 text-[#3E4044] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_rgba(5,73,96,0.06)]"
            : "bg-[#054960]/34 border-[#FCFCFC]/15 text-[#FCFCFC] shadow-[inset_0_1px_0_rgba(252,252,252,0.16),0_18px_40px_rgba(0,0,0,0.28)]"
        } ${revealed ? "opacity-100" : "opacity-0"}`}
      >
        <div className="stack-marquee-window w-full flex flex-col gap-4 sm:gap-5 overflow-hidden">
          {/* Row 1: Forward Solid Ghost White / Cool Gray Track + Freezing Blue Slashes */}
          <div ref={rowOneShiftRef} className="will-change-transform">
            <div className="stack-marquee-track-forward items-center gap-8 sm:gap-12">
              {(mounted
                ? [...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE]
                : [...MARQUEE_ROW_ONE]
              ).map(
                (tech, idx) => (
                  <div
                    key={`gl1-${tech.name}-${idx}`}
                    className="inline-flex items-center gap-3 sm:gap-4 shrink-0 select-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt=""
                      width={24}
                      height={24}
                      className={`w-5 h-5 sm:w-6 sm:h-6 object-contain ${
                        isLight ? "opacity-85" : "invert brightness-100 opacity-95"
                      }`}
                    />
                    <span
                      className="uppercase tracking-[0.02em] leading-none text-[clamp(1.3rem,2.8vw,2.25rem)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {tech.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-[1.05rem] sm:text-[1.4rem] font-bold pl-1.5 ${
                        isLight ? "text-[#054960]" : "text-[#7CCCE3]"
                      }`}
                    >
                      /
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Row 2: Reverse Crisp Outlined Track + Freezing Blue Dots */}
          <div ref={rowTwoShiftRef} className="will-change-transform">
            <div className="stack-marquee-track-reverse items-center gap-8 sm:gap-12">
              {(mounted
                ? [...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO]
                : [...MARQUEE_ROW_TWO]
              ).map(
                (tech, idx) => (
                  <div
                    key={`gl2-${tech.name}-${idx}`}
                    className="inline-flex items-center gap-3 sm:gap-4 shrink-0 select-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt=""
                      width={22}
                      height={22}
                      className={`w-5 h-5 sm:w-6 sm:h-6 object-contain ${
                        isLight ? "opacity-65" : "invert opacity-75"
                      }`}
                    />
                    <span
                      className="uppercase tracking-[0.03em] leading-none text-[clamp(1.2rem,2.5vw,2rem)]"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "transparent",
                        WebkitTextStroke: isLight
                          ? "1.1px rgba(62, 64, 68, 0.65)"
                          : "1.1px rgba(252, 252, 252, 0.72)",
                      }}
                    >
                      {tech.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ml-1.5 ${
                        isLight ? "bg-[#054960]" : "bg-[#7CCCE3]"
                      }`}
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
