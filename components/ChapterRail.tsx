"use client";

import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

interface ChapterItem {
  id: string;
  num: string;
  label: string;
  previewImage: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: "top", num: "01", label: "Hero", previewImage: "/images/rail-hero.jpg" },
  { id: "discovery", num: "02", label: "Systems", previewImage: "/images/rail-systems.jpg" },
  { id: "stack", num: "03", label: "Stack", previewImage: "/images/rail-stack.jpg" },
  { id: "experience", num: "04", label: "Experience", previewImage: "/images/rail-experience.jpg" },
  { id: "workflow", num: "05", label: "Workflow", previewImage: "/images/rail-workflow.jpg" },
  { id: "recognition", num: "06", label: "Honors", previewImage: "/images/rail-honors.jpg" },
  { id: "footer", num: "07", label: "Contact", previewImage: "/images/rail-contact.jpg" },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>("top");
  const [hoveredChapter, setHoveredChapter] = useState<ChapterItem | null>(null);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const isLight = theme === "light";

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
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 900;
      setVisible(y > vh * 0.55);

      let current = "top";
      for (const ch of CHAPTERS) {
        if (ch.id === "top") continue;
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (y + vh * 0.42 >= top) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpTo = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: id === "stack" ? "center" : "start",
      });
    }
  };

  // Bright surfaces: Experience in Dark Mode (Ghost White #FCFCFC), or Light Mode sections except Stack/Experience/Footer
  const onBrightSurface = isLight
    ? activeId !== "footer" && activeId !== "experience" && activeId !== "stack"
    : activeId === "experience";

  return (
    <nav
      aria-label="Page chapters"
      onMouseLeave={() => setHoveredChapter(null)}
      className={`group/rail hidden xl:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-x-0 pointer-events-auto"
          : "opacity-0 translate-x-4 pointer-events-none"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-[144px] top-1/2 -translate-y-1/2 w-[204px] aspect-[16/10] rounded-2xl overflow-hidden border shadow-[0_22px_48px_rgba(0,0,0,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] ${
          onBrightSurface
            ? "border-[#054960]/25 bg-[#FCFCFC]/92"
            : "border-[#FCFCFC]/28 bg-[#1A1E24]/92"
        } ${
          hoveredChapter
            ? "opacity-100 translate-x-0 scale-100"
            : "opacity-0 translate-x-3 scale-90"
        }`}
      >
        {hoveredChapter && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hoveredChapter.previewImage}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-[#141619]/85 via-[#141619]/30 to-transparent flex items-center justify-between">
              <span className="font-mono text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#FCFCFC]">
                {hoveredChapter.num} &middot; {hoveredChapter.label}
              </span>
            </div>
          </>
        )}
      </div>

      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;

        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id)}
            onMouseEnter={() => setHoveredChapter(ch)}
            aria-current={isActive ? "true" : undefined}
            className="group flex items-center gap-2 py-0.5 cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#054960]"
          >
            <span
              className={`font-mono text-[8.5px] tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full backdrop-blur-xl transition-all duration-200 opacity-0 translate-x-1 pointer-events-none group-hover/rail:opacity-100 group-hover/rail:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 ${
                isActive
                  ? onBrightSurface
                    ? "bg-[#FCFCFC]/82 text-[#054960] font-bold border border-[#054960]/25"
                    : "bg-[#054960]/82 text-[#FCFCFC] font-bold border border-[#8AD4EA]/35"
                  : onBrightSurface
                  ? "bg-[#FCFCFC]/76 text-[#3E4044] border border-[#3E4044]/14 group-hover:text-[#054960]"
                  : "bg-[#1B1D20]/76 text-[#B4B9C2] border border-[#FCFCFC]/14 group-hover:text-[#FCFCFC]"
              }`}
            >
              {ch.num} {ch.label}
            </span>
            <span
              className={`block h-[1.5px] transition-all duration-300 ${
                isActive
                  ? onBrightSurface
                    ? "w-4 bg-[#054960]"
                    : "w-4 bg-[#5BB8D4]"
                  : onBrightSurface
                  ? "w-2 bg-[#3E4044]/35 group-hover:w-3.5 group-hover:bg-[#054960]"
                  : "w-2 bg-[#FCFCFC]/35 group-hover:w-3.5 group-hover:bg-[#FCFCFC]/85"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
