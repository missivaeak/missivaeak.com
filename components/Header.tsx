"use client";
import { useLanguageStore } from "@/store/store";
import Link from "next/link";

export default function Header() {
  const language = useLanguageStore((state) => state.language);

  return (
    <div className="header">
      <div id="left-title-container">
        <div id="white-solid" />
        <div id="white-gradient" />
        <div id="left-title">
          <h3 id="title-name">Adam Esbjörnsson</h3>
          <h3 id="title-title">
            {language === "en" ? "Web Developer" : "Webbutvecklare"}
          </h3>
        </div>
      </div>

      <div id="right-title-container">
        <div id="red-solid" />
        <div id="right-title">
          <Link href="/">
            <h1 id="title-portfolio">Portfolio</h1>
          </Link>
          <h2 id="title-route">{language === "en" ? "Projects" : "Projekt"}</h2>
        </div>
        <div id="red-gradient" />
      </div>
    </div>
  );
}
