"use client";

export const dynamic = "force-static";

import { ServicesSection } from "@/components/PortfolioSections";

export default function ServicesPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <ServicesSection />
    </div>
  );
}
