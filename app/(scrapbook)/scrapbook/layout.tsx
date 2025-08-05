import { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import { PropsWithChildren } from "react";
import "@/scrapbook/styles/_index.scss";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Esbjörnsson . Portfolio",
};

export default function ScrapbookLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className={`${josefinSans.variable} antialiased`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
