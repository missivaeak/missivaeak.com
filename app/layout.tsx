import type { Metadata } from "next";
import { Josefin_Sans, Kumbh_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../styles/_index.scss";
import { GraphicBgTop } from "@/components/GraphicBgTop";
import { GraphicBgBottom } from "@/components/GraphicBgBottom";
import { useCallback } from "react";
import LanguageToggle from "@/components/LanguageToggle";
import Modal from "@/components/Modal";

const kumbhSans = Kumbh_Sans({
  variable: "--font-kumbh-sans",
  subsets: ["latin"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Esbjörnsson . Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${kumbhSans.variable} ${josefinSans.variable} antialiased`}
      >
        <div id="app">
          <GraphicBgTop />

          <GraphicBgBottom />

          <main>
            <LanguageToggle />

            <Header />

            <div className="main-body">{children}</div>

            <Footer content="Copyright 2024 Adam Esbjörnsson" />
          </main>
        </div>
        <Modal />
      </body>
    </html>
  );
}
