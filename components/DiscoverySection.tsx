"use client";

import { useEffect, useRef, useState } from "react";

type ThemeMode = "dark" | "light";

interface ArchiveItem {
  id: string;
  index: string;
  name: string;
  category: string;
  metric: string;
  description: string;
  stack: string;
  liveUrl: string;
  repoUrl: string;
  image: string;
  alt: string;
  accentDark: string;
  accentLight: string;
  layoutClass: string;
  aspectClass: string;
  hoverTiltClass: string;
  parallaxSpeed: number;
}

const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "verivox",
    index: "01",
    name: "VeriVox",
    category: "AUDIO FORENSICS",
    metric: "0.497% EER · FYP A/A",
    description:
      "Dual-engine voice deepfake detector pairing a trained 759K-parameter AASIST-X research model with real-time Wav2Vec2 and 8-window LIME waveform proof.",
    stack: "FASTAPI · PYTORCH · WAV2VEC2 · LIME",
    liveUrl: "https://verivox-ai.vercel.app",
    repoUrl: "https://github.com/ahsankhizar5/verivox-ai",
    image: "/images/thumb-verivox.jpg",
    alt: "VeriVox acoustic voice security studio hardware",
    accentDark: "#FB7185",
    accentLight: "#BE123C",
    layoutClass: "col-span-12 lg:col-span-7 lg:col-start-1",
    aspectClass: "aspect-[16/10]",
    hoverTiltClass: "hover:-rotate-[0.7deg]",
    parallaxSpeed: 18,
  },
  {
    id: "docusync",
    index: "02",
    name: "DocuSync",
    category: "DEVOPS PIPELINE",
    metric: "24/24 PYTEST · HMAC-SHA256",
    description:
      "Signed GitHub merge webhooks mapped to scoped Notion pages with Gemini Markdown patch drafting and a mandatory human review gate before publishing.",
    stack: "PYTHON · FASTAPI · GEMINI · NOTION API",
    liveUrl: "https://docusynctech.vercel.app",
    repoUrl: "https://github.com/ahsankhizar5/docusync",
    image: "/images/thumb-docusync.jpg",
    alt: "DocuSync engineering pipeline optical crystal monolith",
    accentDark: "#38BDF8",
    accentLight: "#0369A1",
    layoutClass: "col-span-12 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-24",
    aspectClass: "aspect-[4/5]",
    hoverTiltClass: "hover:rotate-[0.8deg]",
    parallaxSpeed: -22,
  },
  {
    id: "karobar",
    index: "03",
    name: "Karobar Saathi",
    category: "VOICE FINTECH",
    metric: "7 RELEASES · DOCKERIZED",
    description:
      "Voice-first Urdu bookkeeping assistant built for local merchants with structured ledger extraction, Flutter mobile client, and automated test coverage.",
    stack: "FLUTTER · FASTAPI · DOCKER · POSTGRESQL",
    liveUrl: "https://ahsankhizar5.github.io/karobar-saathi",
    repoUrl: "https://github.com/ahsankhizar5/karobar-saathi",
    image: "/images/thumb-karobar.jpg",
    alt: "Karobar Saathi voice fintech ledger monolith",
    accentDark: "#34D399",
    accentLight: "#047857",
    layoutClass: "col-span-12 md:col-span-6 lg:col-span-4 lg:col-start-1 lg:-mt-20",
    aspectClass: "aspect-[4/5]",
    hoverTiltClass: "hover:-rotate-[0.8deg]",
    parallaxSpeed: 24,
  },
  {
    id: "pigeon",
    index: "04",
    name: "PIGEON",
    category: "PLANETARY CV",
    metric: "STANFORD REPRODUCTION",
    description:
      "Independent PyTorch reproduction of planetary street-view geolocation using CLIP visual encoders, semantic geocell clustering, and Haversine loss.",
    stack: "PYTORCH · CLIP · GEOCELLS · HAVERSINE",
    liveUrl: "https://ahsankhizar5.github.io/PIGEON_Reproduction/",
    repoUrl: "https://github.com/ahsankhizar5/PIGEON_Reproduction",
    image: "/images/thumb-pigeon.jpg",
    alt: "PIGEON planetary geolocation geodesic optical lens",
    accentDark: "#A78BFA",
    accentLight: "#6D28D9",
    layoutClass: "col-span-12 lg:col-span-6 lg:col-start-6 lg:mt-12",
    aspectClass: "aspect-[16/10]",
    hoverTiltClass: "hover:rotate-[0.65deg]",
    parallaxSpeed: -16,
  },
  {
    id: "vibestream",
    index: "05",
    name: "Gemini VibeStream",
    category: "MULTIMODAL VIDEO",
    metric: "LIVE STUDIO · TIMECODE AI",
    description:
      "Multimodal Gemini analysis studio extracting timestamped scene intelligence, pacing structure, and editorial highlights straight from uploaded video streams.",
    stack: "GEMINI API · NEXT.JS · TYPESCRIPT · VERCEL",
    liveUrl: "https://gemini-vibestream.vercel.app",
    repoUrl: "https://github.com/ahsankhizar5/gemini-vibestream",
    image: "/images/thumb-vibestream.jpg",
    alt: "Gemini VibeStream cinema anamorphic optical prism",
    accentDark: "#FBBF24",
    accentLight: "#B45309",
    layoutClass: "col-span-12 lg:col-span-6 lg:col-start-3 lg:mt-16",
    aspectClass: "aspect-[16/9]",
    hoverTiltClass: "hover:-rotate-[0.6deg]",
    parallaxSpeed: 14,
  },
];

export function DiscoverySection() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement | null>(null);
  const ghostWordTopRef = useRef<HTMLSpanElement | null>(null);
  const ghostWordBottomRef = useRef<HTMLSpanElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const cardParallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sync with Hero's Light / Dark mode toggle via <html data-theme>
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

  // Safe staggered IntersectionObserver reveal (never traps cards invisible)
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      const all: Record<string, boolean> = {};
      ARCHIVE_ITEMS.forEach((item) => {
        all[item.id] = true;
      });
      setRevealedIds(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-card-id");
            if (id) {
              setRevealedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Subtle GPU-only vertical parallax on oversized ghost typography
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
        const progress = (vh - rect.top) / (rect.height + vh);
        const clamped = Math.max(-0.2, Math.min(1.2, progress));

        if (ghostWordTopRef.current) {
          ghostWordTopRef.current.style.transform = `translate3d(${((clamped - 0.5) * -70).toFixed(1)}px, 0px, 0px)`;
        }
        if (ghostWordBottomRef.current) {
          ghostWordBottomRef.current.style.transform = `translate3d(${((clamped - 0.5) * 70).toFixed(1)}px, 0px, 0px)`;
        }

        // True multi-plane GPU depth parallax on desktop across all 5 asymmetric cards
        if (window.innerWidth >= 1024) {
          for (let i = 0; i < ARCHIVE_ITEMS.length; i++) {
            const inner = cardParallaxRefs.current[i];
            if (!inner) continue;
            const offset = (clamped - 0.5) * ARCHIVE_ITEMS[i].parallaxSpeed * 1.4;
            inner.style.transform = `translate3d(0px, ${offset.toFixed(1)}px, 0px)`;
          }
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
      id="discovery"
      aria-label="Selected systems archive"
      className={`relative w-full overflow-hidden pt-14 sm:pt-18 lg:pt-20 pb-10 sm:pb-12 transition-colors duration-300 ${
        isLight ? "bg-[#FCFCFC] text-[#3E4044]" : "bg-[#1C1E22] text-[#FCFCFC]"
      }`}
    >
      {/* Oversized floating field-journal ghost words drifting subtly with scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[14%] flex justify-end overflow-hidden z-0"
      >
        <span
          ref={ghostWordTopRef}
          className="uppercase whitespace-nowrap leading-none tracking-[0.06em] text-[22vw] lg:text-[17vw] will-change-transform"
          style={{
            fontFamily: "var(--font-display)",
            color: "transparent",
            WebkitTextStroke: isLight
              ? "1px rgba(62, 64, 68, 0.08)"
              : "1px rgba(252, 252, 252, 0.06)",
          }}
        >
          FIELD LOG
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[16%] flex justify-start overflow-hidden z-0"
      >
        <span
          ref={ghostWordBottomRef}
          className="uppercase whitespace-nowrap leading-none tracking-[0.06em] text-[22vw] lg:text-[17vw] will-change-transform"
          style={{
            fontFamily: "var(--font-display)",
            color: "transparent",
            WebkitTextStroke: isLight
              ? "1px rgba(62, 64, 68, 0.08)"
              : "1px rgba(252, 252, 252, 0.06)",
          }}
        >
          SPECIMENS
        </span>
      </div>

      {/* Main Editorial Container */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Field-Journal Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end mb-10 sm:mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <h2
              className="uppercase leading-[0.9] tracking-[0.02em] text-[clamp(2.6rem,7vw,5.75rem)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SELECTED
              <br />
              SYSTEMS
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-4">
            <p
              className={`text-[14px] sm:text-[15.5px] leading-[1.68] ${
                isLight ? "text-[#3E4044]" : "text-[#B4BAC3]"
              }`}
            >
              Five shipped AI backends, vision reproductions, and developer
              pipelines built from raw code, verified by automated tests, and
              running live in production.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Grid of 5 Shipped Systems */}
        <div className="grid grid-cols-12 gap-y-12 sm:gap-y-16 lg:gap-y-20 md:gap-x-8 lg:gap-x-10 items-start">
          {ARCHIVE_ITEMS.map((item, idx) => {
            const isVisible = Boolean(revealedIds[item.id]);
            const accent = isLight ? "#054960" : "#6CC3DC";

            return (
              <article
                key={item.id}
                data-card-id={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  transitionDelay: `${(idx % 3) * 90}ms`,
                }}
                className={`${item.layoutClass} group relative transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.97]"
                }`}
              >
                <div
                  ref={(el) => {
                    cardParallaxRefs.current[idx] = el;
                  }}
                  className="will-change-transform"
                >
                {/* Tiny Scientific Specimen Tag Above Frame */}
                <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[9.5px] sm:text-[10px] tracking-[0.18em] uppercase">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    <span className={isLight ? "text-[#3E4044]/75" : "text-[#9DA3AD]"}>
                      {item.index} &middot; {item.category}
                    </span>
                  </span>
                  <span style={{ color: accent }} className="font-semibold">
                    {item.metric}
                  </span>
                </div>

                {/* Main Clickable Exhibition Frame with Subtle Tilt, Image Zoom & Reveal Overlay */}
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${item.hoverTiltClass} focus-visible:outline-1 focus-visible:outline-offset-8 ${
                    isLight
                      ? "focus-visible:outline-[#0A0A0C]"
                      : "focus-visible:outline-[#F5F0E8]"
                  }`}
                >
                  <div
                    className={`relative w-full ${item.aspectClass} overflow-hidden border transition-colors duration-300 ${
                      isLight
                        ? "bg-[#1C1E22] border-[#3E4044]/18 group-hover:border-[#054960]"
                        : "bg-[#141619] border-[#FCFCFC]/14 group-hover:border-[#6CC3DC]/55"
                    }`}
                    style={{
                      boxShadow: isLight
                        ? "0 20px 44px rgba(62, 64, 68, 0.12)"
                        : "0 24px 56px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Subtle Corner Telemetry Overlay Appearing Cleanly on Hover */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#054960]/90 via-[#1C1E22]/45 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out flex items-end justify-between gap-3">
                      <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#FCFCFC]">
                        {item.stack}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#8AD4EA]">
                        OPEN LIVE &rarr;
                      </span>
                    </div>
                  </div>

                  {/* Editorial Card Typography */}
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3
                      className={`text-[1.45rem] sm:text-[1.75rem] font-bold tracking-[-0.015em] transition-transform duration-300 group-hover:translate-x-1 ${
                        isLight ? "text-[#26282C]" : "text-[#FCFCFC]"
                      }`}
                    >
                      {item.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[12px] transition-transform duration-300 group-hover:translate-x-1.5"
                      style={{ color: accent }}
                    >
                      &rarr;
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-[13.5px] sm:text-[14px] leading-[1.65] max-w-[460px] ${
                      isLight ? "text-[#3E4044]" : "text-[#A7ADB7]"
                    }`}
                  >
                    {item.description}
                  </p>
                </a>

                {/* Quiet Source Code + Mobile Live Link Below Description */}
                <div className="mt-3.5 flex flex-wrap items-center gap-4 font-mono text-[9.5px] tracking-[0.16em] uppercase">
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: accent }}
                    className="md:hidden font-bold underline underline-offset-4"
                  >
                    OPEN LIVE &rarr;
                  </a>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-4 transition-colors duration-150 ${
                      isLight
                        ? "text-[#3E4044]/75 hover:text-[#054960]"
                        : "text-[#8C929C] hover:text-[#6CC3DC]"
                    }`}
                  >
                    SOURCE ON GITHUB
                  </a>
                </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Strong Centered Section Closing CTA */}
        <div className="mt-14 sm:mt-16 lg:mt-20 flex flex-col items-center text-center">
          <span
            className={`font-mono text-[10px] tracking-[0.24em] uppercase mb-5 ${
              isLight ? "text-[#3E4044]/75" : "text-[#9DA3AD]"
            }`}
          >
            FULL ENGINEERING INDEX &middot; 18 LIVE BUILDS
          </span>

          <a
            href="https://github.com/ahsankhizar5"
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-4 px-9 sm:px-12 py-4 sm:py-5 rounded-full border text-[11px] sm:text-[12px] font-mono font-bold tracking-[0.2em] uppercase transition-all duration-200 focus-visible:outline-1 focus-visible:outline-offset-6 ${
              isLight
                ? "border-[#054960] bg-[#054960] text-[#FCFCFC] hover:bg-[#3E4044] hover:border-[#3E4044] focus-visible:outline-[#054960]"
                : "border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] hover:bg-[#054960] hover:text-[#FCFCFC] hover:border-[#6CC3DC] focus-visible:outline-[#FCFCFC]"
            }`}
          >
            <span>ENTER THE ARCHIVE</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-1.5"
            >
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
