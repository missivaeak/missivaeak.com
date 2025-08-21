import { Josefin_Sans, Kumbh_Sans } from "next/font/google";
import { PropsWithChildren } from "react";
import "@/webgpu/styles/_index.scss";
import Link from "next/link";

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
        <header>
          <h1>WebGPU Prototype</h1>
        </header>
        <main id="main">{children}</main>
        <footer>
          <Link href="/">↼ Portfolio</Link>
        </footer>
      </body>
    </html>
  );
}
