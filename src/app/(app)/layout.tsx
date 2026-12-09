/**
 * @license
 * Copyright (c) 2026 Olasubomi Olubisi. All rights reserved.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 * Project: Portfolio
 * Author: Olasubomi Olubisi (firstaxel)
 * Website: https://olasubomi.is-a.dev
 */

import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Space_Grotesk,
  Instrument_Serif,
} from "next/font/google";

import { siteMetadata } from "@/lib/metadata";
import { getPortfolioContent } from "@/lib/portfolio-data";

import ClientLayout from "./ClientLayout";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  preload: true,
  display: "swap",
});
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPortfolioContent();
  return {
    ...siteMetadata,
    title: {
      default: `${settings.name} - Full Stack Developer`,
      template: `%s | ${settings.name}`,
    },
    description: settings.tagline,
    authors: [{ name: settings.name }],
    creator: settings.name,
    metadataBase: new URL(settings.url),
    openGraph: {
      ...siteMetadata.openGraph,
      title: `${settings.name} - Full Stack Developer`,
      description: settings.tagline,
      url: settings.url,
      siteName: `${settings.name} Portfolio`,
    },
    twitter: {
      ...siteMetadata.twitter,
      title: `${settings.name} - Full Stack Developer`,
      description: settings.tagline,
    },
  };
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} bg-cream antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ClientLayout>{children}</ClientLayout>
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
