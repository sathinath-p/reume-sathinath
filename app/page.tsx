"use client";

export const dynamic = "force-static";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  AboutSection,
  BackgroundLouversSection,
  ServicesSection,
  WorkSection,
  CertificationsSection,
  ContactSection,
} from "@/components/PortfolioSections";

/* ── Live IST Clock (hydration-safe via useSyncExternalStore) ── */
const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribeClock(onStoreChange: () => void) {
  const id = setInterval(onStoreChange, 1000);
  return () => clearInterval(id);
}

function getClockSnapshot() {
  return timeFormatter.format(new Date());
}

function getServerClockSnapshot() {
  return "00:00:00";
}

function useClock() {
  return useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getServerClockSnapshot,
  );
}

/* ── Official Brand SVG Icons ── */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden>
    <path
      fill="#0A66C2"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden>
    <path
      fill="#181717"
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  </svg>
);

const GmailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden>
    <path
      fill="#EA4335"
      d="M2 6.75V18a2 2 0 0 0 2 2h2V9.5L12 14l6-4.5V20h2a2 2 0 0 0 2-2V6.75A2.75 2.75 0 0 0 17.6 4.5L12 8.75 6.4 4.5A2.75 2.75 0 0 0 2 6.75Z"
    />
    <path fill="#4285F4" d="M2 6.75V18a2 2 0 0 0 2 2h2V9.5L2 6.75Z" />
    <path fill="#34A853" d="M22 6.75V18a2 2 0 0 1-2 2h-2V9.5l4-2.75Z" />
    <path
      fill="#FBBC05"
      d="M18 9.5l4-2.75A2.75 2.75 0 0 0 17.6 4.5L12 8.75v5.25l6-4.5Z"
    />
    <path
      fill="#C5221F"
      d="M2 6.75A2.75 2.75 0 0 1 6.4 4.5L12 8.75V14L6 9.5 2 6.75Z"
    />
  </svg>
);

const HEADER_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sathinathp",
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/sathinath-p",
    Icon: GitHubIcon,
  },
  {
    label: "Gmail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=sathinath852@gmail.com",
    Icon: GmailIcon,
  },
];

/* ── Multi-color palette for letter hover & wave ── */
const HOVER_COLORS = [
  "#ff2e63",
  "#ff6b00",
  "#eab308",
  "#10b981",
  "#06b6d4",
  "#6366f1",
  "#a855f7",
  "#ec4899",
  "#0ea5e9",
];

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "background", label: "Background" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

/* ── Wavy Interactive Portrait ── */
const WavyHeroPhoto = () => {
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const progressRef = useRef(0);
  const phaseRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const runWave = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const target = hoveredRef.current ? 1 : 0;
      progressRef.current += (target - progressRef.current) * 0.09;
      phaseRef.current += 0.08;

      const p = progressRef.current;
      const ph = phaseRef.current;

      if (turbRef.current && dispRef.current) {
        const fx = (0.011 + Math.sin(ph) * 0.0028) * p;
        const fy = (0.019 + Math.cos(ph * 0.9) * 0.0035) * p;
        turbRef.current.setAttribute(
          "baseFrequency",
          `${Math.max(0, fx).toFixed(5)} ${Math.max(0, fy).toFixed(5)}`,
        );
        dispRef.current.setAttribute("scale", (20 * p).toFixed(2));
      }

      if (hoveredRef.current || Math.abs(p - target) > 0.002) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pointer-events-none">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <filter id="portrait-wave" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              ref={turbRef}
              type="turbulence"
              baseFrequency="0 0"
              numOctaves="3"
              seed="6"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, scale: hovered ? 1.02 : 1 }}
        transition={{
          opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        }}
        onMouseEnter={() => {
          hoveredRef.current = true;
          setHovered(true);
          runWave();
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          setHovered(false);
          runWave();
        }}
        className="pointer-events-auto cursor-pointer flex items-end justify-center"
        style={{ filter: "url(#portrait-wave)" }}
      >
        <Image
          src="/sathinath.png"
          alt="Sathinath Padhi"
          width={878}
          height={1024}
          priority
          loading="eager"
          className="h-[87vh] w-auto max-w-[95vw] object-contain object-bottom"
        />
      </motion.div>
    </div>
  );
};

const NAME_LETTERS = "SATHINATH".split("");

const LiveClock = () => {
  const time = useClock();
  return (
    <div className="absolute bottom-7 right-6 sm:bottom-9 sm:right-10 z-20 text-right">
      <div className="tabular-nums font-bold tracking-[-0.02em] text-[#111827] leading-none text-[22px] sm:text-[26px] md:text-[30px]">
        {time}
      </div>
      <div className="text-[11.5px] sm:text-[12.5px] font-normal text-[#3f3f46] mt-1.5">
        Hyderabad, India
      </div>
    </div>
  );
};

const Home = () => {
  const mainRef = useRef<HTMLElement | null>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeSectionRef = useRef(0);

  const [activeSection, setActiveSection] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [colorShift, setColorShift] = useState(0);
  const [clickWave, setClickWave] = useState(0);
  const [clickedOrigin, setClickedOrigin] = useState(4);
  const [isWaving, setIsWaving] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const waveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  /* Cycle multi-color shift while hovering a letter */
  useEffect(() => {
    if (hoveredIdx === null) return;
    const id = setInterval(() => {
      setColorShift((c) => (c + 1) % HOVER_COLORS.length);
    }, 280);
    return () => clearInterval(id);
  }, [hoveredIdx]);

  const scrollToSection = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
    const mainEl = mainRef.current;
    const targetEl = sectionRefs.current[clamped];
    if (!mainEl || !targetEl) return;

    activeSectionRef.current = clamped;
    setActiveSection(clamped);
    mainEl.scrollTo({
      top: targetEl.offsetTop,
      behavior: "smooth",
    });
  }, []);

  /* Track active section via IntersectionObserver + keyboard navigation (native wheel/touch stays 100% unblocked) */
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = sectionRefs.current.indexOf(
            entry.target as HTMLDivElement,
          );
          if (idx !== -1 && idx !== activeSectionRef.current) {
            activeSectionRef.current = idx;
            setActiveSection(idx);
          }
        }
      },
      { root: mainEl, threshold: 0.45 },
    );

    sectionRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToSection(activeSectionRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToSection(activeSectionRef.current - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      obs.disconnect();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [scrollToSection]);

  const handleLetterClick = (index: number) => {
    setClickedOrigin(index);
    setClickWave((c) => c + 1);
    setColorShift((c) => (c + 2) % HOVER_COLORS.length);
    setIsWaving(true);
    if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    waveTimerRef.current = setTimeout(() => setIsWaving(false), 780);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("sathinath852@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative w-full h-screen bg-[#e8e9ec] font-inter text-[#111827] overflow-hidden">
      {/* Minimal right-edge section progress rail */}
      <nav
        aria-label="Page sections"
        className="hidden md:flex flex-col items-end gap-2.5 fixed right-6 top-1/2 -translate-y-1/2 z-40"
      >
        {SECTIONS.map((sec, idx) => {
          const isCurrent = activeSection === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(idx)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2 cursor-pointer py-0.5"
            >
              <span
                className={`text-[10px] font-medium tracking-wider transition-opacity ${
                  isCurrent
                    ? "opacity-100 text-[#1437e8]"
                    : "opacity-0 group-hover:opacity-100 text-[#52525b]"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-200 ${
                  isCurrent
                    ? "w-5 bg-[#1437e8]"
                    : "w-2.5 bg-black/25 group-hover:w-4 group-hover:bg-black/60"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Main scroll container */}
      <main
        ref={mainRef}
        className="w-full h-screen overflow-y-auto overscroll-y-contain"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {/* ═══ 01 · HERO ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          id="hero"
          className="relative w-full h-screen overflow-hidden bg-[#e8e9ec] select-none"
        >
          {/* Top header bar — social brand icons pinned right */}
          <header className="relative z-30 flex items-center justify-end px-6 sm:px-10 md:px-11 pt-6 sm:pt-7">
            <nav
              aria-label="Social links"
              className="flex items-center gap-x-2 sm:gap-x-3"
            >
              {HEADER_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-black/10 text-[12px] sm:text-[13px] font-medium text-[#18181b] hover:border-[#1437e8]/40 transition-colors"
                >
                  <item.Icon />
                  <span className="hidden sm:inline">{item.label}</span>
                </a>
              ))}
            </nav>
          </header>

          {/* Giant interactive name — multi-color hover + 3D wave */}
          <div
            className="absolute inset-x-0 top-[47%] -translate-y-1/2 z-0 flex items-center justify-center px-3"
            style={{ perspective: 900 }}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div
              className="flex items-center justify-center"
              style={{ gap: "0.055em" }}
            >
              {NAME_LETTERS.map((ch, i) => {
                const dist =
                  hoveredIdx === null ? 99 : Math.abs(hoveredIdx - i);
                const isHovered = dist === 0;
                const isNear = dist === 1;
                const isFar = dist === 2;
                const waveDelay = Math.abs(i - clickedOrigin) * 0.045;

                const activeColor =
                  HOVER_COLORS[(i + colorShift) % HOVER_COLORS.length];
                const nearColor =
                  HOVER_COLORS[(i + colorShift + 2) % HOVER_COLORS.length];
                const farColor =
                  HOVER_COLORS[(i + colorShift + 4) % HOVER_COLORS.length];

                const targetColor = isHovered
                  ? activeColor
                  : isNear
                    ? nearColor
                    : isFar
                      ? farColor
                      : "#1437e8";

                return (
                  <motion.span
                    key={`${i}-${clickWave}`}
                    initial={
                      clickWave > 0
                        ? { y: 0, rotateY: 0, scale: 1 }
                        : { opacity: 0, y: 42, rotateX: -35 }
                    }
                    animate={
                      isWaving
                        ? {
                            opacity: 1,
                            y: [0, -28, 0],
                            rotateY: [0, 360],
                            scale: [1, 1.2, 1],
                            color: ["#1437e8", activeColor, "#1437e8"],
                            transition: {
                              delay: waveDelay,
                              duration: 0.58,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }
                        : {
                            opacity: 1,
                            y: isHovered ? -22 : isNear ? -10 : isFar ? -4 : 0,
                            rotateX: isHovered ? -20 : isNear ? -10 : 0,
                            rotateY: isHovered
                              ? 16
                              : isNear && hoveredIdx !== null
                                ? (i - hoveredIdx) * 8
                                : 0,
                            scale: isHovered
                              ? 1.18
                              : isNear
                                ? 1.07
                                : isFar
                                  ? 1.02
                                  : 1,
                            color: targetColor,
                            textShadow: isHovered
                              ? `0 24px 44px ${activeColor}66`
                              : isNear
                                ? `0 12px 24px ${nearColor}40`
                                : "0 0 0 rgba(20,55,232,0)",
                            transition:
                              hoveredIdx === null
                                ? {
                                    delay: clickWave > 0 ? 0 : i * 0.035,
                                    type: "spring",
                                    stiffness: 320,
                                    damping: 22,
                                  }
                                : {
                                    type: "spring",
                                    stiffness: 520,
                                    damping: 20,
                                  },
                          }
                    }
                    onMouseEnter={() => {
                      setHoveredIdx(i);
                      setColorShift((c) => (c + 1) % HOVER_COLORS.length);
                    }}
                    onClick={() => handleLetterClick(i)}
                    className="inline-block cursor-pointer uppercase"
                    style={{
                      transformStyle: "preserve-3d",
                      fontFamily:
                        "Impact, var(--font-anton-family), 'Arial Black', sans-serif",
                      fontWeight: 400,
                      fontSize: "clamp(48px, 15.8vw, 250px)",
                      lineHeight: 0.92,
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </div>
          </div>

          {/* Center portrait with wavy hover effect */}
          <WavyHeroPhoto />

          {/* Bottom-left: Human-crafted editorial Hire Me + minimal contact reveal */}
          <div className="absolute bottom-7 left-6 sm:bottom-9 sm:left-10 z-30">
            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-3 border-l-2 border-[#1437e8] bg-white/95 backdrop-blur-sm px-4 py-3 shadow-sm max-w-[290px]"
                >
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <a
                      href="mailto:sathinath852@gmail.com?subject=Hiring%20Inquiry"
                      className="text-[13px] font-medium text-[#111827] hover:text-[#1437e8] underline underline-offset-4 truncate"
                    >
                      sathinath852@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={() => setContactOpen(false)}
                      aria-label="Close contact options"
                      className="text-xs text-[#71717a] hover:text-[#111827] cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mb-2">
                    <a
                      href="tel:+917847860292"
                      className="text-[12.5px] font-medium text-[#111827] hover:text-[#1437e8] transition-colors"
                    >
                      +91 7847860292
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#52525b]">
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=sathinath852@gmail.com"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:text-[#1437e8] transition-colors"
                    >
                      Gmail ↗
                    </a>
                    <span aria-hidden>·</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="hover:text-[#1437e8] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? "Copied" : "Copy email"}
                    </button>
                    <span aria-hidden>·</span>
                    <button
                      type="button"
                      onClick={() => {
                        setContactOpen(false);
                        scrollToSection(6);
                      }}
                      className="hover:text-[#1437e8] transition-colors cursor-pointer"
                    >
                      Message ↓
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setContactOpen((prev) => !prev)}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] hover:bg-[#1437e8] text-white text-[13px] font-medium tracking-tight transition-colors duration-200 cursor-pointer"
            >
              <span>Hire Me</span>
              <span
                aria-hidden
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </button>
          </div>

          {/* Bottom-center clean scroll cue */}
          <button
            type="button"
            onClick={() => scrollToSection(1)}
            aria-label="Scroll to About section"
            className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-7 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-white/80 hover:bg-white border border-black/10 text-[11px] font-medium text-[#18181b] hover:text-[#1437e8] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <span aria-hidden>↓</span>
          </button>

          {/* Bottom-right live clock & location */}
          <LiveClock />
        </div>

        {/* ═══ 02 · ABOUT ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
        >
          <AboutSection />
        </div>

        {/* ═══ 03 · BACKGROUND LOUVERS ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
        >
          <BackgroundLouversSection />
        </div>

        {/* ═══ 04 · SERVICES ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
        >
          <ServicesSection />
        </div>

        {/* ═══ 05 · WORK ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
        >
          <WorkSection />
        </div>

        {/* ═══ 06 · CERTIFICATIONS ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
        >
          <CertificationsSection />
        </div>

        {/* ═══ 07 · CONTACT ═══ */}
        <div
          ref={(el) => {
            sectionRefs.current[6] = el;
          }}
        >
          <ContactSection />
        </div>
      </main>
    </div>
  );
};

export default Home;
