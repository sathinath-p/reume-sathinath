"use client";

export const dynamic = "force-static";

import { CertificationsSection } from "@/components/PortfolioSections";

export default function CertificationsPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <CertificationsSection />
    </div>
  );
}
