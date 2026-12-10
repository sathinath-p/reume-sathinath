"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/components/NavigationContext";

export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const { direction, transitionKey } = useNavigation();
  const hasTransitioned = transitionKey > 0;

  return (
    <motion.div
      key={pathname}
      className="h-full"
      initial={
        hasTransitioned
          ? {
              opacity: 0.25,
              y: direction > 0 ? "26vh" : "-26vh",
              scale: 0.97,
            }
          : false
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.32,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
