import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import ConditionalHeader from "@/components/ConditionalHeader";
import Nav from "@/components/Nav";
import Transition from "@/components/Transition";
import AnimatedFavicon from "@/components/AnimatedFavicon";
import { NavigationProvider } from "@/components/NavigationContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-family",
  weight: ["400", "500", "600", "700"],
});
const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton-family",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Sathinath Padhi | AI Engineer",
  description:
    "Sathinath Padhi — AI Engineer specialising in LLMs, RAG, enterprise procurement, ERP integrations, and full-stack development.",
  authors: [{ name: "Sathinath Padhi" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${anton.variable} font-inter page bg-[#e8e9ec] text-[#111827] relative`}
      >
        <NavigationProvider>
          <AnimatedFavicon />
          <Transition />
          <Nav />
          <ConditionalHeader />
          {children}
        </NavigationProvider>
      </body>
    </html>
  );
}
