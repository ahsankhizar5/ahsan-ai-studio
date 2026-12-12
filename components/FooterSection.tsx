"use client";

import { useEffect, useRef, useState } from "react";

type InquiryIntent = "role" | "build";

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
    const label = intent === "role" ? "Role Opportunity" : "Scoped AI Build";
    const subject = encodeURIComponent(`${label} from ${name.trim()}`);
    const body = encodeURIComponent(
      `Track: ${label}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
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
        // Vibrant Luminous Freezing Blue + Glacier Cyan Gradient Field
        background:
          "linear-gradient(145deg, #065E7B 0%, #054960 44%, #0B3A54 78%, #102A3A 100%)",
      }}
    >
      {/* Top-Right Vibrant Glacier Cyan / Teal Light Bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(45, 212, 191, 0.18) 45%, rgba(5, 73, 96, 0) 75%)",
        }}
      />

      {/* Bottom Glacier Horizon Bloom Behind AHSAN KHIZAR */}
      <div
        ref={horizonGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -bottom-[260px] sm:-bottom-[320px] w-[620px] h-[520px] sm:w-[980px] sm:h-[620px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-50%, 50px, 0px)",
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(252, 252, 252, 0.28) 0%, rgba(56, 189, 248, 0.34) 38%, rgba(5, 73, 96, 0) 78%)",
          filter: "blur(38px)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-6 sm:pb-8 flex flex-col">
        {/* Main Airy 2-Column Conversion Composition: Left Spacious Pitch | Right Pure Ghost White Floating Card */}
        <div
          className={`pb-14 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left Column: Clean, Short, Breathable Authority */}
          <div className="lg:col-span-6 flex flex-col items-start gap-7">
            <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#34D399]/35 bg-[#042F3E]/65 backdrop-blur-md font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#A7F3D0]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_10px_#34D399]" />
              AVAILABLE NOW &middot; REMOTE &amp; LAHORE
            </span>

            <div className="flex flex-col gap-4">
              <h2
                className="uppercase leading-[0.88] tracking-[0.015em] text-[clamp(2.35rem,5.4vw,4.35rem)] text-[#FCFCFC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                LET&apos;S BUILD
                <br />
                <span className="text-[#7DD3FC]">TOGETHER.</span>
              </h2>

              <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#DCF2F9] max-w-[430px]">
                Open for Applied AI &amp; Python backend roles, or fixed-scope AI
                builds that ship cleanly.
              </p>
            </div>

            {/* Clean High-Contrast Direct Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/Ahsan-Khizar-CV.pdf"
                download="Ahsan-Khizar-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] font-mono text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#7DD3FC] hover:border-[#7DD3FC] hover:text-[#082230] transition-colors duration-200"
              >
                <span>DOWNLOAD CV</span>
                <span aria-hidden="true">&darr;</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#7DD3FC]/45 bg-[#032D3D]/55 backdrop-blur-md text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.15em] uppercase cursor-pointer hover:bg-[#FCFCFC]/14 hover:border-[#FCFCFC] transition-colors duration-200"
              >
                <span>{copiedEmail ? "COPIED TO CLIPBOARD" : EMAIL_ADDRESS}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Crisp Pure Ghost White (#FCFCFC) Floating Card for High Color Contrast & Airy Simplicity */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleContactSubmit}
              aria-label="Send a message"
              className="p-6 sm:p-8 rounded-3xl bg-[#FCFCFC] text-[#1A1D21] shadow-[0_32px_84px_rgba(4,24,36,0.42)] flex flex-col gap-5"
            >
              {/* Clean 2-Option Intent Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center p-1 rounded-full bg-[#EDF2F5]">
                  <button
                    type="button"
                    onClick={() => {
                      setIntent("role");
                      nameInputRef.current?.focus();
                    }}
                    className={`px-4 py-1.5 rounded-full font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase cursor-pointer transition-all duration-150 ${
                      intent === "role"
                        ? "bg-[#054960] text-[#FCFCFC] shadow-sm"
                        : "text-[#3E4044] hover:text-[#054960]"
                    }`}
                  >
                    Hiring (Role)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIntent("build");
                      nameInputRef.current?.focus();
                    }}
                    className={`px-4 py-1.5 rounded-full font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase cursor-pointer transition-all duration-150 ${
                      intent === "build"
                        ? "bg-[#054960] text-[#FCFCFC] shadow-sm"
                        : "text-[#3E4044] hover:text-[#054960]"
                    }`}
                  >
                    Scoped Build
                  </button>
                </div>

                <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase text-[#054960]/75">
                  REPLIES &lt; 24H
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#3E4044]">
                    Name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#3E4044]/18 bg-[#F4F7F9] text-[#1A1D21] placeholder:text-[#7A838C] outline-none focus:border-[#054960] focus:bg-[#FCFCFC] transition-colors duration-150"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#3E4044]">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#3E4044]/18 bg-[#F4F7F9] text-[#1A1D21] placeholder:text-[#7A838C] outline-none focus:border-[#054960] focus:bg-[#FCFCFC] transition-colors duration-150"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#3E4044]">
                  Message
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    intent === "role"
                      ? "Role, team, or interview link..."
                      : "What you want built and your timeline..."
                  }
                  className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#3E4044]/18 bg-[#F4F7F9] text-[#1A1D21] placeholder:text-[#7A838C] outline-none resize-none focus:border-[#054960] focus:bg-[#FCFCFC] transition-colors duration-150"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#054960] text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.18em] uppercase cursor-pointer hover:bg-[#1C1E22] transition-colors duration-200 shadow-[0_10px_24px_rgba(5,73,96,0.28)]"
                >
                  <span>{submitted ? "EMAIL CLIENT OPENED" : "SEND MESSAGE"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#3E4044]/75 hover:text-[#054960] cursor-pointer transition-colors duration-150"
                >
                  BACK TO TOP &uarr;
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Clean 3-Column Verified Directory (Systems + Engineering + Socials) */}
        <div className="py-8 border-t border-[#FCFCFC]/16 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#7DD3FC]">
              LIVE SYSTEMS
            </span>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2">
              {SYSTEM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#E3F4FA] hover:text-[#FCFCFC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#7DD3FC]">
              ENGINEERING
            </span>
            <ul className="flex flex-col gap-2">
              {ENGINEERING_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#E3F4FA] hover:text-[#FCFCFC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#7DD3FC]">
              SOCIALS
            </span>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] text-[#E3F4FA] hover:text-[#FCFCFC] transition-colors duration-150"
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
