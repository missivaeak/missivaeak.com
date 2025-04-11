"use client";

import { useLanguageStore } from "@/store/store";
import { modulo } from "@/utils/utils";
import {
  JSX,
  PropsWithChildren,
  RefObject,
  useCallback,
  useRef,
  useState,
} from "react";
import MieVs from "./MieVs";
import Scooter from "./Scooter";
import Survey from "./Survey";
import { CSSTransition } from "react-transition-group";
import Scrollable from "./Scrollable";

type Props = {
  params: Promise<Record<string, string>>;
};

type ProjectProps = {
  ref: RefObject<HTMLDivElement | null>;
};

type Project = {
  key: string;
  title: string;
  element: JSX.Element;
};

export type AnimationDispatch = {
  current: Project;
  next: Project;
  from: "right" | "left";
};

export default function ProjectPage({ params }: Props) {
  const [dispatch, setDispatch] = useState<AnimationDispatch | null>();
  const projectRef = useRef<HTMLDivElement>(null);
  const projects: Project[] = [
    {
      key: "mie-vs",
      title: "mie-vs",
      element: <MieVs />,
    },
    {
      key: "scooter",
      title: "best scooter",
      element: <Scooter />,
    },
    {
      key: "survey",
      title: "slippedseemings.com",
      element: <Survey />,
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

  const animateTitle = useCallback(
    (dispatch: AnimationDispatch, title: string) => {},
    []
  );

  // useGSAP(
  //   () => {
  //     setDispatch(null);
  //     const body = bodyRef.current;
  //     const title = titleRef.current;
  //     if (!dispatch || !body || !title) return;

  //     scrollBody(dispatch, body);
  //     // animateTitle(dispatch);
  //     // use dispatch to animate
  //   },
  //   { dependencies: [dispatch] }
  // );

  // useEffect(() => {
  //   for (const p of projects) {
  //     const element = p.ref.current;
  //     if (!element) continue;

  //     if (p.key === project.key) {
  //       element.style.display = "flex";
  //     }
  //   }
  // }, []);

  // for (const project of projects) {
  //   project.ref = useRef(null);
  //   project.content = cloneElement(project.content, { ref: project.ref });
  // }
  const [testIn, setTestIn] = useState(true);
  const testRef = useRef(null);
  const [leftNode, setLeftNode] = useState(project.element);
  const [rightNode, setRightNode] = useState(<></>);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const Left = useCallback(
    ({ ref }: { ref: RefObject<HTMLDivElement | null> }) => {
      return <div ref={ref}>{leftNode}</div>;
    },
    [leftNode]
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

        <div className="project-body" ref={bodyRef}>
          <Scrollable mounted={testIn} ref={leftRef} direction="left">
            <MieVs ref={leftRef} />
          </Scrollable>
          {/* <CSSTransition in timeout={500} classNames="project-transition">
            <project.component ref={projectRef} />
          </CSSTransition> */}
          {/* <CSSTransition
            nodeRef={leftRef}
            in={testIn}
            timeout={200}
            classNames="scroll-left"
          >
            <Left ref={leftRef} />
          </CSSTransition> */}
          <button onClick={() => setTestIn(false)}>TEST</button>
        </div>

        <div className="project-gradient-bottom"></div>
      </div>
    </>
  );
}
