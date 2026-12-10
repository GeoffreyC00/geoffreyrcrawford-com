import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import "./ghostrider-talk.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-gr-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-gr-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Why GhostRider Is the Greatest Wooden Roller Coaster of All Time",
  description:
    "A completely unbiased scientific analysis by Geoffrey Crawford — Think Media retreat TED Talk.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/ghostrider-ted-talk" },
};

export default function GhostRiderTedTalkLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <style>{`
        html, body {
          background: #0f0d0b !important;
          color: #f6efe2;
        }
      `}</style>
      {children}
    </div>
  );
}
