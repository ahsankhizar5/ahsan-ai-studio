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
        // Matches the dark monochrome architectural sky edge of ExperienceSection so rounded corners stay crisp
        background: isLight ? "#1A1D21" : "#111316",
      }}
    >
      {/* Folioblox-Inspired Docked Single-Row Strip with Smoothly Rounded Bottom Corners */}
      <div
        className={`relative z-10 w-full rounded-b-[28px] sm:rounded-b-[38px] border-t border-b transition-all duration-700 ${
          isLight
            ? "bg-[#F3F6F8] border-t-[#3E4044]/10 border-b-[#054960]/15 text-[#1A1D21] shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
            : "bg-[#15181C] border-t-[#FCFCFC]/8 border-b-[#FCFCFC]/10 text-[#FCFCFC] shadow-[0_18px_44px_rgba(5,30,42,0.14)]"
        } ${revealed ? "opacity-100" : "opacity-0"}`}
      >
        <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10">
          {/* Fixed Left Editorial Caption (Matches Folioblox Left Label) */}
          <div className="shrink-0 flex flex-col">
            <span
              className={`text-[11.5px] sm:text-[12px] font-medium leading-[1.4] tracking-[0.01em] ${
                isLight ? "text-[#3E4044]/80" : "text-[#9CA7B2]"
              }`}
            >
              Core Production Stack
              <br />
              Shipped in Live Systems
            </span>
          </div>

          {/* Continuous Smooth Single-Row Icon + Wordmark Strip */}
          <div className="stack-marquee-window stack-marquee-mask flex-1 min-w-0 w-full overflow-hidden py-1">
            <div className="stack-marquee-track-forward items-center gap-9 sm:gap-12">
              {[...STACK_ITEMS, ...STACK_ITEMS].map((tech, idx) => (
                <div
                  key={`st-${tech.name}-${idx}`}
                  className="inline-flex items-center gap-2.5 shrink-0 select-none group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tech.icon}
                    alt=""
                    width={20}
                    height={20}
                    className={`w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] object-contain transition-opacity duration-200 ${
                      isLight
                        ? "opacity-80 group-hover:opacity-100"
                        : "invert brightness-100 opacity-85 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 ${
                      isLight
                        ? "text-[#1A1D21]/90 group-hover:text-[#054960]"
                        : "text-[#FCFCFC]/92 group-hover:text-[#7DD3FC]"
                    }`}
                  >
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
