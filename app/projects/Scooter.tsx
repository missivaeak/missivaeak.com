"use client";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import { MouseEvent, RefObject, useCallback, useMemo } from "react";
import { ScrollableElementProps } from "./Scrollable";

type Props = {};

export default function Survey({ ref, style }: Props & ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              Mock system for a fictitious electrical scooter business, created
              in a group of four for the university programme.
            </p>
            <p>
              REST API, WebSocket and script in Express+Typescript. Web GUI in
              React and mobile app in ReactNative. Simulation by Docker och
              NodeJS.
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
              grupp om fyra personer inom utbildningen.
            </p>
            <p>
              REST API, WebSocket och script i Express+Typescript. Webb-GUI i
              React och mobil-app i ReactNative. Simulering med hjälp av Docker
              och NodeJS.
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
        updateModal(<img src={url} />);
      }
    },
    [updateModal]
  );

  return (
    <div className="project-body-item" ref={ref} style={style}>
      <div className="half-width">{body}</div>

      <div className="half-width images">
        <img src="/img/thumbnail/bestscooter1.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/bestscooter2.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/bestscooter3.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/bestscooter4.jpg" onClick={imageToModal} />
      </div>
    </div>
  );
}
