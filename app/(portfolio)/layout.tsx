import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Kumbh_Sans } from "next/font/google";
import Header from "@/portfolio/components/Header";
import Footer from "@/portfolio/components/Footer";
import "@/portfolio/styles/_index.scss";
import { GraphicBgTop } from "@/portfolio/components/GraphicBgTop";
import { GraphicBgBottom } from "@/portfolio/components/GraphicBgBottom";
import LanguageToggle from "@/portfolio/components/LanguageToggle";
import Modal from "@/portfolio/components/Modal";
import { PropsWithChildren } from "react";

const kumbhSans = Kumbh_Sans({
  variable: "--font-kumbh-sans",
  subsets: ["latin"],
  preload: true
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  preload: true,
});

export const metadata: Metadata = {
  title: "Adam Esbjörnsson . Portfolio",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Also supported but less commonly used
  // interactiveWidget: 'resizes-visual',
}

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={`${josefinSans.className} ${kumbhSans.className} antialiased`}
      >
        <div id="app">
          <GraphicBgTop />

          <GraphicBgBottom />

          <main>
            <LanguageToggle />

            <Header />

            <div className="main-body">{children}</div>

            <Footer content="Copyright 2025 Adam Esbjörnsson" />
          </main>
        </div>
        <Modal />
      </body>
    </html>
  );
}
