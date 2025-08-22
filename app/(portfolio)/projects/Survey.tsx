"use client";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import { MouseEvent, useCallback, useMemo } from "react";
import { ScrollableElementProps } from "./Scrollable";

export default function Survey({ ref, style }: ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              This project is a survey for a Ph.D which was held during 2024 and
              2025. I built the site in close collaboration with the doctoral
              student. As long as the site is up it can be found at{" "}
              <a href="https://www.slippedseemings.com/">slippedseemings.com</a>
              .
            </p>
            <p>
              On top of designing and programming the site I also was
              responsible for hosting and supporting it.
            </p>
            <p>
              Frontend built with VueJS and backend with PostgreSQL and NodeJS.
              Hosted on a VPS with pm2.
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>
              Detta projekt är enkätundersökning för en doktorsavhandling som
              genomfördes under 2024 och 2025. Jag byggde den i tätt samarbete
              med doktoranden. Så länge sidan är uppe kan den hittas på{" "}
              <a href="https://www.slippedseemings.com/">slippedseemings.com</a>
              .
            </p>
            <p>
              Utöver design och programmering så hostade jag även sidan samt
              ansvarade för support under dess löptid.
            </p>
            <p>
              Frontend byggd med VueJS och backend med PostgreSQL och NodeJS.
              Hostad på en VPS med pm2.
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
        <img src="/img/thumbnail/survey2-1.png" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/survey2-2.png" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/survey2-3.png" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/survey2-4.png" onClick={imageToModal} alt="Project thumbnail" />
      </div>
    </div>
  );
}
