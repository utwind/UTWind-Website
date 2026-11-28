// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

import { Analytics } from "@vercel/analytics/react";
import {
  Inter,
  Montserrat,
  Orbitron,
  Racing_Sans_One,
  Unna,
  Prata,
} from "next/font/google";

import PageLoader from "./[locale]/components/Pageloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-montserrat",
});

const unna = Unna({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-unna",
});

const prata = Prata({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-prata",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-orbitron",
});

const racingSansOne = Racing_Sans_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-racing-sans-one",
});

export const metadata: Metadata = {
  title: "UTWind | Sustainable Wind Energy Team",
  description:
    "University of Toronto Wind Turbine Team - Building sustainable small-scale wind turbines",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${orbitron.variable} ${racingSansOne.variable} ${unna.variable} ${prata.variable}`}
    >
      <body className="antialiased">
        <PageLoader>{children}</PageLoader>
        <Analytics />
      </body>
    </html>
  );
}