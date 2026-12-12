"use client";

import { useEffect, useRef, useState } from "react";

const SYSTEM_LINKS = [
  { label: "VeriVox", href: "https://verivox-ai.vercel.app" },
  { label: "DocuSync", href: "https://docusynctech.vercel.app" },
  { label: "Karobar Saathi", href: "https://ahsankhizar5.github.io/karobar-saathi" },
  { label: "PIGEON", href: "https://ahsankhizar5.github.io/PIGEON_Reproduction/" },
  { label: "Gemini VibeStream", href: "https://gemini-vibestream.vercel.app" },
] as const;

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/ahsankhizar5" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsankhizar5/" },
  { label: "Hugging Face", href: "https://huggingface.co/ahsankhizar" },
  { label: "Kaggle", href: "https://www.kaggle.com/ahsankhizar1" },
  { label: "Email", href: "mailto:ahsankhizar1075@gmail.com" },
] as const;

const ROLE_TAGS = [
  "Applied AI Engineer",
  "Python Backend (FastAPI)",
  "Remote / Lahore",
  "Scoped AI Builds",
] as const;

export function FooterSection() {
  const [revealed, setRevealed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const footerRef = useRef<HTMLElement | null>(null);
  const horizonGlowRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLParagraphElement | null>(null);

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
      { threshold: 0.1 }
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

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Role / Project Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:ahsankhizar1075@gmail.com?subject=${subject}&body=${body}`;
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
      aria-label="Open to roles, contact form, and navigation"
      className="relative w-full overflow-hidden text-[#FCFCFC]"
      style={{
        // Exact Signature Freezing Blue (#054960) Pivot Section matching Ahsan's swatch card!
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

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-14 pb-6 sm:pb-8 flex flex-col justify-between">
        {/* Top Section Heading + Back to Top */}
        <div
          className={`flex flex-wrap items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-[#FCFCFC]/18 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#A4DFEF]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FCFCFC] shadow-[0_0_8px_#FCFCFC]" />
              OPEN TO ROLES &amp; SCOPED BUILDS
            </span>
            <h2
              className="uppercase leading-[0.9] tracking-[0.02em] text-[clamp(1.9rem,4.6vw,3.5rem)] text-[#FCFCFC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              GET IN TOUCH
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

        {/* Main 2-Column Editorial Body: Left Availability & Links | Right Contact Form */}
        <div
          className={`py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-12 scale-[0.97]"
          }`}
        >
          {/* Left Column: Statement, Target Role Tags, and Links */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col items-start gap-5">
              <p className="text-[16px] sm:text-[18.5px] leading-[1.52] font-medium tracking-[-0.01em] max-w-[450px] text-[#FCFCFC]">
                Applied AI and Python backend engineer shipping voice forensics,
                human-in-the-loop developer workflows, and tested ML systems.
              </p>

              {/* Crisp Target Role Pills */}
              <div className="flex flex-wrap gap-2 max-w-[460px]">
                {ROLE_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full border border-[#FCFCFC]/25 bg-[#033647]/60 font-mono text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#EBF6F9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 max-w-[420px]">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#A4DFEF]">
                  LIVE SYSTEMS
                </span>
                <ul className="flex flex-col gap-2">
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
                  PROFILES
                </span>
                <ul className="flex flex-col gap-2">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="text-[13.5px] text-[#DCEEF4] hover:text-[#FCFCFC] transition-colors duration-150"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Frosted Contact Form with Signature Ghost White CTA Pill */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleContactSubmit}
              aria-label="Send a message"
              className="p-6 sm:p-8 rounded-2xl border border-[#FCFCFC]/22 bg-[#033344]/62 backdrop-blur-md flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#B9DCE7]">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/60 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none focus:border-[#FCFCFC] transition-colors duration-150"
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
                    className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/60 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none focus:border-[#FCFCFC] transition-colors duration-150"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#B9DCE7]">
                  Message
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role, project scope, or timeline..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-[13.5px] border border-[#FCFCFC]/22 bg-[#022734]/60 text-[#FCFCFC] placeholder:text-[#7FAAC0] outline-none resize-none focus:border-[#FCFCFC] transition-colors duration-150"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-[#FCFCFC] bg-[#FCFCFC] text-[#054960] font-mono text-[10px] font-bold tracking-[0.18em] uppercase cursor-pointer hover:bg-[#3E4044] hover:border-[#3E4044] hover:text-[#FCFCFC] transition-colors duration-200"
                >
                  <span>{submitted ? "EMAIL CLIENT OPENED" : "SEND MESSAGE"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>

                <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#A4CFD9]">
                  {submitted ? "THANK YOU" : "DIRECT REPLY"}
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Monumental Art-Book Wordmark */}
        <div className="pt-4 sm:pt-8 pb-5 sm:pb-7 select-none overflow-hidden">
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
