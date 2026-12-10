"use client";

export const dynamic = "force-static";

import { ContactSection } from "@/components/PortfolioSections";

export default function ContactPage() {
  return (
    <div className="h-full overflow-y-auto bg-white pb-20">
      <ContactSection />
    </div>
  );
}
