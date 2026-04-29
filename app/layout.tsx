import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BOLT FITNESS — Unleash Your Power | Morocco's Elite Gym",
  description:
    "Train at BOLT FITNESS, Morocco's elite gym. Premium red-and-black equipment, expert coaching, and an environment built for serious results.",
  keywords: [
    "BOLT FITNESS",
    "Morocco gym",
    "elite gym Morocco",
    "strength training",
    "personal coaching",
    "fitness club",
  ],
  openGraph: {
    title: "BOLT FITNESS — Unleash Your Power",
    description:
      "Morocco's elite gym. Premium equipment, elite coaching, serious results.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-bolt-black font-sans text-white antialiased">
        <Loader />
        <div className="grain" aria-hidden />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
