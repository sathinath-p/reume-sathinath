"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/components/NavigationContext";

const Header = () => {
  const { navigateTo } = useNavigation();
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Background", href: "/background" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Certifications", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-[#e8e9ec]/90 backdrop-blur-md border-b border-black/10 px-6 sm:px-10 md:px-14 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/");
          }}
          className="text-sm font-semibold tracking-tight text-[#111827] hover:text-[#1437e8] transition-colors"
        >
          Sathinath Padhi
        </Link>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(link.href);
                }}
                className={`transition-colors ${
                  active
                    ? "text-[#1437e8] font-medium"
                    : "text-[#52525b] hover:text-[#111827]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
