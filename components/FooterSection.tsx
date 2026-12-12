"use client";

import { useEffect, useRef, useState } from "react";

type InquiryIntent = "role" | "build" | "general";

const EMAIL_ADDRESS = "ahsankhizar1075@gmail.com";

const SYSTEM_LINKS = [
  { label: "VeriVox", href: "https://verivox-ai.vercel.app" },
  { label: "DocuSync", href: "https://docusynctech.vercel.app" },
  { label: "Karobar Saathi", href: "https://ahsankhizar5.github.io/karobar-saathi" },
  { label: "PIGEON", href: "https://ahsankhizar5.github.io/PIGEON_Reproduction/" },
  { label: "Gemini VibeStream", href: "https://gemini-vibestream.vercel.app" },
] as const;

const ENGINEERING_LINKS = [
  { label: "GitHub", href: "https://github.com/ahsankhizar5" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsankhizar/" },
  { label: "Hugging Face", href: "https://huggingface.co/ahsankhizar" },
  { label: "Kaggle", href: "https://www.kaggle.com/ahsankhizar1" },
] as const;

const SOCIAL_LINKS = [
  { label: "X / Twitter", href: "https://x.com/ahsanbuildsai" },
  { label: "Instagram", href: "https://www.instagram.com/ahsanbuilds.ai/" },
  { label: "TikTok", href: "https://www.tiktok.com/@ahsanbuildsai" },
  { label: "Facebook", href: "https://www.facebook.com/ahsanbuildsai" },
] as const;

const INTENT_OPTIONS: {
  id: InquiryIntent;
  label: string;
  subjectPrefix: string;
  placeholder: string;
}[] = [
  {
    id: "role",
    label: "Hiring (Role)",
    subjectPrefix: "Role Opportunity",
    placeholder: "Role title, team, stack, location or interview link...",
  },
  {
    id: "build",
    label: "Scoped Build",
    subjectPrefix: "Scoped AI Build",
    placeholder: "What you want built, target timeline, and scope...",
  },
  {
    id: "general",
    label: "General",
    subjectPrefix: "Inquiry",
    placeholder: "Tell me what you're working on...",
  },
];

export function FooterSection() {
  const [revealed, setRevealed] = useState(false);
  const [intent, setIntent] = useState<InquiryIntent>("role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const footerRef = useRef<HTMLElement | null>(null);
  const horizonGlowRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLParagraphElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }
    const el = footerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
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
    const update = () => {
      rafId = 0;
      const footer = footerRef.current;
      if (!footer) return;
      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(1, rect.height * 0.9)));

      if (horizonGlowRef.current) {
        const lift = (1 - p) * 90;
        horizonGlowRef.current.style.transform = `translate3d(-50%, ${lift.toFixed(1)}px, 0px)`;
      }

      if (wordmarkRef.current) {
        const rise = (1 - p) * 44;
        wordmarkRef.current.style.transform = `translate3d(0px, ${rise.toFixed(1)}px, 0px)`;
        wordmarkRef.current.style.opacity = `${(0.45 + p * 0.55).toFixed(3)}`;
      }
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

  const activeIntentMeta =
    INTENT_OPTIONS.find((opt) => opt.id === intent) ?? INTENT_OPTIONS[0];

  const selectTrackAndFocus = (nextIntent: InquiryIntent) => {
    setIntent(nextIntent);
    nameInputRef.current?.focus({ preventScroll: false });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(
      `${activeIntentMeta.subjectPrefix} from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Track: ${activeIntentMeta.label}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    window.setTimeout(() => setSubmitted(false), 4500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      aria-label="Open to roles, contact form, and social profiles"
      className="relative w-full overflow-hidden text-[#FCFCFC]"
      style={{
        background:
          "linear-gradient(165deg, #054960 0%, #065772 48%, #043B4E 100%)",
      }}
    >
      {/* Frosted Glacier Light Bloom Rising Softly Behind AHSAN KHIZAR */}
      <div
        ref={horizonGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -bottom-[260px] sm:-bottom-[320px] w-[620px] h-[520px] sm:w-[980px] sm:h-[620px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-50%, 50px, 0px)",
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(252, 252, 252, 0.24) 0%, rgba(124, 204, 227, 0.28) 38%, rgba(5, 73, 96, 0) 78%)",
          filter: "blur(38px)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-6 sm:pb-8 flex flex-col justify-between">
        {/* Top Conversion Header + Availability Signal + Back to Top */}
        <div
          className={`flex flex-wrap items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-[#FCFCFC]/18 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col items-start gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FCFCFC]/26 bg-[#033344]/65 font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#C4EEFA]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8AD4EA] shadow-[0_0_10px_#8AD4EA]" />
              AVAILABLE NOW &middot; REMOTE WORLDWIDE &amp; LAHORE
            </span>
            <h2
              className="uppercase leading-[0.9] tracking-[0.02em] text-[clamp(1.95rem,4.7vw,3.65rem)] text-[#FCFCFC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              LET&apos;S SHIP YOUR NEXT SYSTEM
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-2 cursor-pointer text-[#C4E1EA] hover:text-[#FCFCFC] transition-colors duration-150"
          >
            <span>BACK TO TOP</span>
            <span aria-hidden="true">&uarr;</span>
          </button>
        </div>

        {/* Main 2-Column Conversion Body: Left Two Engagement Tracks & Direct CTAs | Right Intent Brief Form */}
        <div
          className={`py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-12 scale-[0.97]"
          }`}
        >
          {/* Left Column: Structured Open-to-Roles & Scoped-Builds Cards + High-Contrast Direct CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Track 01: Full-Time & Contract Roles */}
              <button
                type="button"
                onClick={() => selectTrackAndFocus("role")}
                className={`group text-left p-5 rounded-2xl border backdrop-blur-md transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                  intent === "role"
                    ? "bg-[#FCFCFC]/[0.13] border-[#FCFCFC]/55 shadow-[0_16px_38px_rgba(0,0,0,0.22)]"
                    : "bg-[#033344]/55 border-[#FCFCFC]/18 hover:border-[#FCFCFC]/40 hover:bg-[#033344]/75"
                }`}
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase text-[#8AD4EA]">
                    01 &middot; FULL-TIME &amp; CONTRACT
                  </span>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] leading-[1.25] text-[#FCFCFC]">
                    Applied AI &amp; Python Backend Roles
                  </h3>
                  <p className="text-[12.5px] leading-[1.55] text-[#D2E8F0]">
                    FastAPI services, PyTorch models, RAG pipelines, automated
                    pytest suites, and human review gates.
                  </p>
                </div>
                <span className="font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#FCFCFC] inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-150">
                  <span>{intent === "role" ? "SELECTED FOR BRIEF" : "INQUIRE ABOUT A ROLE"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </button>

              {/* Track 02: Scoped AI Builds */}
              <button
                type="button"
                onClick={() => selectTrackAndFocus("build")}
                className={`group text-left p-5 rounded-2xl border backdrop-blur-md transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                  intent === "build"
                    ? "bg-[#FCFCFC]/[0.13] border-[#FCFCFC]/55 shadow-[0_16px_38px_rgba(0,0,0,0.22)]"
                    : "bg-[#033344]/55 border-[#FCFCFC]/18 hover:border-[#FCFCFC]/40 hover:bg-[#033344]/75"
                }`}
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase text-[#8AD4EA]">
                    02 &middot; FIXED-SCOPE BUILDS
                  </span>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] leading-[1.25] text-[#FCFCFC]">
                    AI Pipelines, Bots &amp; Backend MVPs
                  </h3>
                  <p className="text-[12.5px] leading-[1.55] text-[#D2E8F0]">
                    Signed webhook automations, document or voice assistants,
                    and tested API integrations built to ship fast.
                  </p>
                </div>
                <span className="font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#FCFCFC] inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-150">
                  <span>{intent === "build" ? "SELECTED FOR BRIEF" : "SCOPE A BUILD"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </button>
            </div>

            {/* Primary Direct Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Role / Build Inquiry for Ahsan Khizar")}`}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] font-mono text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#1C1E22] hover:border-[#1C1E22] hover:text-[#FCFCFC] transition-colors duration-200"
              >
                <span>EMAIL DIRECTLY</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#FCFCFC]/32 bg-[#033344]/65 text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.16em] uppercase cursor-pointer hover:bg-[#FCFCFC]/15 hover:border-[#FCFCFC]/65 transition-colors duration-200"
              >
                <span>{copiedEmail ? "EMAIL COPIED" : EMAIL_ADDRESS}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Intent-Aware Brief Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleContactSubmit}
              aria-label="Send a message"
              className="p-6 sm:p-7 rounded-2xl border border-[#FCFCFC]/24 bg-[#033344]/68 backdrop-blur-md flex flex-col gap-4"
            >
              {/* Segmented Intent Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <div className="inline-flex flex-wrap items-center gap-1.5">
                  {INTENT_OPTIONS.map((opt) => {
                    const active = intent === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setIntent(opt.id)}
                        className={`px-3 py-1.5 rounded-full font-mono text-[9px] font-bold tracking-[0.15em] uppercase cursor-pointer transition-colors duration-150 ${
                          active
                            ? "bg-[#FCFCFC] text-[#054960]"
                            : "bg-[#022734]/75 text-[#B9DCE7] border border-[#FCFCFC]/18 hover:border-[#FCFCFC]/45 hover:text-[#FCFCFC]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#8AD4EA]">
                  REPLIES WITHIN 24H
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#B9DCE7]">
                    Name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/65 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none focus:border-[#FCFCFC] transition-colors duration-150"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#B9DCE7]">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/65 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none focus:border-[#FCFCFC] transition-colors duration-150"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#B9DCE7]">
                  Details
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={activeIntentMeta.placeholder}
                  className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/65 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none resize-none focus:border-[#FCFCFC] transition-colors duration-150"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] font-mono text-[10px] font-bold tracking-[0.18em] uppercase cursor-pointer hover:bg-[#1C1E22] hover:border-[#1C1E22] hover:text-[#FCFCFC] transition-colors duration-200"
                >
                  <span>
                    {submitted ? "EMAIL CLIENT OPENED" : "START CONVERSATION"}
                  </span>
                  <span aria-hidden="true">&rarr;</span>
                </button>

                <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#A4CFD9]">
                  {submitted ? "THANK YOU" : "NO MIDDLEMEN · DIRECT"}
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Clean 3-Column Verified Links Directory (Systems + Engineering + Socials) */}
        <div className="py-8 border-t border-[#FCFCFC]/16 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#A4DFEF]">
              LIVE SYSTEMS
            </span>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2">
              {SYSTEM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#DCEEF4] hover:text-[#FCFCFC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#A4DFEF]">
              ENGINEERING
            </span>
            <ul className="flex flex-col gap-2">
              {ENGINEERING_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#DCEEF4] hover:text-[#FCFCFC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#A4DFEF]">
              SOCIALS
            </span>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#DCEEF4] hover:text-[#FCFCFC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Art-Book Wordmark */}
        <div className="pt-2 sm:pt-4 pb-5 sm:pb-7 select-none overflow-hidden">
          <p
            ref={wordmarkRef}
            className="uppercase leading-[0.86] tracking-[-0.02em] text-center whitespace-nowrap will-change-transform text-[clamp(2rem,10.2vw,7.6rem)] text-[#FCFCFC]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            AHSAN KHIZAR
          </p>
        </div>

        {/* Clean Single-Line Closing Colophon */}
        <div className="pt-4 pb-12 lg:pb-0 border-t border-[#FCFCFC]/18 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.18em] uppercase text-[#B5DAE5]">
          <span>&copy; 2026 AHSAN KHIZAR</span>
          <span>AHSANKHIZAR.ME</span>
        </div>
      </div>
    </footer>
  );
}
