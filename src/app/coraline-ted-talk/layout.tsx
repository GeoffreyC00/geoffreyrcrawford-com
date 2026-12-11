import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import "./coraline-talk.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-co-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-co-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Why Coraline Is One of the Greatest Animated Movies Ever Made",
  description:
    "And what it gets right about being brave — a Think Media retreat TED Talk by Geoffrey Crawford.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/coraline-ted-talk" },
};

export default function CoralineTedTalkLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <style>{`
        html, body {
          background: #0b0a14 !important;
          color: #f4efe6;
        }
      `}</style>
      {children}
    </div>
  );
}
