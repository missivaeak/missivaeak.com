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
              A survey for a Ph.D., built to specification and to be sent out
              later this year. Currently in development.
            </p>
            <p>
              The system is built with postgreSQL, Express, VueJS and NodeJS.
            </p>
            <p>
              <a href="https://www.github.com/missivaeak/ergodic-survey">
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
              En enkätundersökning för en doktorsavhandling, byggd enligt
              specifikation och kommer skickas ut för svarsinsamling senare i
              år.
            </p>
            <p>Systemet är byggt i postgreSQL, Express, VueJS och NodeJS.</p>
            <p>
              <a href="https://www.github.com/missivaeak/ergodic-survey">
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
        <img src="/img/thumbnail/survey1.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/survey2.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/survey3.jpg" onClick={imageToModal} />
        <img src="/img/thumbnail/survey4.jpg" onClick={imageToModal} />
      </div>
    </div>
  );
}
