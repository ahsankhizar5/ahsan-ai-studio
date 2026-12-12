"use client";

import { useCallback, useRef, useState } from "react";

interface SlideToDownloadCVProps {
  isLight: boolean;
}

export function SlideToDownloadCV({ isLight }: SlideToDownloadCVProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const movedRef = useRef(false);
  const maxTravelRef = useRef(194);

  const [offsetPx, setOffsetPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const triggerDownload = useCallback(() => {
    const a = document.createElement("a");
    a.href = "/Ahsan-Khizar-CV.pdf";
    a.download = "Ahsan-Khizar-CV.pdf";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setDownloaded(true);
    window.setTimeout(() => {
      setDownloaded(false);
      setOffsetPx(0);
    }, 2200);
  }, []);

  const measureMaxTravel = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 194;
    const maxT = Math.max(120, track.clientWidth - 54);
    maxTravelRef.current = maxT;
    return maxT;
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (downloaded) return;
      e.stopPropagation();
      measureMaxTravel();
      draggingRef.current = true;
      movedRef.current = false;
      startXRef.current = e.clientX - offsetPx;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [downloaded, measureMaxTravel, offsetPx]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      e.stopPropagation();
      const raw = e.clientX - startXRef.current;
      if (Math.abs(raw - offsetPx) > 4) {
        movedRef.current = true;
      }
      const clamped = Math.max(0, Math.min(maxTravelRef.current, raw));
      setOffsetPx(clamped);
    },
    [offsetPx]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      e.stopPropagation();
      draggingRef.current = false;
      setDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }

      const maxT = maxTravelRef.current;
      if (!movedRef.current || offsetPx >= maxT * 0.65) {
        setOffsetPx(maxT);
        triggerDownload();
      } else {
        setOffsetPx(0);
      }
    },
    [offsetPx, triggerDownload]
  );

  const progress = maxTravelRef.current > 0 ? Math.min(1, offsetPx / maxTravelRef.current) : 0;

  return (
    <div
      ref={trackRef}
      data-cv-slider="true"
      role="button"
      tabIndex={0}
      aria-label="Slide or press to download Ahsan Khizar CV PDF"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const maxT = measureMaxTravel();
          setOffsetPx(maxT);
          triggerDownload();
        }
      }}
      className={`group relative select-none touch-none cursor-grab active:cursor-grabbing w-[248px] sm:w-[264px] h-[54px] rounded-full p-[6px] flex items-center overflow-hidden border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isLight
          ? "bg-[#054960] border-[#054960] shadow-[0_14px_34px_rgba(5,73,96,0.28)] hover:shadow-[0_16px_40px_rgba(5,73,96,0.38)] focus-visible:outline-[#054960]"
          : "bg-[#FCFCFC] border-[#FCFCFC] shadow-[0_14px_38px_rgba(252,252,252,0.22)] hover:shadow-[0_16px_44px_rgba(56,189,248,0.38)] focus-visible:outline-[#38BDF8]"
      }`}
    >
      {/* Clean Cyan / Ice Progressive Trail Fill Behind Knob */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 rounded-full ${
          dragging ? "" : "transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        }`}
        style={{
          width: `${Math.round(48 + offsetPx)}px`,
          background: isLight
            ? "linear-gradient(90deg, rgba(56, 189, 248, 0.35) 0%, rgba(125, 211, 252, 0.55) 100%)"
            : "linear-gradient(90deg, rgba(56, 189, 248, 0.20) 0%, rgba(6, 182, 212, 0.34) 100%)",
        }}
      />

      {/* Crisp High-Contrast Track Label */}
      <div
        className="pointer-events-none relative z-10 w-full pl-[50px] pr-4 flex items-center justify-between"
        style={{
          opacity: downloaded ? 1 : Math.max(0.18, 1 - progress * 1.15),
        }}
      >
        <span
          className={`font-mono text-[9.5px] sm:text-[10px] font-extrabold tracking-[0.16em] uppercase whitespace-nowrap ${
            isLight ? "text-[#FCFCFC]" : "text-[#054960]"
          }`}
        >
          {downloaded ? "CV DOWNLOADED" : "SLIDE FOR CV"}
        </span>

        {!downloaded && (
          <span
            aria-hidden="true"
            className={`font-mono text-[11px] font-extrabold tracking-[-0.08em] ${
              isLight ? "text-[#7DD3FC]" : "text-[#0284C7]"
            }`}
          >
            &rsaquo;&rsaquo;&rsaquo;
          </span>
        )}
      </div>

      {/* Crisp Cyan-to-Freezing-Blue Knob (Ghost White Knob in Light Mode) */}
      <div
        aria-hidden="true"
        className={`absolute left-[6px] top-[6px] z-20 w-[42px] h-[42px] rounded-full flex items-center justify-center shadow-[0_6px_18px_rgba(2,132,199,0.38)] ${
          dragging ? "" : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        } ${isLight ? "text-[#054960]" : "text-[#FCFCFC]"}`}
        style={{
          transform: `translate3d(${offsetPx.toFixed(1)}px, 0px, 0px)`,
          background: downloaded
            ? "linear-gradient(135deg, #10B981 0%, #059669 100%)"
            : isLight
            ? "linear-gradient(135deg, #FCFCFC 0%, #E0F7FF 100%)"
            : "linear-gradient(135deg, #06B6D4 0%, #0284C7 55%, #054960 100%)",
        }}
      >
        {downloaded ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path d="M12 4v11" />
            <polyline points="7 11 12 16 17 11" />
            <path d="M5 20h14" />
          </svg>
        )}
      </div>
    </div>
  );
}
