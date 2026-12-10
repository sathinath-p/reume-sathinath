"use client";

import { memo, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type LouverEntry = {
  title: string;
  meta: string;
  description: string;
};

type LouverCategory = {
  label: string;
  heading: string;
  rows: LouverEntry[];
};

const LOUVER_DATA: LouverCategory[] = [
  {
    label: "Experience",
    heading: "Junior AI Engineer at PetaBytz",
    rows: [
      {
        title: "Junior AI Engineer",
        meta: "Mar 2025 – Present",
        description:
          "PetaBytz Technologies Inc, Hyderabad. AI-assisted procurement, ERP integration and HRMS SaaS.",
      },
      {
        title: "ProcurEx",
        meta: "AI procurement",
        description:
          "RFQ to purchase order with BOM checks, supplier scoring and quote comparison, people approving each step.",
      },
      {
        title: "Voice AI & RAG",
        meta: "ElevenLabs",
        description:
          "Real-time voice answers from the app’s own data, streamed over WebSockets.",
      },
      {
        title: "HRMS SaaS",
        meta: "Django · React",
        description:
          "Multi-tenant attendance, leave, payroll and hiring, plus an HR chatbot and dashboards.",
      },
      {
        title: "ATS Automation",
        meta: "Chrome extension",
        description:
          "LinkedIn job data, AI candidate matching and automated recruiter outreach.",
      },
    ],
  },
  {
    label: "Skills",
    heading: "The toolkit I reach for",
    rows: [
      {
        title: "AI Engineering",
        meta: "9 tools",
        description:
          "LLMs, OpenAI GPT, RAG, LangChain, AI Agents, Prompt Engineering, FAISS, Embeddings, ElevenLabs",
      },
      {
        title: "Backend & Databases",
        meta: "8 tools",
        description:
          "Python, Django, Flask, Node.js, PostgreSQL, MySQL, MongoDB, SQL",
      },
      {
        title: "Frontend",
        meta: "6 tools",
        description:
          "React, Angular 17, JavaScript ES6, HTML5, SCSS, Bootstrap",
      },
      {
        title: "Data & BI",
        meta: "5 tools",
        description: "Power BI, Pandas, Matplotlib, Tableau, Excel",
      },
      {
        title: "Practices",
        meta: "Process",
        description:
          "SDLC, system design, API integration, testing, deployment, Agile/Scrum",
      },
    ],
  },
  {
    label: "Education",
    heading: "Two degrees in computing",
    rows: [
      {
        title: "Master of Computer Applications",
        meta: "2022 – 2024",
        description: "Birla Global University · CGPA 7.94",
      },
      {
        title: "Bachelor of Computer Science",
        meta: "2019 – 2022",
        description: "Khallikote Autonomous College · CGPA 8.46",
      },
    ],
  },
  {
    label: "Certifications",
    heading: "Certified and verified",
    rows: [
      {
        title: "Data Analyst Professional",
        meta: "IBM",
        description: "IBM Data Analyst Professional Certificate",
      },
      {
        title: "Power BI for Data Analysis",
        meta: "Microsoft",
        description: "Dashboards, data modelling and reporting",
      },
      {
        title: "Certified Python Developer Associate",
        meta: "CPDA",
        description: "Python development certification",
      },
      {
        title: "UI Full Stack Development",
        meta: "Naresh i",
        description: "Front-end and full-stack web development",
      },
    ],
  },
];

const STATS = [
  { target: "2+", label: "Years Experience" },
  { target: "4", label: "Platforms Built" },
  { target: "4", label: "Certifications" },
  { target: "2", label: "CS Degrees" },
];

const EXTRUSION_LAYERS = Array.from({ length: 9 }, (_, i) => i);
const COBALT = "#1B30D8";

const RING_PRIMARY = "AI ENGINEER · RAG · VOICE · ".split("");
const RING_SECONDARY =
  "PYTHON  DJANGO  REACT  LANGCHAIN  POSTGRESQL  ELEVENLABS  FAISS  ".split("");

/* ── Split-Flap Airport-Board Stat Digits ── */
const SplitFlapStat = ({
  target,
  label,
  triggered,
  baseIndex,
}: {
  target: string;
  label: string;
  triggered: boolean;
  baseIndex: number;
}) => {
  const chars = target.split("");
  const [digits, setDigits] = useState<string[]>(() =>
    chars.map((ch) => (/\d/.test(ch) ? "0" : ch)),
  );
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!triggered || animatedRef.current) return;
    animatedRef.current = true;

    const timers: ReturnType<typeof setTimeout>[] = [];

    chars.forEach((ch, idx) => {
      if (!/\d/.test(ch)) return;
      const goal = Number(ch);
      if (goal <= 0) return;

      const timer = setTimeout(() => {
        let current = 0;
        const step = () => {
          if (current >= goal) return;
          const el = spanRefs.current[idx];
          current += 1;
          const nextVal = String(current);

          if (el && typeof el.animate === "function") {
            el.animate(
              [
                { transform: "rotateX(0deg)" },
                { transform: "rotateX(-90deg)" },
              ],
              { duration: 105, easing: "ease-in" },
            ).onfinish = () => {
              setDigits((prev) => {
                const copy = [...prev];
                copy[idx] = nextVal;
                return copy;
              });
              el.animate(
                [
                  { transform: "rotateX(90deg)" },
                  { transform: "rotateX(0deg)" },
                ],
                { duration: 105, easing: "ease-out" },
              ).onfinish = step;
            };
          } else {
            setDigits((prev) => {
              const copy = [...prev];
              copy[idx] = nextVal;
              return copy;
            });
            step();
          }
        };
        step();
      }, (baseIndex + idx) * 140);

      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [triggered, baseIndex, chars]);

  return (
    <div>
      <div className="flex gap-1 h-[58px]" style={{ perspective: "300px" }}>
        {chars.map((ch, idx) => {
          const isNumeric = /\d/.test(ch);
          return (
            <span
              key={idx}
              ref={(el) => {
                spanRefs.current[idx] = el;
              }}
              className={`relative w-[42px] rounded-[6px] grid place-items-center font-extrabold text-[34px] leading-none origin-center shadow-xs ${
                isNumeric
                  ? "bg-[#11131C] text-white"
                  : "bg-[#1B30D8] text-white"
              }`}
            >
              {digits[idx]}
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-black/35"
              />
            </span>
          );
        })}
      </div>
      <small className="block mt-2.5 text-[13px] text-[#5A5E6E]">{label}</small>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   02 · ABOUT (Portrait + Orbiting Rings + 3D Word + Split-Flap Stats)
══════════════════════════════════════════════════════════════ */
export const AboutCrateSection = memo(function AboutCrateSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wordRef = useRef<HTMLSpanElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  const mouseRef = useRef({ mx: 0, my: 0 });
  const [statsTriggered, setStatsTriggered] = useState(false);

  /* ── Trigger split-flap stats when scrolled into view ── */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ── 3D Mouse tilt for "intelligent" word and portrait stage (desktop pointer only) ── */
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMouseMove = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      mouseRef.current = { mx, my };
      if (wordRef.current) {
        wordRef.current.style.transform = `rotateY(${mx * 50}deg) rotateX(${-my * 40}deg)`;
      }
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateY(${mx * 16}deg) rotateX(${-my * 8}deg)`;
      }
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  /* ── Rippling 3D dot-grid floor canvas (pauses automatically when off-screen) ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let lastDraw = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const draw = (t: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      if (t - lastDraw >= 32) {
        lastDraw = t;
        ctx.clearRect(0, 0, width, height);
        const { mx, my } = mouseRef.current;
        const fx = mx * 24;
        const fz = 12 + my * 10;
        ctx.fillStyle = COBALT;

        const isMobile = width < 768;
        const stepZ = isMobile ? 2 : 1;
        const stepX = isMobile ? 2 : 1;

        for (let gz = 2; gz <= 22; gz += stepZ) {
          for (let gx = -16; gx <= 16; gx += stepX) {
            const dx = gx - fx * 0.3;
            const dz = gz - fz;
            const dist = Math.hypot(dx, dz);
            const y =
              1.6 +
              Math.sin(dist * 0.8 - t * 0.003) *
                0.35 *
                Math.exp(-dist * 0.08);
            const s = (height * 0.9) / gz;
            const px = width / 2 + gx * s * 0.5;
            const py = height * 0.35 + y * s;
            if (py > height) continue;

            ctx.globalAlpha = Math.min(0.45, (0.9 / gz) * 3) * (1 - gz / 24);
            ctx.beginPath();
            ctx.arc(px, py, Math.max(0.7, (2.4 / gz) * 3), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    const visObs = new IntersectionObserver(
      (entries) => {
        const nextVisible = !!entries[0]?.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(draw);
        } else if (!nextVisible) {
          isVisible = false;
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0.01 },
    );
    visObs.observe(section);

    return () => {
      isVisible = false;
      if (rafId) cancelAnimationFrame(rafId);
      visObs.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 overflow-hidden flex items-center"
    >
      {/* Rippling 3D dot-grid floor */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-[5vw] px-[6vw] lg:px-[7vw] items-center">
        {/* LEFT COLUMN — Kurta Portrait inside Two 3D Orbiting Letter Rings */}
        <div
          className="relative h-[60vh] lg:h-screen flex items-end justify-center"
          style={{ perspective: "1100px" }}
        >
          {/* Soft cobalt radial halo */}
          <div
            aria-hidden
            className="absolute w-[85%] aspect-square bottom-[18%] left-1/2 -translate-x-1/2 rounded-full blur-[10px] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(27,48,216,0.34), transparent 65%)",
            }}
          />

          <div
            ref={stageRef}
            className="relative h-[58vh] lg:h-[86vh] transition-transform duration-400 ease-out"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Kurta Portrait */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sathinath-kurta.png"
              alt="Sathinath Padhi"
              className="relative block h-full w-auto max-w-none object-contain"
              style={{
                transform: "translateZ(0px)",
                filter: "drop-shadow(0 16px 22px rgba(0, 0, 0, 0.22))",
              }}
            />

            {/* Primary Cobalt Orbit Ring (passes in front and behind) */}
            <div
              aria-hidden
              className="hidden sm:block absolute left-1/2 top-[47%] w-0 h-0 pointer-events-none will-change-transform"
              style={
                {
                  transformStyle: "preserve-3d",
                  "--ring-tilt": "-14deg",
                  animation: "orbitSpin 16s linear infinite",
                } as CSSProperties
              }
            >
              {RING_PRIMARY.map((ch, i) => (
                <i
                  key={i}
                  className="not-italic absolute -left-[14px] -top-[24px] w-[28px] text-center font-black text-[36px] lg:text-[40px] leading-[48px] text-[#1B30D8]"
                  style={{
                    transform: `rotateY(${(i * 360) / RING_PRIMARY.length}deg) translateZ(230px)`,
                  }}
                >
                  {ch}
                </i>
              ))}
            </div>

            {/* Secondary Tech Orbit Ring */}
            <div
              aria-hidden
              className="hidden sm:block absolute left-1/2 top-[66%] w-0 h-0 pointer-events-none will-change-transform"
              style={
                {
                  transformStyle: "preserve-3d",
                  "--ring-tilt": "10deg",
                  animation: "orbitSpin 24s linear infinite",
                } as CSSProperties
              }
            >
              {RING_SECONDARY.map((ch, i) => (
                <i
                  key={i}
                  className="not-italic absolute -left-[8px] -top-[10px] w-[16px] text-center font-mono font-medium text-[14px] lg:text-[15px] leading-[20px] text-[#5A5E6E]"
                  style={{
                    transform: `rotateY(${(i * 360) / RING_SECONDARY.length}deg) translateZ(260px)`,
                  }}
                >
                  {ch}
                </i>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Intro, 3D "intelligent", Split-Flap Stats */}
        <div className="py-10 lg:py-0">
          <div className="text-[13px] tracking-[0.22em] text-[#5A5E6E] flex items-center gap-4 font-medium uppercase">
            <b className="text-[#1B30D8]">02</b>
            <i className="w-10 h-px bg-[#5A5E6E]" aria-hidden />
            <span>ABOUT</span>
          </div>

          <h2 className="text-[clamp(36px,3.8vw,60px)] leading-[1.08] tracking-[-0.035em] font-bold mt-[22px] mb-[24px] text-[#11131C]">
            Building{" "}
            <span
              className="inline-block align-bottom"
              style={{ perspective: "600px" }}
            >
              <span
                ref={wordRef}
                className="inline-block relative transition-transform duration-200 ease-out"
                style={{ transformStyle: "preserve-3d" }}
              >
                {EXTRUSION_LAYERS.map((layer) => (
                  <em
                    key={layer}
                    className={`not-italic block ${
                      layer === 0
                        ? "text-[#1B30D8]"
                        : "absolute inset-0 text-[#1B30D8]"
                    } ${layer === 1 ? "text-transparent [-webkit-text-stroke:1px_#1B30D8]" : ""}`}
                    style={{
                      transform: `translateZ(${-layer * 2.2}px)`,
                      opacity:
                        layer === 0 ? 1 : Math.max(0.12, 1 - layer * 0.1),
                    }}
                  >
                    intelligent
                  </em>
                ))}
              </span>
            </span>
            <br />
            systems that solve real enterprise problems.
          </h2>

          <p className="text-[17px] leading-[1.7] text-[#5A5E6E] max-w-[52ch]">
            Junior AI Engineer at PetaBytz Technologies in Hyderabad. I design
            AI-assisted enterprise workflows, build RAG and real-time voice
            applications, integrate ERP systems, and ship full-stack platforms
            across procurement, HRMS, and recruitment.
          </p>

          {/* Split-Flap Airport Board Stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-black/12 mt-11 pt-7"
          >
            {STATS.map((stat, i) => (
              <SplitFlapStat
                key={stat.label}
                target={stat.target}
                label={stat.label}
                triggered={statsTriggered}
                baseIndex={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

/* ══════════════════════════════════════════════════════════════
   03 · BACKGROUND (Dedicated Full-Page 3D Window Louver Slats)
══════════════════════════════════════════════════════════════ */
export const BackgroundLouversSection = memo(function BackgroundLouversSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const [animSeed, setAnimSeed] = useState(0);

  const handleOpenSlat = (idx: number) => {
    if (idx === openIdx) return;
    setOpenIdx(idx);
    setAnimSeed((s) => s + 1);
  };

  return (
    <section
      id="background"
      className="min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 flex items-center py-14 px-6 sm:px-10 md:px-14"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-[13px] tracking-[0.22em] text-[#5A5E6E] flex items-center gap-4 font-medium uppercase mb-3">
              <b className="text-[#1B30D8]">03</b>
              <i className="w-10 h-px bg-[#5A5E6E]" aria-hidden />
              <span>BACKGROUND</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#11131C]">
              Experience, skills, education &amp;{" "}
              <span className="text-[#1B30D8]">credentials</span>.
            </h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#5A5E6E]">
            Click any slat to swing open
          </p>
        </div>

        {/* Full-width 3D Window Louver Slats */}
        <div
          className="flex flex-col md:flex-row gap-3 md:h-[580px]"
          style={{ perspective: "1300px" }}
        >
          {LOUVER_DATA.map((cat, idx) => {
            const isOpen = idx === openIdx;
            const sideClass = isOpen
              ? "is-open"
              : idx < openIdx
                ? "is-left"
                : "is-right";

            return (
              <div
                key={cat.label}
                onClick={() => handleOpenSlat(idx)}
                className={`louver-slat ${sideClass} relative rounded-[14px] overflow-hidden ${
                  isOpen
                    ? "bg-[#F6F7FA] text-[#11131C] border border-black/12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.28)] cursor-default min-h-[420px] md:min-h-0"
                    : "bg-[#11131C] text-white cursor-pointer h-[60px] md:h-auto"
                }`}
              >
                {/* Closed Slat Vertical Label */}
                <div
                  className={`md:absolute md:inset-y-0 md:left-0 md:w-[66px] h-full flex md:flex-col items-center justify-between px-5 md:px-0 md:py-5 transition-opacity duration-300 ${
                    isOpen
                      ? "opacity-0 pointer-events-none hidden md:flex"
                      : "opacity-100"
                  }`}
                >
                  <small className="font-mono text-[11px] opacity-60">
                    0{idx + 1}
                  </small>
                  <b className="font-bold text-[18px] md:text-[22px] tracking-[-0.02em] md:[writing-mode:vertical-rl] md:rotate-180">
                    {cat.label}
                  </b>
                  <small className="font-mono text-[11px] opacity-60">
                    {cat.rows.length}
                  </small>
                </div>

                {/* Opened Slat Content */}
                <div
                  onWheel={(e) => {
                    const el = e.currentTarget;
                    if (el.scrollHeight > el.clientHeight + 4) {
                      e.stopPropagation();
                    }
                  }}
                  className={`md:absolute md:inset-0 p-6 sm:p-8 overflow-y-auto transition-opacity duration-300 ${
                    isOpen
                      ? "opacity-100 delay-400"
                      : "opacity-0 pointer-events-none hidden md:block"
                  }`}
                >
                  <h3 className="font-mono font-medium text-[11px] tracking-[0.16em] text-[#1B30D8] uppercase">
                    0{idx + 1} — {cat.label}
                  </h3>
                  <h4 className="text-[clamp(24px,2.2vw,34px)] font-bold tracking-[-0.04em] leading-[1.08] text-[#11131C] mt-1.5 mb-4">
                    {cat.heading}
                  </h4>

                  <div>
                    {cat.rows.map((row, rIdx) => (
                      <div
                        key={`${cat.label}-${row.title}-${isOpen ? animSeed : "closed"}`}
                        className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 py-2.5 border-t border-black/12 group"
                        style={
                          isOpen
                            ? {
                                transformOrigin: "0 50%",
                                opacity: 0,
                                transform: "rotateY(-70deg) translateX(-20px)",
                                animation:
                                  "louverItemIn 0.65s cubic-bezier(.2,.9,.2,1) forwards",
                                animationDelay: `${0.42 + rIdx * 0.08}s`,
                              }
                            : undefined
                        }
                      >
                        <b className="text-[16px] sm:text-[17px] font-semibold text-[#11131C] group-hover:text-[#1B30D8] transition-colors">
                          {row.title}
                        </b>
                        <span className="font-mono text-[12px] font-medium text-[#5A5E6E] self-center">
                          {row.meta}
                        </span>
                        <p className="col-span-full text-[13.5px] leading-[1.45] text-[#5A5E6E]">
                          {row.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
