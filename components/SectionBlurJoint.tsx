"use client";

import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

interface SectionBlurJointProps {
  fromDark: string;
  midDark?: string;
  toDark: string;
  fromLight: string;
  midLight?: string;
  toLight: string;
  heightClass?: string;
}

export function SectionBlurJoint({
  fromDark,
  midDark,
  toDark,
  fromLight,
  midLight,
  toLight,
  heightClass = "h-20 sm:h-28",
}: SectionBlurJointProps) {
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

  const start = isLight ? fromLight : fromDark;
  const mid = isLight ? midLight : midDark;
  const end = isLight ? toLight : toDark;

  // Smooth multi-stop color blend: zero muddy dark bar, zero sharp horizontal seam
  const gradient = mid
    ? `linear-gradient(180deg, ${start} 0%, ${mid} 50%, ${end} 100%)`
    : `linear-gradient(180deg, ${start} 0%, ${end} 100%)`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full select-none ${heightClass}`}
      style={{ background: gradient }}
    />
  );
}
