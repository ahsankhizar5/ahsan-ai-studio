"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type ThemeMode = "dark" | "light";

interface NavItem {
  index: string;
  label: string;
  targetId: string;
  tag: string;
  previewImage: string;
}

const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Hero", targetId: "top", tag: "Overview", previewImage: "/images/nav-hero.jpg" },
  { index: "02", label: "Selected Systems", targetId: "discovery", tag: "05 Builds", previewImage: "/images/nav-systems.jpg" },
  { index: "03", label: "Industrial Experience", targetId: "experience", tag: "2024 - 2025", previewImage: "/images/nav-experience.jpg" },
  { index: "04", label: "Engineering Workflow", targetId: "workflow", tag: "How I Ship", previewImage: "/images/nav-workflow.jpg" },
  { index: "05", label: "Education & Honors", targetId: "recognition", tag: "Merit", previewImage: "/images/nav-honors-v2.jpg" },
  { index: "06", label: "Contact & Roles", targetId: "footer", tag: "Open to Roles", previewImage: "/images/nav-contact-v2.jpg" },
];

const QUICK_LINKS = [
  { label: "GitHub", href: "https://github.com/ahsankhizar5" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsankhizar/" },
  { label: "X", href: "https://x.com/ahsanbuildsai" },
  { label: "Instagram", href: "https://www.instagram.com/ahsanbuilds.ai/" },
  { label: "TikTok", href: "https://www.tiktok.com/@ahsanbuildsai" },
  { label: "Facebook", href: "https://www.facebook.com/ahsanbuildsai" },
] as const;

export function SiteNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<string | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; tilt: number }>({
    x: 680,
    y: 420,
    tilt: 0,
  });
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
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      setScrolledPastHero(window.scrollY > vh * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onToggle = () => setMenuOpen((prev) => !prev);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("toggle-site-nav", onToggle);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("toggle-site-nav", onToggle);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handlePointerMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    setCursor({
      x: e.clientX,
      y: e.clientY,
      tilt: nx * 4.5,
    });
  }, []);

  const handleNavigate = useCallback(
    (targetId: string) => {
      setMenuOpen(false);
      setHoveredIdx(null);

      if (!isHome) {
        router.push(targetId === "top" ? "/" : `/#${targetId}`);
        return;
      }

      if (targetId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [isHome, router]
  );

  const showFloatingTrigger = !isHome || scrolledPastHero;

  return (
    <>
      {/* Sleek Frosted Glassmorphism Floating Trigger: Bottom-Right Thumb Pill on Mobile/Tablet, Top-Left on Desktop (Never Covers Section Headings!) */}
      {!menuOpen && (
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={false}
          aria-controls="site-nav-drawer"
          aria-label="Open navigation menu"
          style={{
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
          }}
          className={`fixed bottom-5 right-5 lg:bottom-auto lg:right-auto lg:top-5 lg:left-8 z-[60] inline-flex items-center gap-2.5 px-4 py-2.5 lg:py-2 rounded-full border font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase cursor-pointer transition-all duration-300 ${
            showFloatingTrigger
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 lg:-translate-y-3 pointer-events-none"
          } ${
            isLight
              ? "bg-[#FCFCFC]/85 border-[#054960]/28 text-[#1A1D21] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_rgba(5,73,96,0.18)] hover:bg-[#054960]/90 hover:border-[#054960] hover:text-[#FCFCFC]"
              : "bg-[#054960]/68 lg:bg-[#054960]/42 border-[#FCFCFC]/28 text-[#FCFCFC] shadow-[inset_0_1px_0_rgba(252,252,252,0.28),0_12px_32px_rgba(0,0,0,0.42)] hover:bg-[#054960]/85 hover:border-[#8AD4EA]/50"
          }`}
        >
          <span className="flex flex-col gap-[3.5px]">
            <span className="block h-[1.5px] w-3.5 bg-current" />
            <span className="block h-[1.5px] w-2.5 bg-current" />
          </span>
          <span>INDEX</span>
        </button>
      )}

      {/* Full-Screen Frosted Glassmorphism Index Overlay */}
      {menuOpen && (
        <div
          id="site-nav-drawer"
          onMouseMove={handlePointerMove}
          className={`fixed inset-0 z-[55] flex flex-col justify-between gap-4 overflow-y-auto px-5 sm:px-10 lg:px-14 py-6 sm:py-8 transition-colors duration-300 ${
            isLight ? "text-[#1A1D21]" : "text-[#FCFCFC]"
          }`}
          style={{
            backdropFilter: "blur(32px) saturate(165%)",
            WebkitBackdropFilter: "blur(32px) saturate(165%)",
            background: isLight
              ? "linear-gradient(150deg, rgba(252,252,252,0.68) 0%, rgba(220,236,243,0.72) 100%)"
              : "linear-gradient(150deg, rgba(20,24,29,0.62) 0%, rgba(5,73,96,0.58) 100%)",
          }}
        >
          {/* Floating Cursor-Following Rounded Glass Picture Preview (Desktop md+ only so touch taps stay crisp) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none fixed z-[58] w-[220px] sm:w-[270px] lg:w-[300px] aspect-[4/3] will-change-transform transition-[opacity,transform] duration-200 ease-out"
            style={{
              left: `${cursor.x}px`,
              top: `${cursor.y}px`,
              opacity: hoveredIdx ? 1 : 0,
              transform: hoveredIdx
                ? `translate3d(-50%, -56%, 0px) scale(1) rotate(${cursor.tilt.toFixed(2)}deg)`
                : "translate3d(-50%, -44%, 0px) scale(0.86) rotate(-3deg)",
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isVisible = hoveredIdx === item.index;
              return (
                <div
                  key={`site-nav-pic-${item.index}`}
                  className={`absolute inset-0 rounded-2xl overflow-hidden border shadow-[0_28px_64px_rgba(0,0,0,0.48)] transition-all duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] ${
                    isLight
                      ? "border-[#054960]/25 bg-[#FCFCFC]/90"
                      : "border-[#FCFCFC]/30 bg-[#181C21]/90"
                  } ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewImage}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#141619]/80 via-[#141619]/25 to-transparent flex items-center justify-between">
                    <span className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase text-[#FCFCFC]">
                      {item.index} &middot; {item.label}
                    </span>
                    <span className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#8AD4EA]">
                      {item.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Drawer Top Bar */}
          <div className="relative z-10 w-full max-w-[1160px] mx-auto flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold tracking-[0.24em] uppercase">
              AHSAN KHIZAR
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur-xl font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase cursor-pointer transition-colors duration-150 ${
                isLight
                  ? "bg-[#FCFCFC]/55 border-[#3E4044]/25 text-[#1A1D21] hover:bg-[#054960] hover:border-[#054960] hover:text-[#FCFCFC]"
                  : "bg-[#FCFCFC]/10 border-[#FCFCFC]/28 text-[#FCFCFC] hover:bg-[#FCFCFC] hover:text-[#054960]"
              }`}
            >
              <span>CLOSE</span>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          {/* Frosted Glassmorphism Inner Container Framing the 6 Architectural Rows */}
          <div
            className={`relative z-10 w-full max-w-[1100px] mx-auto my-auto px-6 sm:px-10 lg:px-12 py-4 sm:py-6 rounded-3xl border backdrop-blur-2xl ${
              isLight
                ? "bg-[#FCFCFC]/58 border-[#054960]/16 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_28px_70px_rgba(5,73,96,0.12)]"
                : "bg-[#14191F]/44 border-[#FCFCFC]/20 shadow-[inset_0_1px_0_rgba(252,252,252,0.22),0_32px_84px_rgba(0,0,0,0.42)]"
            }`}
          >
            <nav
              aria-label="Site navigation"
              onMouseLeave={() => setHoveredIdx(null)}
              className="w-full"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isHovered = hoveredIdx === item.index;
                const isDimmed = hoveredIdx !== null && !isHovered;
                const isLast = idx === NAV_ITEMS.length - 1;

                return (
                  <button
                    key={item.index}
                    type="button"
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setCursor({
                        x: e.clientX || rect.left + rect.width * 0.5,
                        y: e.clientY || rect.top + rect.height * 0.5,
                        tilt: 0,
                      });
                      setHoveredIdx(item.index);
                    }}
                    onFocus={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setCursor({
                        x: rect.left + rect.width * 0.55,
                        y: rect.top + rect.height * 0.5,
                        tilt: 0,
                      });
                      setHoveredIdx(item.index);
                    }}
                    onClick={() => handleNavigate(item.targetId)}
                    className={`group w-full text-left flex items-center justify-between gap-4 sm:gap-6 py-3 sm:py-4 ${
                      isLast ? "" : "border-b"
                    } cursor-pointer transition-all duration-200 ${
                      isLight
                        ? "border-[#3E4044]/14 hover:border-[#054960]"
                        : "border-[#FCFCFC]/14 hover:border-[#8AD4EA]"
                    } ${isDimmed ? "opacity-30" : "opacity-100"}`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-[0.2em] shrink-0 transition-colors duration-200 ${
                          isHovered
                            ? isLight
                              ? "text-[#054960]"
                              : "text-[#8AD4EA]"
                            : isLight
                            ? "text-[#3E4044]/65"
                            : "text-[#A7C4CE]"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`text-[21px] sm:text-[32px] lg:text-[38px] font-light tracking-[-0.025em] leading-[1.08] transition-all duration-200 group-hover:translate-x-3 group-hover:font-medium ${
                          isLight ? "text-[#1A1D21]" : "text-[#FCFCFC]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    {/* Mobile Inline Rounded Studio Sculpture Preview */}
                    <div
                      className={`md:hidden shrink-0 w-14 h-10 rounded-xl overflow-hidden border shadow-md ${
                        isLight ? "border-[#054960]/22" : "border-[#FCFCFC]/25"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.previewImage}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <span
                      className={`hidden md:inline-block font-mono text-[9.5px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                        isHovered
                          ? isLight
                            ? "text-[#054960]"
                            : "text-[#8AD4EA]"
                          : isLight
                          ? "text-[#3E4044]/65"
                          : "text-[#A7C4CE]"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Drawer Bottom Profile Links */}
          <div className="relative z-10 w-full max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.18em] uppercase">
            <div className="flex flex-wrap items-center gap-6">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-150 ${
                    isLight
                      ? "text-[#3E4044]/75 hover:text-[#054960]"
                      : "text-[#8DA2AC] hover:text-[#FCFCFC]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleNavigate("footer")}
              className={`inline-flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                isLight
                  ? "text-[#054960] hover:text-[#3E4044]"
                  : "text-[#6CC3DC] hover:text-[#FCFCFC]"
              }`}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4BA8C7]" />
              <span>OPEN TO ROLES &rarr;</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
