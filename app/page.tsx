"use client";

import TextBox from "@/components/TextBox";
import { useLanguageStore } from "@/store/store";
import Link from "next/link";
import { useMemo } from "react";

const projectsUrl = "/projects";
const myEmail = "mailto:adamesbj@gmail.com";

export default function RootPage() {
  const language = useLanguageStore((state) => state.language);
  const content = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <h3>Hello!</h3>
            <p>
              Welcome to my portfolio, my name is Adam Esbjörnsson. I am
              currently studying Web Programming at Blekinge Institute of
              Technology and will graduate June 9. My{" "}
              <Link href={projectsUrl}>earlier projects</Link> are hobby
              projects or projects from my time studying.
            </p>
            <p>
              Get in touch through my <a href={myEmail}>e-mail</a> if you have
              any questions at all.
            </p>
            <p style={{ textAlign: "right" }}>Regards, Adam Esbjörnsson</p>
          </>
        );
      }
      default: {
        return (
          <>
            <h3>Hej!</h3>
            <p>
              Mitt namn är Adam Esbjörnsson, välkommen till min portfolio. Jag
              studerar i nuläget Webbprogrammering på Blekinge Tekniska Högskola
              och är färdig den 9:e juni. Mina{" "}
              <Link href={projectsUrl}>tidigare projekt</Link> är hobbyprojekt
              eller projekt från min utbildning.
            </p>

            <p>
              Hör av dig på min <a href={myEmail}>e-post</a> med frågor.
            </p>

            <p style={{ textAlign: "right" }}>
              Vänliga hälsningar, Adam Esbjörnsson
            </p>
          </>
        );
      }
    }
  }, [language]);

  return (
    <>
      <TextBox className="text-box-xl" gridRow="4" gridColumn="2">
        {content}
      </TextBox>
    </>
  );
}
