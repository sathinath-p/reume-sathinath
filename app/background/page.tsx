"use client";

export const dynamic = "force-static";

import { BackgroundLouversSection } from "@/components/PortfolioSections";

export default function BackgroundPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <BackgroundLouversSection />
    </div>
  );
}
