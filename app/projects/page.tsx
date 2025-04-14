"use client";

import { useLanguageStore } from "@/store/store";
import { modulo } from "@/utils/utils";
import {
  JSX,
  PropsWithChildren,
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import MieVs from "./MieVs";
import Scooter from "./Scooter";
import Survey from "./Survey";
import { CSSTransition } from "react-transition-group";
import Scrollable, { ScrollableSignal } from "./Scrollable";
import { useGSAP } from "@gsap/react";

type Props = {
  params: Promise<Record<string, string>>;
};

type ProjectProps = {
  ref: RefObject<HTMLDivElement | null>;
};

type Project = {
  key: string;
  title: string;
  ref: RefObject<HTMLDivElement | null>;
  signaller: (signal: ScrollableSignal) => void;
};

export type AnimationDispatch = {
  current: Project;
  next: Project;
  from: "right" | "left";
};

export default function ProjectPage({ params }: Props) {
  const [dispatch, setDispatch] = useState<AnimationDispatch | null>();
  const mieVsRef = useRef<HTMLDivElement>(null)
  const scooterRef = useRef<HTMLDivElement>(null)
  const surveyRef = useRef<HTMLDivElement>(null)
  const [mieVsSignal, setMieVsSignal] = useState<ScrollableSignal>("in-left");
  const [scooterSignal, setScooterSignal] = useState<ScrollableSignal>("out-right");
  const [surveySignal, setSurveySignal] = useState<ScrollableSignal>("out-right");
  const projects: Project[] = [
    {
      key: "mie-vs",
      title: "mie-vs",
      ref: mieVsRef,
      signaller: setMieVsSignal
    },
    {
      key: "scooter",
      title: "best scooter",
      ref: scooterRef,
      signaller: setScooterSignal
    },
    {
      key: "survey",
      title: "slippedseemings.com",
      ref: surveyRef,
      signaller: setSurveySignal
    },
  ];
  const [project, setProject] = useState<Project>(projects[0]);
  const navigateProject = useCallback(
    (offset: number) => {
      const i = projects.findIndex((p) => p.key === project?.key);
      const nextI = modulo(i + offset, projects.length);

      setProject(projects[nextI]);
      setDispatch({
        current: projects[i],
        next: projects[nextI],
        from: offset > 0 ? "right" : "left",
      });
    },
    [project]
  );
  const language = useLanguageStore((state) => state.language);
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDispatch(null);
    
    if (!dispatch) return;
  
    switch (dispatch.from) {
      case "left": {
        dispatch.current.signaller("out-right");
        dispatch.next.signaller("in-left");
        break;
      }

      case "right": {
        dispatch.current.signaller("out-left");
        dispatch.next.signaller("in-right");
        break;
      }
    }
      
  }, [dispatch])

  return (
    <>
      <div className="project">
        <div className="project-header">
          <div className="project-header-prev">
            <a className="link-like" onClick={() => navigateProject(-1)}>
              {language === "en" ? "↼ Previous" : "↼ Föregående"}
            </a>
          </div>

          <div className="project-header-title" ref={titleRef}>
            <h3>{project.title}</h3>
          </div>

          <div className="project-header-next">
            <a className="link-like" onClick={() => navigateProject(1)}>
              {language === "en" ? "Next ⇁" : "Nästa ⇁"}
            </a>
          </div>
        </div>
        
        <div className="project-gradient-top"></div>

        <div className="project-body-wrapper">
          <div className="project-body" ref={bodyRef}>
            <Scrollable signal={mieVsSignal} component={MieVs} />
            <Scrollable signal={scooterSignal} component={Scooter} />
            <Scrollable signal={surveySignal} component={Survey} />
          </div>
        </div>

        <div className="project-gradient-bottom"></div>
      </div>
    </>
  );
}
