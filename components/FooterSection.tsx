"use client";

import { useEffect, useRef, useState } from "react";

type InquiryIntent = "role" | "build";

const EMAIL_ADDRESS = "contact.ahsankhizar@gmail.com";

const MENU_LINKS = [
  { label: "Home", targetId: "top" },
  { label: "Selected Systems", targetId: "discovery" },
  { label: "Industrial Experience", targetId: "experience" },
  { label: "Engineering Workflow", targetId: "workflow" },
  { label: "Education & Honors", targetId: "recognition" },
] as const;

const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com/ahsanbuildsai" },
  { label: "Instagram", href: "https://www.instagram.com/ahsanbuilds.ai/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsankhizar/" },
  { label: "GitHub", href: "https://github.com/ahsankhizar5" },
  { label: "TikTok", href: "https://www.tiktok.com/@ahsanbuildsai" },
  { label: "Facebook", href: "https://www.facebook.com/ahsanbuildsai" },
] as const;

const RESOURCE_LINKS = [
  { label: "VeriVox Live", href: "https://verivox-ai.vercel.app", download: false },
  { label: "DocuSync Live", href: "https://docusynctech.vercel.app", download: false },
  { label: "Resume (PDF)", href: "/Ahsan-Khizar-CV.pdf", download: true },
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
        const shift = (1 - p) * 24;
        horizonBgRef.current.style.transform = `translate3d(0px, ${shift.toFixed(1)}px, 0px) scale(${(1.05 - p * 0.03).toFixed(4)})`;
      }

      if (wordmarkRef.current) {
        const rise = (1 - p) * 38;
        wordmarkRef.current.style.transform = `translate3d(0px, ${rise.toFixed(1)}px, 0px)`;
        wordmarkRef.current.style.opacity = `${(0.55 + p * 0.45).toFixed(3)}`;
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

  const scrollToTarget = (targetId: string) => {
    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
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
      {/* UPPER CTA BAND: Luminous Freezing Blue + Electric Cyan + Ghost Card */}
      {/* =================================================================== */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, #066280 0%, #054960 46%, #092838 100%)",
        }}
      >
        {/* Top-Right Bright Glacier Cyan Light Bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[540px] h-[540px] rounded-full blur-3xl opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(34, 211, 238, 0.20) 48%, rgba(5, 73, 96, 0) 76%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-14 sm:pb-16">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Left Column: Crisp Bright Glacier Ice Pill + Spacious Headline */}
            <div className="lg:col-span-6 flex flex-col items-start gap-7">
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E0F7FF] text-[#053447] shadow-[0_8px_28px_rgba(56,189,248,0.34)] font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase">
                <span className="inline-block w-2 h-2 rounded-full bg-[#00B8D9] shadow-[0_0_8px_#00B8D9]" />
                OPEN TO WORK &middot; ISLAMABAD &middot; REMOTE &amp; RELOCATION
              </span>

              <div className="flex flex-col gap-4">
                <h2
                  className="uppercase leading-[0.88] tracking-[0.015em] text-[clamp(2.35rem,5.4vw,4.35rem)] text-[#FCFCFC]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  LET&apos;S BUILD
                  <br />
                  <span className="text-[#38BDF8]">TOGETHER.</span>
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
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#38BDF8] bg-[#38BDF8] text-[#041E2B] font-mono text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#7DD3FC] hover:border-[#7DD3FC] transition-colors duration-200 shadow-[0_10px_28px_rgba(56,189,248,0.34)]"
                >
                  <span>DOWNLOAD CV</span>
                  <span aria-hidden="true">&darr;</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#7DD3FC]/55 bg-[#042330]/55 backdrop-blur-md text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.13em] uppercase cursor-pointer hover:bg-[#FCFCFC] hover:text-[#054960] hover:border-[#FCFCFC] transition-colors duration-200"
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
                  <div className="inline-flex items-center p-1 rounded-full bg-[#E8F4F8]">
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

                  <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase text-[#0284C7]">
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
                      className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#054960]/18 bg-[#F2F8FB] text-[#1A1D21] placeholder:text-[#7A838C] outline-none focus:border-[#0284C7] focus:bg-[#FCFCFC] transition-colors duration-150"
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
                      className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#054960]/18 bg-[#F2F8FB] text-[#1A1D21] placeholder:text-[#7A838C] outline-none focus:border-[#0284C7] focus:bg-[#FCFCFC] transition-colors duration-150"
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
                    className="w-full px-4 py-2.5 rounded-xl text-[13.5px] border border-[#054960]/18 bg-[#F2F8FB] text-[#1A1D21] placeholder:text-[#7A838C] outline-none resize-none focus:border-[#0284C7] focus:bg-[#FCFCFC] transition-colors duration-150"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#0284C7] text-[#FCFCFC] font-mono text-[10px] font-bold tracking-[0.18em] uppercase cursor-pointer hover:bg-[#054960] transition-colors duration-200 shadow-[0_10px_24px_rgba(2,132,199,0.32)]"
                  >
                    <span>{submitted ? "EMAIL CLIENT OPENED" : "SEND MESSAGE"}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToTarget("top")}
                    className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#3E4044]/75 hover:text-[#0284C7] cursor-pointer transition-colors duration-150"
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
      {/* EXACT SUKOYA-LAYOUT FOOTER IN WEBSITE PALETTE (FREEZING BLUE + ICE) */}
      {/* =================================================================== */}
      <div className="relative w-full bg-[#092838] px-3 sm:px-6 lg:px-8 pb-16 lg:pb-7 pt-2">
        <div className="relative w-full max-w-[1400px] mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-[#7DD3FC]/22 bg-[#080D12] shadow-[0_32px_90px_rgba(0,0,0,0.52)]">
          {/* Parallax Freezing-Blue Twilight Horizon Backdrop */}
          <div
            ref={horizonBgRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/footer-horizon.jpg"
              alt=""
              className="w-full h-full object-cover object-center"
            />
            {/* Deep Foreground Valley Dissolution Matching Sukoya Exact Bottom Contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6, 28, 40, 0.14) 0%, rgba(6, 28, 40, 0.04) 42%, rgba(8, 13, 18, 0.72) 66%, #080D12 90%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 pt-7 sm:pt-9 pb-0 flex flex-col justify-between min-h-[540px] sm:min-h-[640px] lg:min-h-[720px]">
            {/* Top Horizon Row: Minimal Circular Mark (Left) + Two-Tone Motto (Right) */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => scrollToTarget("top")}
                aria-label="Scroll to top"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[1.5px] border-[#FCFCFC]/85 text-[#FCFCFC] hover:bg-[#FCFCFC] hover:text-[#080D12] transition-colors duration-200 cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 17L12 5l7 12" />
                  <path d="M8.5 13h7" />
                </svg>
              </button>

              <p className="text-[12px] sm:text-[15px] font-extrabold tracking-[0.06em] uppercase text-right">
                <span className="text-[#7DD3FC]">SHIP FAST.</span>{" "}
                <span className="text-[#FCFCFC]">BUILD TO LAST.</span>
              </p>
            </div>

            {/* Asymmetric Exact Sukoya 6 / 3 / 3 Directory Grid Sitting Over Dark Foreground */}
            <div className="mt-36 sm:mt-48 lg:mt-56 grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-7">
              {/* MENU (Wide Left Column - 6 of 12 cols just like Sukoya) */}
              <div className="sm:col-span-6 flex flex-col gap-3.5">
                <div className="pb-2.5 border-b border-[#FCFCFC]/45">
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.04em] uppercase text-[#FCFCFC]">
                    MENU
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {MENU_LINKS.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => scrollToTarget(item.targetId)}
                        className="text-[13.5px] sm:text-[14px] text-[#B8C7D2] hover:text-[#FCFCFC] transition-colors duration-150 cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SOCIALS (3 of 12 cols) */}
              <div className="sm:col-span-3 flex flex-col gap-3.5">
                <div className="pb-2.5 border-b border-[#FCFCFC]/45">
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.04em] uppercase text-[#FCFCFC]">
                    SOCIALS
                  </span>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] sm:text-[14px] text-[#B8C7D2] hover:text-[#FCFCFC] transition-colors duration-150"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RESOURCES (3 of 12 cols + Exact Rounded Outline Pill Button Below) */}
              <div className="sm:col-span-3 flex flex-col gap-3.5">
                <div className="pb-2.5 border-b border-[#FCFCFC]/45">
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.04em] uppercase text-[#FCFCFC]">
                    RESOURCES
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {RESOURCE_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        download={link.download ? "Ahsan-Khizar-CV.pdf" : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] sm:text-[14px] text-[#B8C7D2] hover:text-[#FCFCFC] transition-colors duration-150"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={focusContactForm}
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-[#FCFCFC]/65 bg-transparent text-[#FCFCFC] text-[12.5px] font-medium tracking-[0.01em] hover:bg-[#FCFCFC] hover:text-[#080D12] hover:border-[#FCFCFC] transition-colors duration-200 cursor-pointer"
                  >
                    Send a message
                  </button>
                </div>
              </div>
            </div>

            {/* Monumental Flush Bottom-Edge Wordmark (Exact Sukoya Bottom-Lit Silver Fade) */}
            <div className="pt-8 sm:pt-10 pb-0 select-none overflow-hidden -mx-2 sm:-mx-4">
              <p
                ref={wordmarkRef}
                className="uppercase leading-[0.80] tracking-[-0.025em] text-center whitespace-nowrap will-change-transform text-[clamp(2.25rem,11.1vw,9.25rem)] bg-clip-text text-transparent translate-y-[6%]"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundImage:
                    "linear-gradient(180deg, rgba(252, 252, 252, 0.03) 0%, rgba(252, 252, 252, 0.44) 48%, rgba(252, 252, 252, 0.96) 100%)",
                }}
              >
                AHSAN KHIZAR
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
