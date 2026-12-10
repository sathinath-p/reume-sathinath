"use client";

export const dynamic = "force-static";

import { AboutSection } from "@/components/PortfolioSections";

export default function AboutPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <AboutSection />
    </div>
  );
}
