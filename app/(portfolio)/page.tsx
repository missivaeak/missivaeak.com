"use client";

import { config } from "@fortawesome/fontawesome-svg-core";
import { faCircleArrowRight } from "@fortawesome/free-solid-svg-icons/faCircleArrowRight";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import CallToAction from "@/portfolio/components/CallToAction";
import { useLanguageStore } from "@/store/store";

config.autoAddCss = false;

const myEmail = "mailto:adamesbj@gmail.com";

export default function RootPage() {
  const language = useLanguageStore((state) => state.language);
  const router = useRouter();
  const content = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>Welcome to my portfolio, my name is Adam Esbjörnsson.</p>

            <CallToAction
              label="Discover projects"
              action={() => router.push("/projects")}
              icon={<FontAwesomeIcon icon={faCircleArrowRight} />}
            />

            <p style={{ textAlign: "end" }}>
              I went to Blekinge Institute of Technology for my education as a
              web developer and I&apos;m currently working as Team Lead at{" "}
              <a href="https://www.surikat.se/">Surikat AB</a>.
            </p>

            <p>
              Get <a href={myEmail}>in touch</a> if you have any questions at
              all.
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>Välkommen till min portfolio, mitt namn är Adam Esbjörnsson.</p>

            <CallToAction
              label="Kolla in projekten"
              action={() => router.push("/projects")}
              icon={<FontAwesomeIcon icon={faCircleArrowRight} />}
            />

            <p style={{ textAlign: "end" }}>
              Jag är utbildad webbprogrammerare från Blekinge Tekniska Högskola
              och arbetar som Team Lead hos{" "}
              <a href="https://www.surikat.se/">Surikat AB</a>.
            </p>

            <p>
              Hör av dig på min <a href={myEmail}>e-post</a> med frågor.
            </p>
          </>
        );
      }
    }
  }, [language, router]);

  return (
    <>
      {/* <TextBox className="text-box-xl" gridRow="4" gridColumn="2"> 
       <TextBox> */}
      {content}
      {/* </TextBox> */}
    </>
  );
}
