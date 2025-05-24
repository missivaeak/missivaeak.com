"use client";

import { useLanguageStore } from "@/store/store";
import { modulo } from "@/utils/utils";
import {
  JSX,
  RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import MieVs from "./MieVs";
import Scooter from "./Scooter";
import Survey from "./Survey";
import Scrollable, {
  ScrollableElement,
  ScrollableElementProps,
  ScrollableSignal,
} from "./Scrollable";
import WebGPU from "./WebGPU";

type Props = {};

type Project = {
  key: string;
  title: string;
  component: ScrollableElement;
  signaller: (signal: ScrollableSignal) => void;
  signal: ScrollableSignal;
};

export type AnimationDispatch = {
  current: Project;
  next: Project;
  from: "right" | "left";
};

function withTitle(title: string) {
  return ({ ref, style }: ScrollableElementProps) => (
    <h3 className="project-header-title-item" ref={ref} style={style}>
      {title}
    </h3>
  );
}

export default function ProjectPage({}: Props) {
  const [dispatch, setDispatch] = useState<AnimationDispatch | null>();
  const [webgpuSignal, setWebgpuSignal] = useState<ScrollableSignal>("in-left");
  const [scooterSignal, setScooterSignal] =
    useState<ScrollableSignal>("out-right");
  const [surveySignal, setSurveySignal] =
    useState<ScrollableSignal>("out-right");
  const projects: Project[] = useMemo(
    () => [
      {
        key: "webgpu",
        title: "webgpu",
        component: WebGPU,
        signaller: setWebgpuSignal,
        signal: webgpuSignal,
      },
      {
        key: "scooter",
        title: "best scooter",
        component: Scooter,
        signaller: setScooterSignal,
        signal: scooterSignal,
      },
      {
        key: "survey",
        title: "slippedseemings.com",
        component: Survey,
        signaller: setSurveySignal,
        signal: surveySignal,
      },
    ],
    [webgpuSignal, scooterSignal, surveySignal]
  );
  const [project, setProject] = useState<Project>(projects[0]);
  const navigateProject = useCallback(
    (offset: number) => {
      const i = projects.findIndex((p) => p.key === project.key);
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

  useEffect(() => {
    setDispatch(null);

    if (!dispatch) return;

    for (const project of projects) {
      if (![dispatch.current.key, dispatch.next.key].includes(project.key)) {
        project.signaller("unmounted");
      }
    }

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
  }, [dispatch]);

  return (
    <>
      <div className="project">
        <div className="project-header">
          <div className="project-header-prev">
            <a className="link-like" onClick={() => navigateProject(-1)}>
              {language === "en" ? "↼ Previous" : "↼ Föregående"}
            </a>
          </div>

          <div className="project-header-title-wrapper">
            <div className="project-header-title">
              {projects.map((project) => {
                return (
                  <Scrollable
                    key={project.key}
                    signal={project.signal}
                    component={withTitle(project.title)}
                  />
                );
              })}
            </div>
          </div>

          <div className="project-header-next">
            <a className="link-like" onClick={() => navigateProject(1)}>
              {language === "en" ? "Next ⇁" : "Nästa ⇁"}
            </a>
          </div>
        </div>

        <div className="project-gradient-top"></div>

        <div className="project-body-wrapper">
          <div className="project-body">
            {projects.map((project) => {
              return (
                <Scrollable
                  key={project.key}
                  signal={project.signal}
                  component={project.component}
                />
              );
            })}
          </div>
        </div>

        <div className="project-gradient-bottom"></div>
      </div>
    </>
  );
}
