"use client";

import { memo, useEffect, useRef, useState } from "react";
import * as THREE from "three";

export {
  AboutCrateSection as AboutSection,
  BackgroundLouversSection,
} from "@/components/AboutCrateSection";

const COBALT_HEX = 0x1b30d8;

/* ── Shared Section Eyebrow ── */
const SectionLabel = ({ num, title }: { num: string; title: string }) => (
  <div className="text-[13px] tracking-[0.22em] text-[#5A5E6E] flex items-center gap-4 font-medium uppercase">
    <b className="text-[#1B30D8]">{num}</b>
    <i className="w-10 h-px bg-[#5A5E6E]" aria-hidden />
    <span>{title}</span>
  </div>
);

/* ── Helper: Create a Three.js Scene + ResizeObserver ── */
function setupThreeCanvas(canvas: HTMLCanvasElement, camZ: number) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = camZ;

  scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(4, 6, 5);
  scene.add(dirLight);

  const pointLight = new THREE.PointLight(0x8fa0ff, 0.85, 30);
  pointLight.position.set(-5, -3, 4);
  scene.add(pointLight);

  const fit = () => {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  fit();

  return { renderer, scene, camera, ro };
}

/* ── Helper: Run rAF loop ONLY while canvas is visible on screen ── */
function startVisibleLoop(
  target: HTMLElement,
  onFrame: (now: number) => void,
) {
  let rafId = 0;
  let visible = false;

  const loop = (now: number) => {
    if (!visible) {
      rafId = 0;
      return;
    }
    onFrame(now);
    rafId = requestAnimationFrame(loop);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const next = !!entries[0]?.isIntersecting;
      if (next && !visible) {
        visible = true;
        rafId = requestAnimationFrame(loop);
      } else if (!next) {
        visible = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    },
    { threshold: 0.01 },
  );

  obs.observe(target);

  return () => {
    visible = false;
    if (rafId) cancelAnimationFrame(rafId);
    obs.disconnect();
  };
}

/* ══════════════════════════════════════════════════════════════
   04 · SERVICES (Domino 3D Tiles + Orbiting Three.js Service Blocks)
══════════════════════════════════════════════════════════════ */
const SERVICES = [
  {
    num: "01",
    title: "AI Engineering",
    description:
      "LLM applications, RAG pipelines, autonomous agents, and conversational voice AI with OpenAI, LangChain, and ElevenLabs.",
  },
  {
    num: "02",
    title: "Procurement Automation",
    description:
      "End-to-end AI procurement workflows: RFQ intake, BOM validation, supplier discovery, quote comparison, and PO drafting.",
  },
  {
    num: "03",
    title: "Full-Stack Development",
    description:
      "Scalable multi-tenant web platforms built with Python, Django, React, Next.js, and PostgreSQL.",
  },
  {
    num: "04",
    title: "ERP & API Integration",
    description:
      "REST APIs, webhooks, scheduled jobs, and UiPath RPA pipelines connecting ERP and third-party enterprise systems.",
  },
  {
    num: "05",
    title: "Data & Business Intelligence",
    description:
      "SQL analytics, Power BI dashboards, KPI reporting, and clear operational and financial data visibility.",
  },
];

export const ServicesSection = memo(function ServicesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(-1);
  const [inView, setInView] = useState(false);
  const [settled, setSettled] = useState(false);

  /* Domino reveal on scroll into view */
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setSettled(true), 1300);
    return () => clearTimeout(t);
  }, [inView]);

  /* Three.js Orbiting Service Blocks */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};

    try {
      const { renderer, scene, camera, ro } = setupThreeCanvas(canvas, 9);
      const group = new THREE.Group();
      scene.add(group);

      const blocks: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>[] =
        [];
      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];

      const boxGeo = new THREE.BoxGeometry(1, 1, 1);
      geometries.push(boxGeo);

      const restColor = new THREE.Color(0xc9ccd6);
      const activeColor = new THREE.Color(COBALT_HEX);

      for (let i = 0; i < 5; i++) {
        const mat = new THREE.MeshStandardMaterial({
          color: 0xc9ccd6,
          metalness: 0.2,
          roughness: 0.35,
        });
        materials.push(mat);
        const mesh = new THREE.Mesh(boxGeo, mat);
        const angle = (i / 5) * Math.PI * 2;
        mesh.position.set(Math.cos(angle) * 2.4, 0, Math.sin(angle) * 2.4);
        mesh.userData = { s: 1 };
        group.add(mesh);
        blocks.push(mesh);
      }

      const coreGeo = new THREE.IcosahedronGeometry(0.8, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: COBALT_HEX,
        flatShading: true,
        metalness: 0.3,
        roughness: 0.3,
      });
      geometries.push(coreGeo);
      materials.push(coreMat);

      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);
      group.rotation.x = 0.45;

      const stopLoop = startVisibleLoop(canvas, (now) => {
        const t = now / 1000;
        group.rotation.y = t * 0.35;
        core.rotation.x = t * 0.6;
        core.rotation.z = t * 0.4;

        blocks.forEach((m, i) => {
          const on = i === hoveredRef.current;
          const target = on ? 1.7 : 1;
          m.userData.s += (target - m.userData.s) * 0.1;
          m.scale.setScalar(m.userData.s);
          m.rotation.x = t * 0.8 + i;
          m.rotation.y = t * 0.5 + i;
          m.position.y = Math.sin(t * 1.3 + i) * 0.35;
          m.material.color.lerp(on ? activeColor : restColor, 0.1);
        });

        renderer.render(scene, camera);
      });

      cleanup = () => {
        stopLoop();
        ro.disconnect();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
      };
    } catch {
      // WebGL unavailable fallback
    }

    return cleanup;
  }, []);

  const handleJumpContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 py-[12vh] px-[7vw] flex flex-col justify-center"
    >
      <div className="flex flex-wrap items-end justify-between gap-7 mb-[6vh]">
        <div>
          <SectionLabel num="04" title="SERVICES" />
          <h2 className="text-[clamp(36px,4.2vw,64px)] tracking-[-0.04em] font-bold leading-[1.05] mt-[18px] text-[#11131C]">
            From AI pipelines to <em className="not-italic text-[#1B30D8]">ERP</em>.
          </h2>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden
          className="flex-1 min-w-[220px] h-[200px] sm:h-[220px] block"
        />

        <p className="text-[15px] leading-[1.6] text-[#5A5E6E] max-w-[40ch]">
          Practical engineering across model orchestration, backend systems, and
          production interfaces.
        </p>
      </div>

      {/* Domino 3D Tile Grid */}
      <div
        ref={gridRef}
        className={`service-grid ${inView ? "is-in" : ""} grid grid-cols-1 md:grid-cols-3 border-l border-t border-black/12`}
        style={{ perspective: "1400px" }}
      >
        {SERVICES.map((service, i) => (
          <div
            key={service.num}
            onMouseEnter={() => {
              hoveredRef.current = i;
            }}
            onMouseLeave={() => {
              hoveredRef.current = -1;
            }}
            style={{ transitionDelay: settled ? "0s" : `${i * 0.11}s` }}
            className="service-tile group relative min-h-[235px] px-8 pt-9 pb-10 border-r border-b border-black/12 bg-white hover:bg-[#F6F7FA]"
          >
            <span className="font-mono text-[12px] tracking-[0.06em] text-[#1B30D8]">
              {service.num}
            </span>
            <h3 className="text-[23px] font-bold tracking-[-0.03em] text-[#11131C] mt-6 mb-3">
              {service.title}
            </h3>
            <p className="text-[14.5px] leading-[1.6] text-[#5A5E6E]">
              {service.description}
            </p>
            <span
              aria-hidden
              className="pointer-events-none absolute right-5 bottom-1 text-[104px] font-extrabold tracking-[-0.06em] text-[#1B30D8] opacity-0 translate-y-5 group-hover:opacity-[0.08] group-hover:translate-y-0 transition-all duration-500 leading-none"
            >
              {service.num}
            </span>
          </div>
        ))}

        {/* 6th Dark CTA Tile */}
        <div
          style={{ transitionDelay: settled ? "0s" : "0.55s" }}
          className="service-tile relative min-h-[235px] px-8 pt-9 pb-10 border-r border-b border-black/12 bg-[#11131C] text-white flex flex-col justify-between"
        >
          <span className="font-mono text-[12px] tracking-[0.06em] text-white/70">
            Have a project?
          </span>
          <a
            href="#contact"
            onClick={handleJumpContact}
            className="text-[28px] font-bold tracking-[-0.03em] text-white hover:text-blue-300 transition-colors"
          >
            Let’s talk →
          </a>
        </div>
      </div>
    </section>
  );
});

/* ══════════════════════════════════════════════════════════════
   05 · SELECTED WORK (Folded Paper Accordion Unfolding on Scroll)
══════════════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    num: "01",
    subtitle: "PetaBytz · AI Procurement & ERP",
    title: "ProcurEx",
    description:
      "RFQ to purchase order, end to end. AI checks BOMs, discovers and scores suppliers, compares quotes, and drafts POs with human approval at every step.",
    tags: ["LLMs", "REST & Webhooks", "UiPath RPA"],
    link: "https://github.com/sathinath-p",
  },
  {
    num: "02",
    subtitle: "Real-Time Conversational Platform",
    title: "Voice AI",
    description:
      "Speak directly with a web app and get answers grounded in its own data. Voice, LLM inference, and retrieval stream together over WebSockets.",
    tags: ["ElevenLabs", "RAG", "WebSockets"],
    link: "https://github.com/sathinath-p",
  },
  {
    num: "03",
    subtitle: "Multi-Tenant Enterprise SaaS",
    title: "HRMS",
    description:
      "Attendance, leave, payroll, hiring, and offer letters for multiple organizations on one platform, paired with an internal HR assistant.",
    tags: ["Django", "React", "PostgreSQL", "LangChain"],
    link: "https://github.com/sathinath-p",
  },
  {
    num: "04",
    subtitle: "Recruitment Automation",
    title: "ATS",
    description:
      "Chrome extension that extracts LinkedIn job data, matches candidates with AI scoring, and automates structured recruiter outreach.",
    tags: ["Chrome Extension", "AI Matching", "APIs"],
    link: "https://github.com/sathinath-p",
  },
];

export const WorkSection = memo(function WorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [unfolded, setUnfolded] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setUnfolded(true);
        } else {
          setUnfolded(false);
          setSettled(false);
        }
      },
      { threshold: 0.2 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!unfolded) return;
    const t = setTimeout(() => setSettled(true), 1000);
    return () => clearTimeout(t);
  }, [unfolded]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 px-[7vw] py-14 flex flex-col justify-center"
    >
      <div className="w-full">
        <div>
          <SectionLabel num="05" title="SELECTED WORK" />
          <h2 className="text-[clamp(36px,4.2vw,64px)] tracking-[-0.04em] font-bold leading-[1.05] mt-[18px] text-[#11131C]">
            Platforms built <em className="not-italic text-[#1B30D8]">2025 – now</em>.
          </h2>
        </div>

        {/* Folded-paper project strip that unfolds smoothly when scrolled into view */}
        <div
          className="mt-8 md:mt-[5vh] space-y-3 md:space-y-0"
          style={{ perspective: "1600px" }}
        >
          {PROJECTS.map((project, i) => {
            const isOdd = i % 2 === 1;
            const foldState = unfolded
              ? "is-unfolded"
              : isOdd
                ? "is-folded-odd"
                : i > 0
                  ? "is-folded-even is-folded-even-spaced"
                  : "is-folded-even";

            return (
              <a
                key={project.num}
                href={project.link}
                target="_blank"
                rel="noreferrer noopener"
                style={{
                  transitionDelay:
                    unfolded && !settled ? `${i * 95}ms` : "0ms",
                }}
                className={`work-panel ${foldState} group relative grid grid-cols-[54px_1fr] md:grid-cols-[70px_1.1fr_1fr_auto] items-center gap-5 md:gap-7 px-6 md:px-8 py-6 md:py-0 md:h-[156px] bg-[#F6F7FA] hover:bg-white border border-black/12`}
              >
                {/* Fold lighting shade */}
                <span
                  aria-hidden
                  style={{
                    opacity: unfolded ? 0 : isOdd ? 0.18 : 0.07,
                    transitionDelay:
                      unfolded && !settled ? `${i * 95}ms` : "0ms",
                  }}
                  className="work-panel-shade pointer-events-none absolute inset-0 bg-black"
                />

                <span className="text-[40px] md:text-[52px] font-extrabold tracking-[-0.06em] text-[#1B30D8] leading-none">
                  {project.num}
                </span>

                <div>
                  <small className="block font-mono text-[11.5px] tracking-[0.06em] text-[#5A5E6E] mb-1.5">
                    {project.subtitle}
                  </small>
                  <h3 className="text-[28px] md:text-[42px] font-bold tracking-[-0.04em] leading-none text-[#11131C] group-hover:text-[#1B30D8] transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="hidden md:block text-[14.5px] leading-[1.55] text-[#5A5E6E]">
                  {project.description}
                </p>

                <div className="hidden md:flex flex-col gap-1.5 items-end">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] tracking-[0.06em] bg-white border border-black/8 px-2.5 py-1 text-[#11131C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
});

/* ══════════════════════════════════════════════════════════════
   06 · CERTIFICATIONS (3D Flip Rows + Spinning Three.js Medal)
══════════════════════════════════════════════════════════════ */
const CERTIFICATIONS = [
  {
    issuer: "IBM",
    title: "Data Analyst Professional Certificate",
    desc: "Data analysis, SQL, Python and visualisation",
  },
  {
    issuer: "MICROSOFT",
    title: "Power BI for Data Analysis",
    desc: "Data modelling, DAX and interactive dashboards",
  },
  {
    issuer: "CPDA",
    title: "Certified Python Developer Associate",
    desc: "Core Python development and best practices",
  },
  {
    issuer: "NARESH I TECHNOLOGIES",
    title: "UI Full Stack Development",
    desc: "Front-end and full-stack web development",
  },
];

export const CertificationsSection = memo(function CertificationsSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawFaceRef = useRef<((name: string) => void) | null>(null);
  const spinRef = useRef(0);
  const [openRows, setOpenRows] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};

    try {
      const { renderer, scene, camera, ro } = setupThreeCanvas(canvas, 6);

      const texCanvas = document.createElement("canvas");
      texCanvas.width = texCanvas.height = 512;
      const tx = texCanvas.getContext("2d");
      const tex = new THREE.CanvasTexture(texCanvas);

      const paintFace = (name: string) => {
        if (!tx) return;
        tx.save();
        tx.translate(256, 256);
        tx.rotate(-Math.PI / 2);
        tx.translate(-256, -256);

        tx.fillStyle = "#1B30D8";
        tx.fillRect(0, 0, 512, 512);
        tx.strokeStyle = "rgba(255,255,255,0.55)";
        tx.lineWidth = 6;
        tx.beginPath();
        tx.arc(256, 256, 215, 0, Math.PI * 2);
        tx.stroke();
        tx.setLineDash([4, 10]);
        tx.beginPath();
        tx.arc(256, 256, 190, 0, Math.PI * 2);
        tx.stroke();
        tx.setLineDash([]);
        tx.fillStyle = "#ffffff";
        tx.textAlign = "center";
        tx.font = "700 26px Inter, sans-serif";
        tx.fillText("VERIFIED", 256, 170);

        let fontSize = 86;
        tx.font = `800 ${fontSize}px Inter, sans-serif`;
        while (tx.measureText(name).width > 340 && fontSize > 28) {
          fontSize -= 4;
          tx.font = `800 ${fontSize}px Inter, sans-serif`;
        }
        tx.fillText(name, 256, 256 + fontSize / 3);
        tx.font = "500 24px monospace";
        tx.fillText("★ CERTIFIED ★", 256, 360);
        tx.restore();
        tex.needsUpdate = true;
      };

      paintFace("SP");
      drawFaceRef.current = paintFace;

      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xd8dbe6,
        metalness: 0.8,
        roughness: 0.25,
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        metalness: 0.25,
        roughness: 0.4,
      });
      const coinGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.2, 72);
      const coin = new THREE.Mesh(coinGeo, [rimMat, faceMat, faceMat]);
      coin.rotation.x = Math.PI / 2;

      const group = new THREE.Group();
      group.add(coin);
      scene.add(group);

      const stopLoop = startVisibleLoop(canvas, (now) => {
        const t = now / 1000;
        const delta = spinRef.current * 0.08;
        spinRef.current -= delta;
        group.rotation.y = Math.sin(t * 0.8) * 0.5 + spinRef.current;
        group.rotation.x = Math.sin(t * 0.6) * 0.15;
        group.position.y = Math.sin(t * 1.2) * 0.12;
        renderer.render(scene, camera);
      });

      cleanup = () => {
        stopLoop();
        ro.disconnect();
        coinGeo.dispose();
        rimMat.dispose();
        faceMat.dispose();
        tex.dispose();
        renderer.dispose();
      };
    } catch {
      // WebGL fallback
    }

    return cleanup;
  }, []);

  const triggerIssuer = (issuer: string) => {
    const shortName = issuer.split(" ")[0] ?? issuer;
    drawFaceRef.current?.(shortName);
    spinRef.current = Math.PI * 2;
  };

  return (
    <section
      id="certifications"
      className="relative min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 py-[14vh] px-[7vw] flex flex-col justify-center overflow-hidden"
    >
      {/* Spinning 3D Medal */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="hidden sm:block absolute right-[6vw] top-[4vh] w-[150px] h-[150px] md:w-[210px] md:h-[210px] pointer-events-none"
      />

      <SectionLabel num="06" title="CERTIFICATIONS" />
      <h2 className="text-[clamp(36px,4.2vw,64px)] tracking-[-0.04em] font-bold leading-[1.05] mt-[18px] mb-[6vh] text-[#11131C]">
        Verified <em className="not-italic text-[#1B30D8]">credentials</em>.
      </h2>

      <div className="border-t border-black/12" style={{ perspective: "900px" }}>
        {CERTIFICATIONS.map((cert, i) => {
          const isOpen = !!openRows[i];
          return (
            <div
              key={cert.title}
              onMouseEnter={() => triggerIssuer(cert.issuer)}
              onClick={() => {
                triggerIssuer(cert.issuer);
                setOpenRows((prev) => ({ ...prev, [i]: !prev[i] }));
              }}
              className={`cert-flip-row ${isOpen ? "is-flipped" : ""} relative h-[96px] cursor-pointer`}
            >
              {/* Front */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 grid grid-cols-[130px_1fr] sm:grid-cols-[240px_1fr_auto] items-center px-1.5 border-b border-black/12 bg-white"
              >
                <b className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] text-[#1B30D8]">
                  {cert.issuer}
                </b>
                <h3 className="text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#11131C]">
                  {cert.title}
                </h3>
                <span className="hidden sm:inline font-mono text-[12px] tracking-[0.06em] text-[#5A5E6E]">
                  Details +
                </span>
              </div>

              {/* Back */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateX(180deg)",
                }}
                className="absolute inset-0 grid grid-cols-[130px_1fr] sm:grid-cols-[240px_1fr_auto] items-center px-4 bg-[#1B30D8] text-white"
              >
                <b className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] text-white">
                  {cert.issuer}
                </b>
                <h3 className="text-[15px] sm:text-[17px] font-medium text-white/95">
                  {cert.desc}
                </h3>
                <span className="hidden sm:inline font-mono text-[12px] tracking-[0.06em] text-white">
                  ✓ Verified
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});

/* ══════════════════════════════════════════════════════════════
   07 · CONTACT (3D Flipping Form Card + Flying Three.js Paper Plane)
══════════════════════════════════════════════════════════════ */
export const ContactSection = memo(function ContactSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flyStartRef = useRef<number | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [delivered, setDelivered] = useState(false);
  const [sent, setSent] = useState(false);

  /* Three.js Folded Paper Plane + Cobalt Trail */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};

    try {
      const { renderer, scene, camera, ro } = setupThreeCanvas(canvas, 7);

      const planeGeo = new THREE.BufferGeometry();
      const verts = new Float32Array([
        0, 0, 1.6, -1.3, 0.1, -1, 0, 0, -1, 0, 0, 1.6, 0, 0, -1, 1.3, 0.1, -1,
        0, 0, 1.6, 0, -0.45, -1, 0, 0, -1,
      ]);
      planeGeo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
      planeGeo.computeVertexNormals();

      const planeMat = new THREE.MeshStandardMaterial({
        color: 0xf1f3f8,
        side: THREE.DoubleSide,
        flatShading: true,
        roughness: 0.55,
      });

      const planeMesh = new THREE.Mesh(planeGeo, planeMat);
      planeMesh.rotation.y = Math.PI / 2;

      const trailPoints = Array.from(
        { length: 40 },
        (_, i) => new THREE.Vector3(-i * 0.12 - 1.2, Math.sin(i * 0.5) * 0.15, 0),
      );
      const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPoints);
      const trailMat = new THREE.PointsMaterial({
        color: COBALT_HEX,
        size: 0.05,
      });
      const trail = new THREE.Points(trailGeo, trailMat);

      const planeGroup = new THREE.Group();
      planeGroup.add(planeMesh);
      planeGroup.add(trail);
      scene.add(planeGroup);

      const stopLoop = startVisibleLoop(canvas, (now) => {
        const t = now / 1000;
        const flyStart = flyStartRef.current;

        if (flyStart === null) {
          planeGroup.position.set(
            Math.sin(t * 0.7) * 0.4,
            Math.sin(t * 1.4) * 0.25,
            0,
          );
          planeGroup.rotation.set(
            Math.sin(t * 1.4) * 0.15,
            0,
            Math.sin(t * 0.7) * 0.2 + 0.1,
          );
          planeGroup.scale.setScalar(1);
        } else {
          const k = t - flyStart;
          const e = k * k;
          planeGroup.position.set(
            e * 7,
            e * 3 + Math.sin(k * 6) * 0.1,
            -e * 4,
          );
          planeGroup.rotation.z = 0.1 + k * 0.4;
          planeGroup.rotation.x = k * 0.8;
        }

        renderer.render(scene, camera);
      });

      cleanup = () => {
        stopLoop();
        ro.disconnect();
        planeGeo.dispose();
        planeMat.dispose();
        trailGeo.dispose();
        trailMat.dispose();
        renderer.dispose();
      };
    } catch {
      // WebGL fallback
    }

    return cleanup;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || "Portfolio Inquiry";
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please enter your name, email, and message.");
      return;
    }

    setSending(true);
    let sentOk = false;

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });
      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        useRelay?: boolean;
        error?: string;
      };

      if (apiRes.ok && apiData.ok) {
        sentOk = true;
      } else if (apiData.useRelay) {
        const relayRes = await fetch(
          "https://formsubmit.co/ajax/sathinath852@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: trimmedName,
              email: trimmedEmail,
              _replyto: trimmedEmail,
              _subject: `[Portfolio] ${trimmedSubject}`,
              message: trimmedMessage,
              _template: "table",
              _captcha: "false",
            }),
          },
        );
        const relayData = (await relayRes.json().catch(() => ({}))) as {
          success?: boolean | string;
        };
        if (
          relayRes.ok &&
          (relayData.success === true || relayData.success === "true")
        ) {
          sentOk = true;
        }
      } else if (!apiRes.ok && apiData.error) {
        setErrorMsg(apiData.error);
        setSending(false);
        return;
      }
    } catch {
      sentOk = false;
    }

    setSending(false);
    setDelivered(sentOk);
    flyStartRef.current = performance.now() / 1000;
    setTimeout(() => setSent(true), 520);
  };

  const handleReset = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSent(false);
    setDelivered(false);
    setErrorMsg("");
    flyStartRef.current = null;
  };

  const subj = subject.trim() || "Hello from your portfolio";
  const body =
    message + (email.trim() ? `\n\nReply to: ${email.trim()}` : "");
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=sathinath852@gmail.com&su=${encodeURIComponent(
    subj,
  )}&body=${encodeURIComponent(body)}`;
  const mailtoHref = `mailto:sathinath852@gmail.com?subject=${encodeURIComponent(
    subj,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <section
      id="contact"
      className="min-h-screen w-full bg-white text-[#11131C] border-t border-black/10 py-[12vh] px-[7vw] flex items-center"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-[6vw] items-start">
        {/* Left column + Flying Paper Plane */}
        <div>
          <SectionLabel num="07" title="CONTACT" />
          <h2 className="text-[clamp(36px,4.2vw,64px)] tracking-[-0.04em] font-bold leading-[1.05] mt-[18px] text-[#11131C]">
            Let’s <em className="not-italic text-[#1B30D8]">connect</em>.
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#5A5E6E] mt-6 mb-7 pb-7 border-b border-black/12 max-w-[40ch]">
            Open to AI engineering roles, LLM/RAG architecture, and enterprise
            automation projects.
          </p>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-[15px]">
            <dt className="text-[#5A5E6E]">Email</dt>
            <dd>
              <a
                href="mailto:sathinath852@gmail.com"
                className="text-[#11131C] hover:text-[#1B30D8] underline underline-offset-4"
              >
                sathinath852@gmail.com
              </a>
            </dd>
            <dt className="text-[#5A5E6E]">Phone</dt>
            <dd>
              <a
                href="tel:+917847860292"
                className="text-[#11131C] hover:text-[#1B30D8] underline underline-offset-4"
              >
                +91 7847860292
              </a>
            </dd>
            <dt className="text-[#5A5E6E]">Location</dt>
            <dd className="text-[#11131C]">Hyderabad, India</dd>
          </dl>

          <div className="flex gap-6 mt-6 font-semibold text-[15px]">
            <a
              href="https://linkedin.com/in/sathinathp"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#11131C] hover:text-[#1B30D8] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/sathinath-p"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#11131C] hover:text-[#1B30D8] transition-colors"
            >
              GitHub ↗
            </a>
          </div>

          <canvas
            ref={canvasRef}
            aria-hidden
            className="w-full h-[210px] mt-4 block pointer-events-none"
          />
        </div>

        {/* Right 3D Flipping Contact Form */}
        <div className="h-[510px]" style={{ perspective: "1600px" }}>
          <div
            className="relative h-full transition-transform duration-1000 ease-[cubic-bezier(.6,0,.2,1.1)]"
            style={{
              transformStyle: "preserve-3d",
              transform: sent ? "rotateY(180deg)" : "none",
            }}
          >
            {/* Front Form */}
            <form
              onSubmit={handleSubmit}
              style={{ backfaceVisibility: "hidden" }}
              className="absolute inset-0 bg-[#F6F7FA] border border-black/12 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="editorial-field relative mb-5">
                    <input
                      id="ct-name"
                      type="text"
                      placeholder=" "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={100}
                      className="peer w-full bg-transparent border-0 border-b-[1.5px] border-black/15 pt-5 pb-2.5 text-[16px] text-[#11131C] outline-none"
                    />
                    <label
                      htmlFor="ct-name"
                      className="pointer-events-none absolute left-0 top-5 text-[#5A5E6E] transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#1B30D8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#1B30D8]"
                    >
                      Your name
                    </label>
                  </div>

                  <div className="editorial-field relative mb-5">
                    <input
                      id="ct-email"
                      type="email"
                      placeholder=" "
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={100}
                      className="peer w-full bg-transparent border-0 border-b-[1.5px] border-black/15 pt-5 pb-2.5 text-[16px] text-[#11131C] outline-none"
                    />
                    <label
                      htmlFor="ct-email"
                      className="pointer-events-none absolute left-0 top-5 text-[#5A5E6E] transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#1B30D8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#1B30D8]"
                    >
                      Your email
                    </label>
                  </div>
                </div>

                <div className="editorial-field relative mb-5">
                  <input
                    id="ct-subj"
                    type="text"
                    placeholder=" "
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    maxLength={200}
                    className="peer w-full bg-transparent border-0 border-b-[1.5px] border-black/15 pt-5 pb-2.5 text-[16px] text-[#11131C] outline-none"
                  />
                  <label
                    htmlFor="ct-subj"
                    className="pointer-events-none absolute left-0 top-5 text-[#5A5E6E] transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#1B30D8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#1B30D8]"
                  >
                    Subject
                  </label>
                </div>

                <div className="editorial-field relative mb-5">
                  <textarea
                    id="ct-msg"
                    rows={4}
                    placeholder=" "
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={500}
                    className="peer w-full bg-transparent border-0 border-b-[1.5px] border-black/15 pt-5 pb-2.5 text-[16px] text-[#11131C] outline-none resize-none"
                  />
                  <label
                    htmlFor="ct-msg"
                    className="pointer-events-none absolute left-0 top-5 text-[#5A5E6E] transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#1B30D8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#1B30D8]"
                  >
                    Tell me about the role or project…
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                {errorMsg && (
                  <p className="text-[13px] font-medium text-red-600">
                    {errorMsg}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    ref={btnRef}
                    type="submit"
                    disabled={sending}
                    onMouseMove={(e) => {
                      const el = btnRef.current;
                      if (!el) return;
                      const r = el.getBoundingClientRect();
                      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
                    }}
                    onMouseLeave={() => {
                      if (btnRef.current) btnRef.current.style.transform = "";
                    }}
                    className="bg-[#11131C] hover:bg-[#1B30D8] text-white px-7 py-4 text-[15px] font-semibold cursor-pointer transition-[transform,background-color] duration-200 disabled:opacity-60"
                  >
                    {sending ? "Sending…" : "Send message ↗"}
                  </button>

                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[14px] text-[#5A5E6E] hover:text-[#1B30D8] underline underline-offset-4"
                  >
                    Or compose in Gmail ↗
                  </a>
                </div>
              </div>
            </form>

            {/* Back Confirmation Card */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="absolute inset-0 bg-[#F6F7FA] border border-black/12 p-8 flex flex-col justify-center items-start gap-4"
            >
              <div className="border-[3px] border-[#1B30D8] text-[#1B30D8] px-3.5 py-2 font-mono font-bold text-[13px] tracking-[0.2em] -rotate-6">
                {delivered ? "SENT TO SATHINATH" : "READY TO SEND"}
              </div>
              <h3 className="text-[40px] sm:text-[44px] font-bold tracking-[-0.04em] text-[#11131C]">
                Thanks, {name.trim() || "friend"}.
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[#5A5E6E] max-w-[38ch]">
                {delivered
                  ? "Your message has been sent directly to sathinath852@gmail.com."
                  : "Direct delivery could not complete automatically — click below to send via Gmail or your mail app."}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-1">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="bg-[#11131C] hover:bg-[#1B30D8] text-white px-7 py-4 text-[15px] font-semibold transition-colors"
                >
                  Open in Gmail ↗
                </a>
                <a
                  href={mailtoHref}
                  className="border border-black/20 hover:border-[#1B30D8] text-[#11131C] hover:text-[#1B30D8] px-5 py-4 text-[14px] font-semibold transition-colors"
                >
                  Mail app ↗
                </a>
              </div>

              <a
                href="#contact"
                onClick={handleReset}
                className="text-[14px] text-[#5A5E6E] hover:text-[#11131C] mt-1"
              >
                ← Write another
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
