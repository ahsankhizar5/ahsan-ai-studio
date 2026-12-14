"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SlideToDownloadCV } from "@/components/SlideToDownloadCV";

type ThemeMode = "dark" | "light";
type BrushMode = "scratch" | "erase";

const BRUSH_DIAMETER_PX = 132;
const STROKE_PAUSE_MS = 700;
const IDLE_RESET_MS = 4500;
const IDLE_FADE_MS = 700;
const MIN_STEP_PX = 5;
const MAX_MASK_PATHS = 140;
const MASK_GRID_W = 160;
const MASK_GRID_H = 90;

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

export function HeroSection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [brushMode, setBrushMode] = useState<BrushMode>("scratch");
  const [mounted, setMounted] = useState(false);

  const isLight = theme === "light";

  useEffect(() => {
    setMounted(true);
  }, []);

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
  const revealLayerRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const maskGroupRef = useRef<SVGGElement | null>(null);

  // Persistent offscreen shadow canvas used for instant O(1) hit-testing (revealed vs covered)
  const hitCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const activePathDataRef = useRef<string>("");
  const activeModeRef = useRef<BrushMode>("scratch");
  const lastMoveTimeRef = useRef<number>(0);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  const pointerRef = useRef({ tx: -9999, ty: -9999, cx: -9999, cy: -9999, active: false });
  const rafIdRef = useRef<number | null>(null);

  const ensureHitCanvas = useCallback(() => {
    if (!hitCanvasRef.current && typeof document !== "undefined") {
      const c = document.createElement("canvas");
      c.width = MASK_GRID_W;
      c.height = MASK_GRID_H;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, MASK_GRID_W, MASK_GRID_H);
      }
      hitCanvasRef.current = c;
    }
    return hitCanvasRef.current;
  }, []);

  const sampleRevealed = useCallback(
    (x: number, y: number, rect: DOMRect): boolean => {
      const c = ensureHitCanvas();
      if (!c || rect.width <= 0 || rect.height <= 0) return false;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return false;
      const gx = Math.max(0, Math.min(MASK_GRID_W - 1, Math.round((x / rect.width) * MASK_GRID_W)));
      const gy = Math.max(0, Math.min(MASK_GRID_H - 1, Math.round((y / rect.height) * MASK_GRID_H)));
      const pixel = ctx.getImageData(gx, gy, 1, 1).data;
      return pixel[0] >= 120;
    },
    [ensureHitCanvas]
  );

  const drawHitSegment = useCallback(
    (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      rect: DOMRect,
      mode: BrushMode,
      diameterPx = BRUSH_DIAMETER_PX
    ) => {
      const c = ensureHitCanvas();
      if (!c || rect.width <= 0 || rect.height <= 0) return;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const sx = MASK_GRID_W / rect.width;
      const sy = MASK_GRID_H / rect.height;
      ctx.save();
      ctx.strokeStyle = mode === "scratch" ? "#ffffff" : "#000000";
      ctx.fillStyle = mode === "scratch" ? "#ffffff" : "#000000";
      ctx.lineWidth = Math.max(2, diameterPx * ((sx + sy) * 0.5));
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x0 * sx, y0 * sy);
      ctx.lineTo(x1 * sx, y1 * sy);
      ctx.stroke();
      ctx.restore();
    },
    [ensureHitCanvas]
  );

  const clearRevealCanvas = useCallback(() => {
    const group = maskGroupRef.current;
    if (group) {
      while (group.firstChild) {
        group.removeChild(group.firstChild);
      }
    }
    const c = hitCanvasRef.current;
    if (c) {
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, MASK_GRID_W, MASK_GRID_H);
      }
    }
    activePathRef.current = null;
    activePathDataRef.current = "";
    lastPointRef.current = null;
    activeModeRef.current = "scratch";
    setBrushMode("scratch");
  }, []);

  const scheduleIdleReset = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    if (revealLayerRef.current) {
      revealLayerRef.current.style.transition = "opacity 160ms ease-out";
      revealLayerRef.current.style.opacity = "1";
    }

    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null;
      if (revealLayerRef.current) {
        revealLayerRef.current.style.transition = `opacity ${IDLE_FADE_MS}ms ease-out`;
        revealLayerRef.current.style.opacity = "0";
      }
      clearTimerRef.current = window.setTimeout(() => {
        clearTimerRef.current = null;
        clearRevealCanvas();
        if (revealLayerRef.current) {
          revealLayerRef.current.style.transition = "none";
          revealLayerRef.current.style.opacity = "1";
        }
      }, IDLE_FADE_MS);
    }, IDLE_RESET_MS);
  }, [clearRevealCanvas]);

  const beginStroke = useCallback(
    (x: number, y: number, rect: DOMRect, forcedMode?: BrushMode) => {
      const group = maskGroupRef.current;
      if (!group) return;

      scheduleIdleReset();

      const mode: BrushMode =
        forcedMode ?? (sampleRevealed(x, y, rect) ? "erase" : "scratch");
      activeModeRef.current = mode;
      setBrushMode(mode);

      // Trim oldest strokes if user paints hundreds of passes so SVG compositor stays 60fps
      while (group.childNodes.length >= MAX_MASK_PATHS) {
        group.removeChild(group.firstChild as ChildNode);
      }

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const d = `M ${x.toFixed(1)} ${y.toFixed(1)} L ${(x + 0.1).toFixed(1)} ${(y + 0.1).toFixed(1)}`;
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", mode === "scratch" ? "white" : "black");
      path.setAttribute("stroke-width", String(BRUSH_DIAMETER_PX));
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      group.appendChild(path);

      activePathRef.current = path;
      activePathDataRef.current = d;
      lastPointRef.current = { x, y };
      drawHitSegment(x, y, x + 0.1, y + 0.1, rect, mode);
    },
    [drawHitSegment, sampleRevealed, scheduleIdleReset]
  );

  const runCursorLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      const ptr = pointerRef.current;
      if (!ptr.active) {
        rafIdRef.current = null;
        return;
      }

      ptr.cx += (ptr.tx - ptr.cx) * 0.3;
      ptr.cy += (ptr.ty - ptr.cy) * 0.3;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ptr.cx.toFixed(1)}px, ${ptr.cy.toFixed(1)}px, 0px)`;
      }

      if (Math.hypot(ptr.tx - ptr.cx, ptr.ty - ptr.cy) > 0.25) {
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
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
    };
  }, []);

  // Smooth GPU scroll-out depth choreography bridging Hero into Selected Systems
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

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const section = heroRef.current;
      if (!section) return;

      // Guard interactive zones (nav header, 4 project cards, social links, buttons, CV slider)
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest("header, #live-systems, aside, a, button, [data-cv-slider]")) {
        pointerRef.current.active = false;
        activePathRef.current = null;
        lastPointRef.current = null;
        if (cursorRingRef.current) {
          cursorRingRef.current.style.opacity = "0";
        }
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
      runCursorLoop();

      // Start a fresh stroke after pausing (so pausing over revealed canvas switches cursor cleanly into eraser mode, and pausing over dark canvas switches back to scratch!)
      const paused = now - lastMoveTimeRef.current >= STROKE_PAUSE_MS;
      lastMoveTimeRef.current = now;

      if (!activePathRef.current || !lastPointRef.current || paused) {
        beginStroke(x, y, rect);
        return;
      }

      const prev = lastPointRef.current;
      if (Math.hypot(x - prev.x, y - prev.y) < MIN_STEP_PX) return;

      scheduleIdleReset();
      const nextD = `${activePathDataRef.current} L ${x.toFixed(1)} ${y.toFixed(1)}`;
      activePathDataRef.current = nextD;
      activePathRef.current.setAttribute("d", nextD);
      drawHitSegment(prev.x, prev.y, x, y, rect, activeModeRef.current);
      lastPointRef.current = { x, y };
    },
    [beginStroke, drawHitSegment, runCursorLoop, scheduleIdleReset]
  );

  // Clicking on the open hero canvas instantaneously flips Scratch <-> Erase right where you are
  const handleHeroClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const section = heroRef.current;
      if (!section) return;
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest("header, #live-systems, aside, a, button, [data-cv-slider]")) return;

      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nextMode: BrushMode = activeModeRef.current === "scratch" ? "erase" : "scratch";
      lastMoveTimeRef.current = performance.now();
      beginStroke(x, y, rect, nextMode);
    },
    [beginStroke]
  );

  const handleMouseLeave = useCallback(() => {
    pointerRef.current.active = false;
    activePathRef.current = null;
    lastPointRef.current = null;
    if (cursorRingRef.current) {
      cursorRingRef.current.style.opacity = "0";
    }
  }, []);

  // Mobile-native non-blocking tap toggle: tapping unrevealed space scratches open persistently; tapping revealed space erases it back!
  const handleTouchStart = useCallback(
    (event: React.TouchEvent<HTMLElement>) => {
      const section = heroRef.current;
      if (!section || event.touches.length === 0) return;
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest("header, #live-systems, aside, a, button, [data-cv-slider]")) return;

      const touch = event.touches[0];
      const rect = section.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      beginStroke(x, y, rect);
      // Add subtle organic bloom offset so a single mobile tap reveals a crisp cloud shape
      if (activePathRef.current) {
        const d = `${activePathDataRef.current} L ${(x + 26).toFixed(1)} ${(y - 14).toFixed(1)} L ${(x - 20).toFixed(1)} ${(y + 18).toFixed(1)}`;
        activePathDataRef.current = d;
        activePathRef.current.setAttribute("d", d);
        drawHitSegment(x, y, x + 26, y - 14, rect, activeModeRef.current);
        drawHitSegment(x + 26, y - 14, x - 20, y + 18, rect, activeModeRef.current);
      }
      activePathRef.current = null;
      lastPointRef.current = null;
    },
    [beginStroke, drawHitSegment]
  );

  const baseImageSrc = isLight ? "/images/BG_IMAGE_2.jpg" : "/images/BG_IMAGE_1.jpg";
  const revealImageSrc = isLight ? "/images/BG_IMAGE_1.jpg" : "/images/BG_IMAGE_2.jpg";

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleHeroClick}
      onTouchStart={handleTouchStart}
      className={`relative isolate min-h-[calc(100svh-1.25rem)] sm:min-h-[calc(100svh-1.75rem)] lg:min-h-[calc(100svh-2rem)] w-full rounded-[22px] sm:rounded-[30px] overflow-hidden flex flex-col justify-between transition-colors duration-300 ring-1 ${
        isLight
          ? "bg-[#FCFCFC] text-[#3E4044] ring-[#3E4044]/15"
          : "bg-[#054960] text-[#FCFCFC] ring-[#FCFCFC]/14"
      }`}
    >
      {/* Persistent SVG Scratch & Erase Liquid-Goo Mask (Never Auto-Disappears) */}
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
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 32 -12"
              result="crispGoo"
            />
          </filter>

          <mask id="hero-voyager-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="black" />
            <g ref={maskGroupRef} filter="url(#hero-voyager-goo)" />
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
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(108deg, rgba(252,252,252,0.92) 0%, rgba(252,252,252,0.6) 48%, rgba(252,252,252,0.08) 78%)"
              : "linear-gradient(108deg, rgba(5,73,96,0.74) 0%, rgba(5,73,96,0.42) 48%, rgba(16,24,28,0.12) 78%)",
          }}
        />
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
      {/* WORLD B: PERSISTENT SCRATCH / ERASE REVEAL LAYER (RESETS AFTER 4.5S) */}
      {/* =================================================================== */}
      {mounted && (
      <div
        ref={revealLayerRef}
        aria-hidden="true"
        className={`hero-voyager-reveal-layer z-[15] flex flex-col justify-between ${
          isLight ? "bg-[#054960] text-[#FCFCFC]" : "bg-[#FCFCFC] text-[#3E4044]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={revealImageSrc} alt="" draggable={false} className="hero-bg-img" />

        <div className="hero-watermark-layer absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            className={`${
              isLight ? "hero-watermark-outline" : "hero-watermark-outline-light"
            } uppercase whitespace-nowrap leading-none tracking-[0.04em] text-[31vw] sm:text-[28.5vw] lg:text-[26.5vw] translate-y-[-14%]`}
          >
            AHSAN
          </span>
        </div>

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
      )}

      {/* Dual-Mode Scratch & Erase Ring Cursor */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className={`hero-voyager-cursor hidden md:flex z-[25] border transition-[border-style,border-color] duration-150 ${
          brushMode === "erase"
            ? isLight
              ? "border-dashed border-[#7DD3FC]"
              : "border-dashed border-[#054960]"
            : isLight
            ? "border-[#F5F0E8]/90"
            : "border-[#0A0A0C]/85"
        }`}
        style={{ opacity: 0 }}
      >
        <span
          className={`hero-voyager-cursor-dot transition-transform duration-150 ${
            brushMode === "erase"
              ? isLight
                ? "bg-transparent border border-[#7DD3FC] scale-125"
                : "bg-transparent border border-[#054960] scale-125"
              : isLight
              ? "bg-[#F5F0E8]"
              : "bg-[#0A0A0C]"
          }`}
        />
      </div>

      {/* Top Navigation */}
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

      {/* Mid-Left Vertical Progress Indicator Rail */}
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

      {/* Main Middle Composition */}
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

          {/* 4 Live Systems Strip */}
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
                          style={{ backgroundColor: accent }}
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

          {/* Right-Side Interactive Slide-to-Download CV Bar (Crisp White & Cyan) */}
          <div className="lg:col-span-5 lg:col-start-8 flex items-end justify-start lg:justify-end pt-2 lg:pt-0 lg:pb-1 lg:pr-4">
            <SlideToDownloadCV isLight={isLight} />
          </div>
        </div>
      </footer>
    </section>
  );
}
