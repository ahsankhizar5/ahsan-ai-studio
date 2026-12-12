"use client";

import { useEffect, useRef, useState } from "react";

type InquiryIntent = "role" | "build";

const EMAIL_ADDRESS = "contact.ahsankhizar@gmail.com";

const SYSTEM_LINKS = [
  { label: "VeriVox", href: "https://verivox-ai.vercel.app" },
  { label: "DocuSync", href: "https://docusynctech.vercel.app" },
  { label: "Karobar Saathi", href: "https://ahsankhizar5.github.io/karobar-saathi" },
  { label: "PIGEON", href: "https://ahsankhizar5.github.io/PIGEON_Reproduction/" },
  { label: "Gemini VibeStream", href: "https://gemini-vibestream.vercel.app" },
] as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsankhizar/" },
  { label: "GitHub", href: "https://github.com/ahsankhizar5" },
  { label: "X / Twitter", href: "https://x.com/ahsanbuildsai" },
  { label: "Instagram", href: "https://www.instagram.com/ahsanbuilds.ai/" },
  { label: "TikTok", href: "https://www.tiktok.com/@ahsanbuildsai" },
  { label: "Facebook", href: "https://www.facebook.com/ahsanbuildsai" },
] as const;

const RESOURCE_LINKS = [
  { label: "Resume (PDF)", href: "/Ahsan-Khizar-CV.pdf", download: true },
  { label: "Hugging Face", href: "https://huggingface.co/ahsankhizar", download: false },
  { label: "Kaggle", href: "https://www.kaggle.com/ahsankhizar1", download: false },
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
  const horizonBgRef = useRef<HTMLDivElement | null>(null);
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
      { threshold: 0.06 }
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
      const p = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(1, rect.height * 0.92)));

      if (horizonBgRef.current) {
        const shift = (1 - p) * 28;
        horizonBgRef.current.style.transform = `translate3d(0px, ${shift.toFixed(1)}px, 0px) scale(${(1.06 - p * 0.04).toFixed(4)})`;
      }

      if (wordmarkRef.current) {
        const rise = (1 - p) * 42;
        wordmarkRef.current.style.transform = `translate3d(0px, ${rise.toFixed(1)}px, 0px)`;
        wordmarkRef.current.style.opacity = `${(0.5 + p * 0.5).toFixed(3)}`;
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

  const focusContactForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameInputRef.current?.focus(), 420);
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      aria-label="Open to roles, contact form, and twilight horizon footer"
      className="relative w-full overflow-hidden text-[#FCFCFC]"
    >
      {/* =================================================================== */}
      {/* UPPER CTA BAND: Luminous Freezing Blue + Pure Ghost White Form Card */}
      {/* =================================================================== */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, #065E7B 0%, #054960 48%, #0A2A3A 100%)",
        }}
      >
        {/* Top-Right Vibrant Glacier Cyan Light Bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.38) 0%, rgba(251, 191, 36, 0.14) 52%, rgba(5, 73, 96, 0) 76%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-14 sm:pb-20">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Left Column: Crisp Warm-Gold Availability Pill + Spacious Headline */}
            <div className="lg:col-span-6 flex flex-col items-start gap-7">
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FEF3C7] text-[#09202D] shadow-[0_8px_24px_rgba(251,191,36,0.28)] font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase">
                <span className="inline-block w-2 h-2 rounded-full bg-[#059669] shadow-[0_0_8px_#059669]" />
                OPEN TO WORK &middot; ISLAMABAD &middot; REMOTE &amp; RELOCATION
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

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/Ahsan-Khizar-CV.pdf"
                  download="Ahsan-Khizar-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#FBBF24] bg-[#FBBF24] text-[#091319] font-mono text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#FDE68A] hover:border-[#FDE68A] transition-colors duration-200 shadow-[0_10px_28px_rgba(251,191,36,0.26)]"
                >
                  <span>DOWNLOAD CV</span>
                  <span aria-hidden="true">&darr;</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#FCFCFC]/35 bg-[#042330]/55 backdrop-blur-md text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.13em] uppercase cursor-pointer hover:bg-[#FCFCFC] hover:text-[#054960] hover:border-[#FCFCFC] transition-colors duration-200"
                >
                  <span>{copiedEmail ? "COPIED TO CLIPBOARD" : EMAIL_ADDRESS}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Pure Ghost White (#FCFCFC) Floating Inquiry Card */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleContactSubmit}
                aria-label="Send a message"
                className="p-6 sm:p-8 rounded-3xl bg-[#FCFCFC] text-[#1A1D21] shadow-[0_32px_84px_rgba(4,20,30,0.46)] flex flex-col gap-5"
              >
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
                        ? "Role, team, location, or interview link..."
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
        </div>
      </div>

      {/* =================================================================== */}
      {/* LOWER TWILIGHT HORIZON FOOTER (Atmospheric Dusk Skyline + Wordmark) */}
      {/* =================================================================== */}
      <div className="relative w-full bg-[#090D12] overflow-hidden">
        {/* Parallax Graded Twilight Horizon Canvas */}
        <div
          ref={horizonBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/footer-horizon.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-95"
          />
          {/* Seamless top dissolution from Freezing Blue CTA (#0A2A3A) into starry dusk sky */}
          <div
            className="absolute inset-x-0 top-0 h-44 sm:h-52"
            style={{
              background:
                "linear-gradient(180deg, #0A2A3A 0%, rgba(10, 42, 58, 0.82) 32%, rgba(10, 42, 58, 0.35) 66%, rgba(10, 42, 58, 0) 100%)",
            }}
          />
          {/* Deep foreground valley veil keeping links + giant metallic wordmark razor-legible */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(9, 13, 18, 0.04) 0%, rgba(9, 13, 18, 0.16) 44%, rgba(9, 13, 18, 0.78) 68%, #090D12 92%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-6 sm:pb-8 flex flex-col justify-between min-h-[540px] sm:min-h-[620px] lg:min-h-[680px]">
          {/* Top Horizon Corners: Minimal Geometric AK Emblem + Editorial Motto */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of Ahsan Khizar portfolio"
              className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FDE68A]/75 text-[#FDE68A] hover:bg-[#FDE68A] hover:text-[#090D12] transition-colors duration-200 cursor-pointer"
            >
              <span className="font-mono text-[11px] font-extrabold tracking-[0.06em]">
                AK
              </span>
            </button>

            <p className="font-mono text-[11px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-right">
              <span className="text-[#FDBA74]">SHIP FAST.</span>{" "}
              <span className="text-[#FCFCFC]">BUILD TO LAST.</span>
            </p>
          </div>

          {/* Mid-Lower Valley Directory: 3 Clean Hairline-Divided Columns */}
          <div className="mt-28 sm:mt-40 lg:mt-48 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12">
            {/* Column 1: SYSTEMS */}
            <div className="flex flex-col gap-4">
              <div className="pb-2.5 border-b border-[#FCFCFC]/35">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#FCFCFC]">
                  SYSTEMS
                </span>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5">
                {SYSTEM_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#C8D5DE] hover:text-[#FCFCFC] transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: SOCIALS */}
            <div className="flex flex-col gap-4">
              <div className="pb-2.5 border-b border-[#FCFCFC]/35">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#FCFCFC]">
                  SOCIALS
                </span>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#C8D5DE] hover:text-[#FCFCFC] transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: RESOURCES + Pill Action Button */}
            <div className="flex flex-col gap-4">
              <div className="pb-2.5 border-b border-[#FCFCFC]/35">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#FCFCFC]">
                  RESOURCES
                </span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {RESOURCE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      download={link.download ? "Ahsan-Khizar-CV.pdf" : undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#C8D5DE] hover:text-[#FCFCFC] transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={focusContactForm}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-[#FCFCFC]/55 bg-[#090D12]/45 backdrop-blur-sm text-[#FCFCFC] text-[12px] font-medium tracking-[0.02em] hover:bg-[#FCFCFC] hover:text-[#090D12] hover:border-[#FCFCFC] transition-colors duration-200 cursor-pointer"
                >
                  Send a message
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Edge Monumental Vertical-Fade Wordmark */}
          <div className="pt-10 sm:pt-12 pb-3 select-none overflow-hidden">
            <p
              ref={wordmarkRef}
              className="uppercase leading-[0.84] tracking-[-0.02em] text-center whitespace-nowrap will-change-transform text-[clamp(2.1rem,10.5vw,7.9rem)] bg-clip-text text-transparent"
              style={{
                fontFamily: "var(--font-display)",
                backgroundImage:
                  "linear-gradient(180deg, rgba(252, 252, 252, 0.08) 0%, rgba(252, 252, 252, 0.56) 46%, rgba(252, 252, 252, 0.96) 100%)",
              }}
            >
              AHSAN KHIZAR
            </p>
          </div>

          {/* Crisp Single-Line Colophon */}
          <div className="pt-3 pb-12 lg:pb-0 border-t border-[#FCFCFC]/14 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.18em] uppercase text-[#8FA2AE]">
            <span>&copy; 2026 AHSAN KHIZAR</span>
            <span>{EMAIL_ADDRESS}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
