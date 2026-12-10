"use client";

import { motion } from "framer-motion";
import { ROUTE_ORDER, useNavigation } from "@/components/NavigationContext";

const ROUTE_LABELS: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT",
  "/background": "BACKGROUND",
  "/services": "SERVICES",
  "/work": "WORK",
  "/testimonials": "CERTIFICATIONS",
  "/contact": "CONTACT",
};

const Transition = () => {
  const { activePath, direction, transitionKey } = useNavigation();

  if (transitionKey === 0) return null;

  const idx = Math.max(
    0,
    ROUTE_ORDER.indexOf(activePath as (typeof ROUTE_ORDER)[number]),
  );
  const pageNum = String(idx + 1).padStart(2, "0");
  const label = ROUTE_LABELS[activePath] ?? "PAGE";

  return (
    <div
      key={`transition-${transitionKey}`}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
      aria-hidden
    >
      {/* Non-blocking thin light-sweep bar so the new page is visible immediately */}
      <motion.div
        initial={{ y: direction > 0 ? "100vh" : "-10vh", opacity: 0.9 }}
        animate={{ y: direction > 0 ? "-10vh" : "100vh", opacity: 0 }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-[#1437e8] via-cyan-400 to-accent shadow-[0_0_24px_rgba(20,55,232,0.8)]"
      />

      {/* Quick non-blocking top badge indicating active page */}
      <motion.div
        initial={{ opacity: 0, y: direction > 0 ? 12 : -12, scale: 0.92 }}
        animate={{
          opacity: [0, 1, 1, 0],
          y: [direction > 0 ? 12 : -12, 0, 0, direction > 0 ? -8 : 8],
          scale: [0.92, 1, 1, 0.96],
        }}
        transition={{ duration: 0.55, times: [0, 0.15, 0.72, 1] }}
        className="fixed top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#111827]/85 backdrop-blur-md border border-white/15 shadow-lg flex items-center gap-2"
      >
        <span className="text-[10px] font-bold tracking-[0.22em] text-blue-400">
          {pageNum}/0{ROUTE_ORDER.length}
        </span>
        <span className="text-[11px] font-extrabold tracking-[0.18em] text-white">
          {label}
        </span>
      </motion.div>
    </div>
  );
};

export default Transition;
