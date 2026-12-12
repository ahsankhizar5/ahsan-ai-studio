"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

// Voyager timed organic liquid-cloud stamp pool: compact crisp cloud, holds open, then closes FIFO
const STAMP_POOL_SIZE = 56;
const STAMP_RADIUS = 78;
const STAMP_SPACING_PX = 20;
const STAMP_GROW_MS = 130;
const STAMP_HOLD_MS = 2600;
const STAMP_CLOSE_MS = 800;
const STAMP_TOTAL_MS = STAMP_GROW_MS + STAMP_HOLD_MS + STAMP_CLOSE_MS;

const LIVE_SYSTEMS = [
  {
    index: "01",
    name: "VeriVox",
    metric: "0.497% EER",
    href: "https://verivox-ai.vercel.app",
    image: "/images/thumb-verivox.jpg",
    alt: "VeriVox voice security studio hardware",
  },
  {
    index: "02",
    name: "DocuSync",
    metric: "24/24 Tests",
    href: "https://docusynctech.vercel.app",
    image: "/images/thumb-docusync.jpg",
    alt: "DocuSync engineering pipeline studio monolith",
  },
  {
    index: "03",
    name: "Karobar Saathi",
    metric: "Urdu Ledger",
    href: "https://ahsankhizar5.github.io/karobar-saathi",
    image: "/images/thumb-karobar.jpg",
    alt: "Karobar Saathi voice ledger fintech studio slab",
  },
  {
    index: "04",
    name: "PIGEON",
    metric: "Geo Vision",
    href: "https://ahsankhizar5.github.io/PIGEON_Reproduction/",
    image: "/images/thumb-pigeon.jpg",
    alt: "PIGEON planetary geolocation optical lens",
  },
] as const;

interface CloudStamp {
  x: number;
  y: number;
  createdAt: number;
  maxR: number;
  active: boolean;
}

export function HeroSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const isLight = theme === "light";

  const openGlobalNav = useCallback(() => {
    window.dispatchEvent(new CustomEvent("toggle-site-nav"));
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ahsan-theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("ahsan-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const heroRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCopyColumnRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const leadCircleRef = useRef<SVGCircleElement | null>(null);

  const stampsRef = useRef<CloudStamp[]>(
    Array.from({ length: STAMP_POOL_SIZE }, () => ({
      x: 0,
      y: 0,
      createdAt: -99999,
      maxR: STAMP_RADIUS,
      active: false,
    }))
  );
  const writeCursorRef = useRef(0);
  const lastStampPosRef = useRef<{ x: number; y: number } | null>(null);
  const pointerRef = useRef({ tx: -9999, ty: -9999, cx: -9999, cy: -9999, active: false, leadR: 0 });
  const rafIdRef = useRef<number | null>(null);

  const runLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = (now: number) => {
      const ptr = pointerRef.current;
      const stamps = stampsRef.current;
      let anyAlive = false;

      // 1. Smoothly move the Voyager ring cursor + lead liquid circle
      if (ptr.active) {
        anyAlive = true;
        ptr.cx += (ptr.tx - ptr.cx) * 0.28;
        ptr.cy += (ptr.ty - ptr.cy) * 0.28;
        ptr.leadR += (STAMP_RADIUS * 0.92 - ptr.leadR) * 0.2;
      } else if (ptr.leadR > 0.4) {
        anyAlive = true;
        ptr.leadR *= 0.86;
      } else {
        ptr.leadR = 0;
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ptr.cx.toFixed(1)}px, ${ptr.cy.toFixed(1)}px, 0px)`;
      }
      if (leadCircleRef.current) {
        leadCircleRef.current.setAttribute("cx", ptr.cx.toFixed(1));
        leadCircleRef.current.setAttribute("cy", ptr.cy.toFixed(1));
        leadCircleRef.current.setAttribute("r", ptr.leadR.toFixed(1));
      }

      // 2. Update timed Voyager liquid cloud stamps (grow -> hold open -> close smoothly FIFO)
      for (let i = 0; i < STAMP_POOL_SIZE; i++) {
        const s = stamps[i];
        const el = circleRefs.current[i];
        if (!s.active || !el) continue;

        const age = Math.max(0, now - s.createdAt);
        if (age >= STAMP_TOTAL_MS) {
          s.active = false;
          el.setAttribute("r", "0");
          continue;
        }

        anyAlive = true;
        let radius = s.maxR;
        if (age < STAMP_GROW_MS) {
          const p = Math.min(1, Math.max(0, age / STAMP_GROW_MS));
          const eased = 1 - Math.pow(1 - p, 3);
          radius = s.maxR * eased;
        } else if (age > STAMP_GROW_MS + STAMP_HOLD_MS) {
          const p = Math.min(1, Math.max(0, (age - STAMP_GROW_MS - STAMP_HOLD_MS) / STAMP_CLOSE_MS));
          const eased = 1 - p * p;
          radius = s.maxR * eased;
        }

        el.setAttribute("cx", s.x.toFixed(1));
        el.setAttribute("cy", s.y.toFixed(1));
        el.setAttribute("r", Math.max(0, radius).toFixed(1));
      }

      if (anyAlive) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  // Smooth GPU scroll-out depth choreography bridging Hero into StorySection
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const vh = window.innerHeight || 900;
        const p = Math.max(0, Math.min(1, window.scrollY / vh));
        if (heroBgLayerRef.current) {
          heroBgLayerRef.current.style.transform = `translate3d(0px, ${(p * 42).toFixed(1)}px, 0px) scale(${(1 + p * 0.05).toFixed(4)})`;
        }
        if (heroCopyColumnRef.current) {
          heroCopyColumnRef.current.style.transform = `translate3d(0px, ${(-p * 34).toFixed(1)}px, 0px)`;
          heroCopyColumnRef.current.style.opacity = `${Math.max(0.15, 1 - p * 0.95).toFixed(3)}`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  const pushStamp = useCallback((x: number, y: number, now: number) => {
    const idx = writeCursorRef.current % STAMP_POOL_SIZE;
    writeCursorRef.current += 1;
    // Slight organic variation in radius so merged cloud silhouette feels natural like Voyager GIF
    const variance = ((idx * 13) % 16) - 8;
    stampsRef.current[idx] = {
      x,
      y,
      createdAt: now,
      maxR: STAMP_RADIUS + variance,
      active: true,
    };
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const section = heroRef.current;
      if (!section) return;

      // Guard interactive zones (nav header, 4 project cards, social links, buttons)
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest("header, #live-systems, aside, a, button")) {
        pointerRef.current.active = false;
        lastStampPosRef.current = null;
        if (cursorRingRef.current) {
          cursorRingRef.current.style.opacity = "0";
        }
        runLoop();
        return;
      }

      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const now = performance.now();

      const ptr = pointerRef.current;
      if (!ptr.active) {
        ptr.cx = x;
        ptr.cy = y;
      }
      ptr.tx = x;
      ptr.ty = y;
      ptr.active = true;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.opacity = "1";
      }

      const prev = lastStampPosRef.current;
      if (!prev) {
        pushStamp(x, y, now);
        lastStampPosRef.current = { x, y };
      } else {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= STAMP_SPACING_PX) {
          const steps = Math.min(8, Math.floor(dist / STAMP_SPACING_PX));
          for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            pushStamp(prev.x + dx * t, prev.y + dy * t, now);
          }
          lastStampPosRef.current = { x, y };
        }
      }

      runLoop();
    },
    [pushStamp, runLoop]
  );

  const handleMouseLeave = useCallback(() => {
    pointerRef.current.active = false;
    lastStampPosRef.current = null;
    if (cursorRingRef.current) {
      cursorRingRef.current.style.opacity = "0";
    }
    runLoop();
  }, [runLoop]);

  // Mobile-native non-blocking tap bloom: tapping open hero canvas reveals the liquid cloud for 2.6s without hijacking scroll
  const handleTouchStart = useCallback(
    (event: React.TouchEvent<HTMLElement>) => {
      const section = heroRef.current;
      if (!section || event.touches.length === 0) return;
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest("header, #live-systems, aside, a, button")) return;

      const touch = event.touches[0];
      const rect = section.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      const now = performance.now();

      pushStamp(x, y, now);
      pushStamp(x + 26, y - 16, now + 35);
      pushStamp(x - 24, y + 18, now + 70);
      runLoop();
    },
    [pushStamp, runLoop]
  );

  const baseImageSrc = isLight ? "/images/BG_IMAGE_2.jpg" : "/images/BG_IMAGE_1.jpg";
  const revealImageSrc = isLight ? "/images/BG_IMAGE_1.jpg" : "/images/BG_IMAGE_2.jpg";

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      className={`relative isolate min-h-[calc(100svh-1.25rem)] sm:min-h-[calc(100svh-1.75rem)] lg:min-h-[calc(100svh-2rem)] w-full rounded-[22px] sm:rounded-[30px] overflow-hidden flex flex-col justify-between transition-colors duration-300 ring-1 ${
        isLight
          ? "bg-[#FCFCFC] text-[#3E4044] ring-[#3E4044]/15"
          : "bg-[#054960] text-[#FCFCFC] ring-[#FCFCFC]/14"
      }`}
    >
      {/* Hidden SVG defining the crisp Voyager organic liquid-cloud mask (Zero blur haze, zero random ambient dots) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
        style={{ zIndex: -1 }}
      >
        <defs>
          <filter
            id="hero-voyager-goo"
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 34 -13"
              result="crispGoo"
            />
          </filter>

          <mask id="hero-voyager-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="black" />
            <g filter="url(#hero-voyager-goo)" fill="white">
              <circle ref={leadCircleRef} cx="0" cy="0" r="0" />
              {Array.from({ length: STAMP_POOL_SIZE }).map((_, idx) => (
                <circle
                  key={idx}
                  ref={(el) => {
                    circleRefs.current[idx] = el;
                  }}
                  cx="0"
                  cy="0"
                  r="0"
                />
              ))}
            </g>
          </mask>
        </defs>
      </svg>

      {/* =================================================================== */}
      {/* WORLD A: RESTING HERO (Base Image + Watermark + Primary Headline)   */}
      {/* =================================================================== */}
      <div
        ref={heroBgLayerRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={baseImageSrc} alt="" draggable={false} className="hero-bg-img" />
        {/* Freezing Blue / Ghost White optical glaze matching the split/ reference atmosphere */}
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(108deg, rgba(252,252,252,0.92) 0%, rgba(252,252,252,0.6) 48%, rgba(252,252,252,0.08) 78%)"
              : "linear-gradient(108deg, rgba(5,73,96,0.74) 0%, rgba(5,73,96,0.42) 48%, rgba(16,24,28,0.12) 78%)",
          }}
        />
        {/* Subtle mobile/tablet bottom-left legibility veil so copy stays razor sharp over the eye */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(252,252,252,0.52) 0%, rgba(252,252,252,0.34) 45%, rgba(252,252,252,0.86) 100%)"
              : "linear-gradient(180deg, rgba(5,45,60,0.45) 0%, rgba(10,18,24,0.32) 45%, rgba(12,18,22,0.88) 100%)",
          }}
        />
      </div>

      {/* Resting Full-bleed hollow outlined background watermark */}
      <div
        aria-hidden="true"
        className="hero-watermark-layer pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-[2]"
      >
        <span
          className={`${
            isLight ? "hero-watermark-outline-light" : "hero-watermark-outline"
          } uppercase whitespace-nowrap leading-none tracking-[0.04em] text-[31vw] sm:text-[28.5vw] lg:text-[26.5vw] translate-y-[-14%]`}
        >
          AHSAN
        </span>
      </div>

      {/* =================================================================== */}
      {/* WORLD B: VOYAGER LIQUID-CLOUD REVEAL LAYER (Background + Hidden Copy) */}
      {/* Slices cleanly over World A inside the crisp timed liquid ink cloud! */}
      {/* =================================================================== */}
      <div
        aria-hidden="true"
        className={`hero-voyager-reveal-layer z-[15] flex flex-col justify-between ${
          isLight ? "bg-[#054960] text-[#FCFCFC]" : "bg-[#FCFCFC] text-[#3E4044]"
        }`}
      >
        {/* Inverted Full-Bleed Eye Background inside the liquid cloud */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={revealImageSrc} alt="" draggable={false} className="hero-bg-img" />

        {/* Inverted Watermark inside the liquid cloud */}
        <div className="hero-watermark-layer absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            className={`${
              isLight ? "hero-watermark-outline" : "hero-watermark-outline-light"
            } uppercase whitespace-nowrap leading-none tracking-[0.04em] text-[31vw] sm:text-[28.5vw] lg:text-[26.5vw] translate-y-[-14%]`}
          >
            AHSAN
          </span>
        </div>

        {/* Hidden Voyager Story Revealed Cleanly Under the Scratched Liquid Cloud */}
        <div className="relative z-10 flex-1 flex items-center w-full px-6 sm:px-10 lg:px-14 pb-24">
          <div className="w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:col-start-2 flex flex-col items-start">
              <p
                className={`text-[10.5px] sm:text-[11.5px] font-mono font-semibold tracking-[0.2em] uppercase mb-2.5 ${
                  isLight ? "text-[#7CCCE3]" : "text-[#054960]"
                }`}
              >
                BEHIND THE SYSTEMS &middot; 18 AUDITED REPOS
              </p>

              <p
                className={`font-bold tracking-[-0.02em] leading-[1.08] text-[clamp(1.85rem,3.6vw,3rem)] ${
                  isLight ? "text-[#FCFCFC]" : "text-[#26282C]"
                }`}
              >
                Built to ship, not just demo.
              </p>

              <p
                className={`mt-3.5 text-[13px] sm:text-[14.5px] leading-[1.68] max-w-[470px] ${
                  isLight ? "text-[#E6EDF0] font-normal" : "text-[#3E4044] font-medium"
                }`}
              >
                VeriVox catches AI voice clones at 0.497% EER live. DocuSync turns
                merged GitHub PRs into human-approved Notion updates with 24/24
                passing tests. FastAPI, PyTorch, Docker, and automated verification.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Voyager Ring + Inner Dot Cursor (Matches Reference GIF) */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className={`hero-voyager-cursor hidden md:flex z-[25] border ${
          isLight ? "border-[#F5F0E8]/85" : "border-[#0A0A0C]/80"
        }`}
        style={{ opacity: 0 }}
      >
        <span
          className={`hero-voyager-cursor-dot ${
            isLight ? "bg-[#F5F0E8]" : "bg-[#0A0A0C]"
          }`}
        />
      </div>

      {/* Top Navigation: Left 2-line menu, Center brand label, Right Light/Dark toggle + OPEN TO ROLES */}
      <header className="relative z-40 w-full px-4 sm:px-10 lg:px-14 pt-5 sm:pt-8 lg:pt-9 pb-3 sm:pb-4 flex items-center justify-between gap-2 lg:grid lg:grid-cols-3">
        <div className="shrink-0 lg:justify-self-start">
          <button
            type="button"
            onClick={openGlobalNav}
            aria-controls="site-nav-drawer"
            aria-label="Open navigation menu"
            className={`group p-2 -ml-2 inline-flex flex-col justify-center gap-[6px] cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 ${
              isLight ? "focus-visible:outline-[#0A0A0C]" : "focus-visible:outline-[#F5F0E8]"
            }`}
          >
            <span
              className={`block h-[1.5px] w-5 sm:w-6 transition-all duration-200 ease-out group-hover:w-7 ${
                isLight ? "bg-[#0A0A0C]" : "bg-[#F5F0E8]"
              }`}
            />
            <span
              className={`block h-[1.5px] w-3.5 sm:w-4 group-hover:w-6 transition-all duration-200 ease-out ${
                isLight ? "bg-[#0A0A0C]" : "bg-[#F5F0E8]"
              }`}
            />
          </button>
        </div>

        <div className="min-w-0 lg:justify-self-center text-left sm:text-center">
          <Link
            href="/"
            className={`inline-block text-[10.5px] sm:text-[13px] lg:text-[13.5px] font-extrabold tracking-[0.14em] sm:tracking-[0.22em] lg:tracking-[0.24em] uppercase hover:opacity-75 transition-opacity duration-150 whitespace-nowrap focus-visible:outline-1 focus-visible:outline-offset-4 ${
              isLight
                ? "text-[#050507] drop-shadow-[0_1px_10px_rgba(245,240,232,0.9)] focus-visible:outline-[#0A0A0C]"
                : "text-[#FFFFFF] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] focus-visible:outline-[#F5F0E8]"
            }`}
          >
            AHSAN KHIZAR
          </Link>
        </div>

        <div className="shrink-0 lg:justify-self-end flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isLight}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            data-testid="theme-toggle"
            className={`inline-flex items-center gap-2 px-2 sm:px-3.5 py-1.5 sm:py-2 border rounded-full text-[9px] sm:text-[9.5px] font-mono font-semibold tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 ${
              isLight
                ? "border-[#3E4044]/25 bg-[#FCFCFC]/85 text-[#3E4044] hover:bg-[#3E4044] hover:text-[#FCFCFC] focus-visible:outline-[#3E4044]"
                : "border-[#FCFCFC]/28 bg-[#054960]/45 backdrop-blur-sm text-[#FCFCFC] hover:border-[#FCFCFC] hover:bg-[#FCFCFC]/15 focus-visible:outline-[#FCFCFC]"
            }`}
          >
            {isLight ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
            <span className="hidden sm:inline">{isLight ? "DARK" : "LIGHT"}</span>
          </button>

          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("footer")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full border text-[8.5px] sm:text-[9.5px] font-mono font-bold tracking-[0.12em] sm:tracking-[0.18em] uppercase transition-colors duration-150 whitespace-nowrap focus-visible:outline-1 focus-visible:outline-offset-4 ${
              isLight
                ? "border-[#054960] bg-[#054960] text-[#FCFCFC] hover:bg-[#3E4044] hover:border-[#3E4044] focus-visible:outline-[#054960]"
                : "border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] hover:bg-[#054960] hover:text-[#FCFCFC] hover:border-[#6CC3DC] focus-visible:outline-[#FCFCFC]"
            }`}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4BA8C7]" aria-hidden="true" />
            <span>
              <span className="hidden min-[400px]:inline">OPEN TO </span>ROLES
            </span>
          </a>
        </div>
      </header>

      {/* Mid-Left Vertical Progress Indicator Rail (Desktop lg+ so it never crowds tablet copy) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex flex-col items-center gap-2.5 absolute left-6 sm:left-10 lg:left-14 top-1/2 -translate-y-1/2 z-20"
      >
        <span className={`block w-3 h-[1.5px] ${isLight ? "bg-[#054960]" : "bg-[#6CC3DC]"}`} />
        <span className={`block w-1.5 h-[1px] ${isLight ? "bg-[#3E4044]/35" : "bg-[#FCFCFC]/35"}`} />
        <span className={`block w-1.5 h-[1px] ${isLight ? "bg-[#3E4044]/35" : "bg-[#FCFCFC]/35"}`} />
        <span className={`block w-1.5 h-[1px] ${isLight ? "bg-[#3E4044]/35" : "bg-[#FCFCFC]/35"}`} />
      </div>

      {/* Mid-Right Vertical Social Links Rail */}
      <aside
        aria-label="External Profiles"
        className="hidden md:flex flex-col items-center gap-5 absolute right-6 sm:right-10 lg:right-14 top-1/2 -translate-y-1/2 z-30"
      >
        <a
          href="https://github.com/ahsankhizar5"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={`transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-offset-4 ${
            isLight
              ? "text-[#0A0A0C]/75 hover:text-[#0A0A0C] focus-visible:outline-[#0A0A0C]"
              : "text-[#F5F0E8]/80 hover:text-[#F5F0E8] focus-visible:outline-[#F5F0E8]"
          }`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/ahsankhizar/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={`transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-offset-4 ${
            isLight
              ? "text-[#0A0A0C]/75 hover:text-[#0A0A0C] focus-visible:outline-[#0A0A0C]"
              : "text-[#F5F0E8]/80 hover:text-[#F5F0E8] focus-visible:outline-[#F5F0E8]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
          </svg>
        </a>
        <a
          href="https://x.com/ahsanbuildsai"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X / Twitter"
          className={`transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-offset-4 ${
            isLight
              ? "text-[#0A0A0C]/75 hover:text-[#0A0A0C] focus-visible:outline-[#0A0A0C]"
              : "text-[#F5F0E8]/80 hover:text-[#F5F0E8] focus-visible:outline-[#F5F0E8]"
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a
          href="https://www.instagram.com/ahsanbuilds.ai/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={`transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-offset-4 ${
            isLight
              ? "text-[#0A0A0C]/75 hover:text-[#0A0A0C] focus-visible:outline-[#0A0A0C]"
              : "text-[#F5F0E8]/80 hover:text-[#F5F0E8] focus-visible:outline-[#F5F0E8]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </a>
      </aside>

      {/* Main Middle Composition (World A: Sits at z-10 cleanly beneath World B's liquid reveal cloud!) */}
      <div
        ref={heroCopyColumnRef}
        className="relative z-10 flex-1 flex items-center w-full px-6 sm:px-10 lg:px-14 py-8 md:py-0 will-change-transform"
      >
        <div className="w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 lg:col-start-2 flex flex-col items-start">
            <h1
              className={`${
                isLight ? "hero-wordmark-light" : "hero-wordmark-dark"
              } uppercase leading-[0.88] tracking-[0.03em] text-[clamp(4.25rem,13.5vw,9.75rem)] select-none`}
            >
              AHSAN
            </h1>

            <p
              className={`mt-4 sm:mt-5 text-[12.5px] sm:text-[14px] font-extrabold tracking-[0.22em] uppercase transition-colors duration-200 ${
                isLight
                  ? "text-[#054960]"
                  : "text-[#8AD4EA] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
              }`}
            >
              AI BACKENDS THAT DON&apos;T BREAK
            </p>

            <p
              className={`mt-2 text-[14px] sm:text-[15.5px] leading-[1.6] tracking-[0.015em] max-w-[540px] transition-colors duration-200 ${
                isLight
                  ? "text-[#3E4044] font-medium"
                  : "text-[#FCFCFC] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]"
              }`}
            >
              Production Python and AI systems with human review gates.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Area (z-20) */}
      <footer
        className={`relative z-20 w-full px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 lg:pb-9 pt-6 bg-gradient-to-t transition-colors duration-300 ${
          isLight
            ? "from-[#FCFCFC] via-[#FCFCFC]/80 to-transparent"
            : "from-[#0C1216] via-[#0C1216]/75 to-transparent"
        }`}
      >
        <div className="w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-6">
          {/* Bottom-Left Minimal Down Arrow */}
          <div className="hidden lg:flex lg:col-span-1 items-end pb-1">
            <a
              href="#live-systems"
              aria-label="Jump to live systems"
              className={`transition-colors duration-150 ${
                isLight
                  ? "text-[#0A0A0C]/75 hover:text-[#0A0A0C]"
                  : "text-[#F5F0E8]/75 hover:text-[#F5F0E8]"
              }`}
            >
              <svg width="14" height="26" viewBox="0 0 14 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M7 1V26M7 26L2.5 21.5M7 26L11.5 21.5" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </a>
          </div>

          {/* 4 Live Systems: Tight Congested Row of Compact Vertical Portrait Cards */}
          <div
            id="live-systems"
            className="lg:col-span-6 lg:col-start-2 max-w-[460px] w-full flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-[10px] font-semibold tracking-[0.2em] uppercase ${
                  isLight ? "text-[#054960]" : "text-[#8AD4EA]"
                }`}
              >
                LIVE SYSTEMS
              </span>
              <span
                className={`font-mono text-[9px] tracking-[0.16em] uppercase ${
                  isLight ? "text-[#3E4044]/70" : "text-[#B0BEC5]"
                }`}
              >
                04 SHIPPED
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-2">
              {LIVE_SYSTEMS.map((sys) => {
                const accent = isLight ? "#054960" : "#6CC3DC";
                const border = isLight
                  ? "rgba(62, 64, 68, 0.24)"
                  : "rgba(108, 195, 220, 0.34)";
                return (
                  <a
                    key={sys.index}
                    href={sys.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hero-strip-card group flex flex-col gap-1.5 focus-visible:outline-1 focus-visible:outline-offset-4 ${
                      isLight ? "focus-visible:outline-[#054960]" : "focus-visible:outline-[#FCFCFC]"
                    }`}
                  >
                    <div
                      className="hero-strip-frame aspect-[16/10] sm:aspect-[3/4] w-full rounded-md sm:rounded-sm"
                      style={{
                        border: `1px solid ${border}`,
                        boxShadow: isLight
                          ? "0 8px 18px rgba(62, 64, 68, 0.12)"
                          : "0 8px 18px rgba(0, 0, 0, 0.45)",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sys.image}
                        alt={sys.alt}
                        className="hero-strip-img"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5 font-mono uppercase leading-tight">
                      <span
                        className={`inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.08em] truncate ${
                          isLight ? "text-[#3E4044]" : "text-[#FCFCFC]"
                        }`}
                      >
                        <span
                          className="hero-dot"
                          style={{
                            backgroundColor: accent,
                          }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{sys.name}</span>
                      </span>
                      <span
                        className="text-[8px] font-semibold tracking-[0.08em] pl-2.5 truncate"
                        style={{ color: accent }}
                      >
                        {sys.metric}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right-Side Circular Editorial Resume Stamp (Distinct Warm Amber-Gold Accent) */}
          <div className="lg:col-span-4 lg:col-start-9 flex items-end justify-end pt-2 lg:pt-0 lg:pb-1 lg:pr-6">
            <a
              href="/Ahsan-Khizar-CV.pdf"
              download="Ahsan-Khizar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Ahsan Khizar CV PDF"
              className={`group relative inline-flex items-center justify-center w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] lg:w-[108px] lg:h-[108px] rounded-full transition-all duration-300 ease-out hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                isLight
                  ? "bg-[#F59E0B] text-[#0B1720] shadow-[0_14px_34px_rgba(245,158,11,0.38)] hover:bg-[#D97706] hover:text-[#FCFCFC] focus-visible:outline-[#054960]"
                  : "bg-[#FBBF24] text-[#091319] shadow-[0_14px_40px_rgba(251,191,36,0.34)] hover:bg-[#FDE68A] focus-visible:outline-[#FDE68A]"
              }`}
            >
              {/* Rotating Circular Editorial Ring Text */}
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full p-1 animate-[spin_18s_linear_infinite]"
              >
                <defs>
                  <path
                    id="hero-cv-circle-path"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="8.4"
                  fontWeight="800"
                  letterSpacing="2.8"
                  className="font-mono uppercase"
                >
                  <textPath href="#hero-cv-circle-path" startOffset="0%">
                    DOWNLOAD CV &bull; RESUME PDF &bull; 2026 &bull;
                  </textPath>
                </text>
              </svg>

              {/* Center Core Badge with Crisp Download Arrow */}
              <span
                className={`relative z-10 flex flex-col items-center justify-center w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-full border transition-colors duration-200 ${
                  isLight
                    ? "border-[#0B1720]/20 bg-[#0B1720]/10 group-hover:border-[#FCFCFC]/35 group-hover:bg-[#0B1720]/20"
                    : "border-[#091319]/18 bg-[#091319]/10 group-hover:bg-[#091319]/16"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <path d="M12 4v11" />
                  <polyline points="7 11 12 16 17 11" />
                  <path d="M5 20h14" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
