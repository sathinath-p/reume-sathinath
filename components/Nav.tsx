"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiHome,
  HiUser,
  HiViewColumns,
  HiRectangleGroup,
  HiChatBubbleBottomCenterText,
  HiEnvelope,
} from "react-icons/hi2";
import { useNavigation } from "@/components/NavigationContext";

export const navData: { name: string; path: string; Icon: IconType }[] = [
  { name: "home", path: "/", Icon: HiHome },
  { name: "about", path: "/about", Icon: HiUser },
  { name: "services", path: "/services", Icon: HiRectangleGroup },
  { name: "work", path: "/work", Icon: HiViewColumns },
  { name: "certifications", path: "/testimonials", Icon: HiChatBubbleBottomCenterText },
  { name: "contact", path: "/contact", Icon: HiEnvelope },
];

const Nav = () => {
  const pathname = usePathname();
  const { activePath, navigateTo, currentIndex, totalRoutes } = useNavigation();
  const [hovered, setHovered] = useState<number | null>(null);
  const [clicked, setClicked] = useState<number | null>(null);

  if (pathname === "/") return null;

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    i: number,
  ) => {
    e.preventDefault();
    setClicked(i);
    setTimeout(() => setClicked(null), 260);
    navigateTo(path);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[95vw]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-auto relative flex items-center justify-center
                   gap-x-1 sm:gap-x-2.5
                   px-3 sm:px-5 py-2
                   bg-white/90 backdrop-blur-xl
                   rounded-full
                   border border-black/10
                   shadow-[0_12px_32px_rgba(17,24,39,0.12)]"
      >
        {navData.map((link, i) => {
          const isActive = link.path === activePath;

          return (
            <div
              key={link.path}
              className="relative flex items-center justify-center"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Upward Tooltip */}
              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.88 }}
                    transition={{ duration: 0.12 }}
                    className="absolute bottom-13 hidden sm:flex flex-col items-center pointer-events-none"
                  >
                    <div className="bg-[#111827] text-white text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md whitespace-nowrap shadow-md">
                      {link.name}
                    </div>
                    <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-[#111827]" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Icon button */}
              <Link
                prefetch
                href={link.path}
                onClick={(e) => handleClick(e, link.path, i)}
                aria-label={link.name}
                aria-current={isActive ? "page" : undefined}
                className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full"
              >
                {/* Instant active ring */}
                {isActive && (
                  <motion.span
                    layoutId="activeRing"
                    className="absolute inset-0 rounded-full bg-[#1437e8]/12 border border-[#1437e8]"
                    transition={{ type: "spring", stiffness: 650, damping: 32 }}
                  />
                )}

                {/* Fast click shockwave */}
                <AnimatePresence>
                  {clicked === i && (
                    <motion.span
                      key="burst"
                      initial={{ scale: 0.5, opacity: 0.9 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full bg-[#1437e8] pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                {/* Icon */}
                <motion.span
                  animate={
                    isActive
                      ? { scale: 1.15, y: -1, color: "#1437e8" }
                      : { scale: 1, y: 0, color: "#52525b" }
                  }
                  whileHover={{
                    scale: 1.25,
                    y: -2,
                    color: "#1437e8",
                  }}
                  whileTap={{ scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 550, damping: 22 }}
                  className="text-lg sm:text-xl relative z-10"
                >
                  <link.Icon aria-hidden />
                </motion.span>
              </Link>
            </div>
          );
        })}

        {/* Compact Scroll / Page Progress Badge */}
        <div
          className="hidden sm:flex items-center gap-x-1.5 pl-2.5 ml-1 border-l border-black/10 select-none"
          title="Scroll or use arrow keys to switch pages"
        >
          <span className="text-[11px] font-bold tracking-wider text-[#1437e8]">
            0{currentIndex + 1}
          </span>
          <span className="text-[10px] text-black/25">/</span>
          <span className="text-[11px] font-medium tracking-wider text-black/50">
            0{totalRoutes}
          </span>
        </div>
      </motion.div>
    </nav>
  );
};

export default Nav;
