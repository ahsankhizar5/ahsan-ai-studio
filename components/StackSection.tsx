"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

const STACK_ITEMS = [
  { name: "Python", icon: "/tech/python.svg" },
  { name: "PyTorch", icon: "/tech/pytorch.svg" },
  { name: "FastAPI", icon: "/tech/fastapi.svg" },
  { name: "PostgreSQL", icon: "/tech/postgresql.svg" },
  { name: "Docker", icon: "/tech/docker.svg" },
  { name: "Next.js", icon: "/tech/nextdotjs.svg" },
  { name: "TypeScript", icon: "/tech/typescript.svg" },
  { name: "React", icon: "/tech/react.svg" },
  { name: "Scikit-learn", icon: "/tech/scikitlearn.svg" },
  { name: "Pandas", icon: "/tech/pandas.svg" },
  { name: "Gemini", icon: "/tech/googlegemini.svg" },
  { name: "Notion API", icon: "/tech/notion.svg" },
  { name: "Streamlit", icon: "/tech/streamlit.svg" },
  { name: "Vite", icon: "/tech/vite.svg" },
  { name: "Git", icon: "/tech/git.svg" },
  { name: "GitHub", icon: "/tech/github.svg" },
] as const;

export function StackSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [revealed, setRevealed] = useState(false);
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement | null>(null);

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

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-label="Core production stack"
      className="relative w-full transition-colors duration-300"
      style={{
        // Matches ExperienceSection's top dark monochrome skyscraper edge so rounded corners look razor-clean
        background: isLight ? "#1A1D21" : "#111316",
      }}
    >
      {/* Distinct Freezing Blue Architectural Docked Band (Breaks cleanly from Selected Systems' dark charcoal) */}
      <div
        className={`relative z-10 w-full rounded-b-[28px] sm:rounded-b-[38px] border-t border-b transition-all duration-700 overflow-hidden ${
          isLight
            ? "border-t-[#054960]/20 border-b-[#7DD3FC]/25 text-[#FCFCFC] shadow-[0_22px_48px_rgba(0,0,0,0.28)]"
            : "border-t-[#7DD3FC]/24 border-b-[#7DD3FC]/24 text-[#FCFCFC] shadow-[0_24px_56px_rgba(0,0,0,0.36)]"
        } ${revealed ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "linear-gradient(125deg, #054960 0%, #075B78 52%, #053A4E 100%)",
        }}
      >
        {/* Subtle Luminous Glacier Cyan Sheen Across the Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[220px] rounded-full blur-3xl opacity-45"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.42) 0%, rgba(5, 73, 96, 0) 74%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 flex flex-col gap-7 sm:gap-9">
          {/* Stronger Visible Section Heading Row */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-[#7DD3FC]">
                03 &middot; STACK &amp; RUNTIME
              </span>
              <h2
                className="uppercase leading-[0.9] tracking-[0.015em] text-[clamp(1.75rem,3.6vw,2.75rem)] text-[#FCFCFC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                CORE PRODUCTION STACK
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCFCFC]/12 border border-[#FCFCFC]/24 backdrop-blur-md font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#E0F7FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              16 SHIPPED TOOLS
            </span>
          </div>

          {/* Folioblox-Style Single-Row Left Caption + Continuous Smooth Icon Marquee */}
          <div className="pt-5 sm:pt-6 border-t border-[#FCFCFC]/18 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10">
            <div className="shrink-0">
              <span className="block text-[12px] sm:text-[13px] font-medium leading-[1.45] text-[#CBEAF5]">
                Battle-tested across
                <br />
                all 18 live repositories
              </span>
            </div>

            <div className="stack-marquee-window stack-marquee-mask flex-1 min-w-0 w-full overflow-hidden py-1.5">
              <div className="stack-marquee-track-forward items-center gap-10 sm:gap-14">
                {[...STACK_ITEMS, ...STACK_ITEMS].map((tech, idx) => (
                  <div
                    key={`st-${tech.name}-${idx}`}
                    className="inline-flex items-center gap-3 shrink-0 select-none group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain invert brightness-100 opacity-95 group-hover:opacity-100 transition-opacity duration-200"
                    />
                    <span className="text-[16px] sm:text-[18px] font-bold tracking-[-0.015em] text-[#FCFCFC] group-hover:text-[#7DD3FC] whitespace-nowrap transition-colors duration-200">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
