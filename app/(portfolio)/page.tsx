"use client";

import CallToAction from "@/portfolio/components/CallToAction";
import { useLanguageStore } from "@/store/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { faCircleArrowRight } from "@fortawesome/free-solid-svg-icons/faCircleArrowRight";
// import FontAwesomeIcon from '@fortawesome/fontawesome-common-types'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const projectsUrl = "/projects";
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
              I'm trained as a web developer at Blekinge Institude of Technology
              and I'm currently working as a fullstack-developer at{" "}
              <a href="https://www.surikat.se/">Surikat AB</a>.
            </p>

            <p>
              Get in touch through my <a href={myEmail}>e-mail</a> if you have
              any questions at all.
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>Välkommen till min portfölj, mitt namn är Adam Esbjörnsson.</p>

            <CallToAction
              label="Kolla in projekten"
              action={() => router.push("/projects")}
              icon={<FontAwesomeIcon icon={faCircleArrowRight} />}
            />

            <p style={{ textAlign: "end" }}>
              Jag är utbildad webbprogrammerare från Blekinge Tekniska Högskola
              och arbetar som fullstack-utvecklare hos{" "}
              <a href="https://www.surikat.se/">Surikat AB</a>.
            </p>

            <p>
              Hör av dig på min <a href={myEmail}>e-post</a> med frågor.
            </p>
          </>
        );
      }
    }
  }, [language]);

  return (
    <>
      {/* <TextBox className="text-box-xl" gridRow="4" gridColumn="2"> 
       <TextBox> */}
      {content}
      {/* </TextBox> */}
    </>
  );
}
