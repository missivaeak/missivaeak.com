"use client";

import { useLanguageStore } from "@/store/store";
import { modulo } from "@/utils/utils";
import React, {
  ReactElement,
  use,
  useCallback,
  useEffect,
  useState,
} from "react";
import MieVs from "./MieVs";
import Scooter from "./Scooter";
import Survey from "./Survey";
import { useGSAP } from "@gsap/react";

type Props = {
  params: Promise<Record<string, string>>;
};

type Project = {
  key: string;
  title: string;
  content: ReactElement;
};

const projects: Project[] = [
  {
    key: "mie-vs",
    title: "mie-vs",
    content: <MieVs />,
  },
  {
    key: "scooter",
    title: "best scooter",
    content: <Scooter />,
  },
  {
    key: "survey",
    title: "slippedseemings.com",
    content: <Survey />,
  },
];

type AnimationDispatch = {
  element: ReactElement;
  from: "right" | "left";
};

export default function ProjectPage({ params }: Props) {
  const [dispatch, setDispatch] = useState<AnimationDispatch | null>();
  const [project, setProject] = useState<Project>(projects[0]);
  const [content, setContent] = useState<ReactElement>(projects[0].content);
  const [title, setTitle] = useState<ReactElement>(<>{projects[0].title}</>);
  const navigateProject = useCallback(
    (offset: number) => {
      const i = projects.findIndex((p) => p.key === project?.key);
      const nextI = modulo(i + offset, projects.length);

      setProject(projects[nextI]);
      setDispatch({
        element: projects[nextI].content,
        from: offset > 0 ? "right" : "left",
      });
    },
    [projects, project]
  );
  const language = useLanguageStore((state) => state.language);

  useGSAP(
    () => {
      if (!dispatch) return;

      // use dispatch to animate

      setDispatch(null);
    },
    { dependencies: [dispatch, content, title] }
  );

  return (
    <>
      <div className="project">
        <div className="project-header">
          <div className="project-header-prev">
            <a className="link-like" onClick={() => navigateProject(-1)}>
              {language === "en" ? "↼ Previous" : "↼ Föregående"}
            </a>
          </div>

          <div className="project-header-title">
            <h3>{project.title}</h3>
            <h3>{project.title}</h3>
          </div>

          <div className="project-header-next">
            <a className="link-like" onClick={() => navigateProject(1)}>
              {language === "en" ? "Next ⇁" : "Nästa ⇁"}
            </a>
          </div>
        </div>

        <div className="project-gradient-top"></div>

        <div className="project-body">{content}</div>

        <div className="project-gradient-bottom"></div>
      </div>
    </>
  );
}
