import Header from "@/components/Header";
import { Josefin_Sans, Kumbh_Sans } from "next/font/google";
import { PropsWithChildren } from "react";
import "@/styles/_index.scss";

const kumbhSans = Kumbh_Sans({
  variable: "--font-kumbh-sans",
  subsets: ["latin"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
});

export default function WebGpuLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={`${kumbhSans.variable} ${josefinSans.variable} antialiased`}
      >
        <main style={{ width: "100%" }}>
          <Header />
          {children}
        </main>
      </body>
    </html>
  );
}
