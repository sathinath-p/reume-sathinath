"use client";

export const dynamic = "force-static";

import { WorkSection } from "@/components/PortfolioSections";

export default function WorkPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <WorkSection />
    </div>
  );
}
