"use client";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import { MouseEvent, useCallback, useMemo } from "react";
import { ScrollableElementProps } from "./Scrollable";

export default function Scooter({ ref, style }: ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              Mock system for a fictitious electrical scooter business, created
              in a group of four for the university programme at Blekinge
              Institute of Technology.
            </p>
            <p>
              Frontend website in React and mobile app in ReactNative. Backend
              REST API and WebSocket in NodeJS. Simulation was made through
              scripted bot ran in Docker containers.
            </p>
            <p>
              <a href="https://github.com/orgs/best-scooter/repositories">
                GitHub
              </a>
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>
              Imitationsystem till ett påhittat elsparkcykelföretag, byggt i en
              fyra personer stop grupp som en del av utbildningen på Blekinge
              Tekniska Högskola.
            </p>
            <p>
              Frontend webbsida i React och mobil-app i ReactNative. Backend
              with REST API and WebSocket i NodeJS. Simulering genomfördes av
              scriptade bottar i Docker.
            </p>
            <p>
              <a href="https://github.com/orgs/best-scooter/repositories">
                GitHub
              </a>
            </p>
          </>
        );
      }
    }
  }, [language]);
  const updateModal = useModalStore((state) => state.updateContent);
  const imageToModal = useCallback(
    (event: MouseEvent) => {
      if (event.target instanceof HTMLImageElement) {
        const url = getFullsizeImageUrl(event.target.src);
        updateModal(<img src={url} alt="Project full size image" />);
      }
    },
    [updateModal]
  );

  return (
    <div className="project-body-item" ref={ref} style={style}>
      <div className="half-width">{body}</div>

      <div className="half-width images">
        <img src="/img/thumbnail/bestscooter1.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/bestscooter2.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/bestscooter3.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/bestscooter4.jpg" onClick={imageToModal} alt="Project thumbnail" />
      </div>
    </div>
  );
}
