import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BE3 Global — A Family of Companies Building the Future of Real Estate & AI",
  description:
    "BE3 Global is the holding company behind Century 21 BE3, Empower AI, PropChat, and BE3 Labs — building the future of real estate and artificial intelligence.",
  keywords: [
    "BE3 Global",
    "Century 21 BE3",
    "Empower AI",
    "PropChat",
    "BE3 Labs",
    "real estate AI",
    "holding company",
  ],
  openGraph: {
    title: "BE3 Global",
    description:
      "A family of companies building the future of real estate and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-ink font-sans text-stone-100 antialiased">
        <CustomCursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
