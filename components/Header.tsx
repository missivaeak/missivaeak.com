"use client";
import { useLanguageStore } from "@/store/store";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  RefObject,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import gsap from "gsap";
import { clearInlineStyle, wait } from "@/utils/utils";
import collapseHeader from "./animation/header/collapseHeader";
import uncollapseHeader from "./animation/header/uncollapseHeader";
import setupUncollapseHeader from "./animation/header/setupUncollapseHeader";
import swapRouteTitle from "./animation/header/swapRouteTitle";

const beat = 0.3;

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(Flip);
gsap.defaults({ duration: beat, ease: "power1.inOut" });

type Page = {
  route: string;
  titleSv: string;
  titleEn: string;
};

const pages = new Map<string, Page>([
  [
    "/",
    {
      route: "/",
      titleSv: "",
      titleEn: "",
    },
  ],
  [
    "/projects",
    {
      route: "/projects",
      titleSv: "Projekt",
      titleEn: "Projects",
    },
  ],
  [
    "/webgpu",
    {
      route: "/webgpu",
      titleSv: "WebGPU",
      titleEn: "WebGPU",
    },
  ],
]);

type TargetKeys =
  | "whiteSolidLine"
  | "whiteGradientLine"
  | "redSolidLine"
  | "redGradientLine"
  | "titleName"
  | "titleTitle"
  | "titlePortfolio"
  | "titleRoute";

type ContainerKeys =
  | "leftTitle"
  | "rightTitle"
  | "leftTitleContainer"
  | "rightTitleContainer";

export type Targets = { [T in TargetKeys]: HTMLElement };
export type Containers = { [T in ContainerKeys]: HTMLElement };

export default function Header() {
  const language = useLanguageStore((state) => state.language);
  const [fromLanguage, setFromLanguage] = useState(language);
  const router = useRouter();
  const toRoute = usePathname();
  const [fromRoute, setFromRoute] = useState("/");
  const [paddingLeft, setPaddingLeft] = useState("14.336px"); // default values
  const [paddingRight, setPaddingRight] = useState("18.816px"); // default values
  const page = useMemo(() => pages.get(toRoute), [toRoute]);
  const getElement = useCallback((selector: string) => {
    const element = document.getElementById(selector);

    if (!element) {
      throw new Error("Unable to find element by selector: " + selector);
    }

    return element;
  }, []);

  const getTargets: () => Targets | null = useCallback(() => {
    try {
      return {
        whiteSolidLine: getElement("white-solid"),
        whiteGradientLine: getElement("white-gradient"),
        redSolidLine: getElement("red-solid"),
        redGradientLine: getElement("red-gradient"),
        titleName: getElement("title-name"),
        titleTitle: getElement("title-title"),
        titlePortfolio: getElement("title-portfolio"),
        titleRoute: getElement("title-route"),
      };
    } catch (error) {
      console.log(error);
      return null;
    }
  }, [getElement]);

  const getContainers: () => Containers | null = useCallback(() => {
    try {
      return {
        leftTitle: getElement("left-title"),
        rightTitle: getElement("right-title"),
        leftTitleContainer: getElement("left-title-container"),
        rightTitleContainer: getElement("right-title-container"),
      };
    } catch (error) {
      console.log(error);
      return null;
    }
  }, [getElement]);

  useEffect(() => {
    const targets = getTargets();
    if (!targets) return;

    const paddingLeftTemp =
      getComputedStyle(targets.titlePortfolio).paddingLeft ?? "";
    const paddingRightTemp =
      getComputedStyle(targets.titleName).paddingRight ?? "";

    // This protects the DOM to put these padding values to 0
    // if users reload at the wrong time
    if (parseInt(paddingLeftTemp) && parseInt(paddingRightTemp)) {
      setPaddingLeft(paddingLeftTemp);
      setPaddingRight(paddingRightTemp);
    }
  }, [getTargets]);

  useGSAP(
    () => {
      const fromPage = pages.get(fromRoute);
      const toPage = pages.get(toRoute);
      const targets = getTargets();
      const containers = getContainers();

      if (
        !fromPage ||
        !toPage ||
        toPage === fromPage ||
        !targets ||
        !containers
      )
        return;

      const title = language === "en" ? toPage?.titleEn : toPage?.titleSv ?? "";

      if (fromPage.route === "/") {
        collapse(title);
      }

      if (toPage?.route === "/") {
        uncollapse();
      }

      if (toPage?.route !== "/" && fromPage?.route !== "/") {
        swapTitle(title);
      }

      setFromRoute(toRoute);
    },
    {
      dependencies: [fromRoute, toRoute, pages, language],
    }
  );

  useGSAP(
    () => {
      if (language === fromLanguage) return;

      setFromLanguage(language);

      if (!page) return;

      swapTitle(language === "en" ? page.titleEn : page.titleSv);
    },
    { dependencies: [language, page, fromLanguage] }
  );

  const collapse = useCallback(
    async (routeTitle: string) => {
      const targets = getTargets();
      const containers = getContainers();
      if (!targets || !containers) return;

      await collapseHeader(targets, containers, {
        beat,
        paddingLeft,
        paddingRight,
        language,
        routeTitle,
      });
    },
    [paddingLeft, paddingRight, language, getTargets, getContainers]
  );

  const uncollapse = useCallback(() => {
    const targets = getTargets();
    const containers = getContainers();
    if (!targets || !containers) return;

    setupUncollapseHeader(targets, containers, { paddingLeft, paddingRight });
    uncollapseHeader(targets, containers, {
      beat,
      paddingLeft,
      paddingRight,
      language,
    });
  }, [paddingLeft, paddingRight, language, getTargets, getContainers]);

  const swapTitle = useCallback(
    (toName: string) => {
      const targets = getTargets();
      const containers = getContainers();
      if (!targets || !containers) return;

      swapRouteTitle(targets, toName, { beat });
    },
    [getTargets, getContainers]
  );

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
          <h1
            onClick={() => router.push("/")}
            className="link-like"
            id="title-portfolio"
          >
            Portfolio
          </h1>
          <h2 id="title-route"></h2>
        </div>
        <div id="red-gradient" />
      </div>
    </div>
  );
}
