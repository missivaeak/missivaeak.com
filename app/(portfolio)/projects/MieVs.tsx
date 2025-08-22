"use client";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import { MouseEvent, useCallback, useMemo } from "react";
import { ScrollableElementProps } from "./Scrollable";

export default function MieVs({ ref, style }: ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              This is a mobile app of a kind of communication aid called Visual
              Scenes. It&apos;s targeted to help people who cannot talk on their own.
              Created as a hobby project. Link to{" "}
              <a href="https://apps.apple.com/us/app/snap-scene/id1057732816">
                another example
              </a>
              .
            </p>
            <p>The app is build in React Native with Typescript.</p>
            <p>
              <a href="https://github.com/missivaeak/mie-vs">GitHub</a>
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>
              Detta är en mobil-app av en sorts kommunikationshjälpmedel som
              kallas Visuella Scener. Används av personer som inte kan prata
              själva. Skapat som ett hobbyprojekt. Länk till ett{" "}
              <a href="https://apps.apple.com/us/app/snap-scene/id1057732816">
                annat exempel
              </a>
              .
            </p>
            <p>Appen är skapat i ReactNative med Typescript.</p>
            <p>
              <a href="https://github.com/missivaeak/mie-vs">GitHub</a>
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
        updateModal(<img src={url} alt="Project fullsize image" />);
      }
    },
    [updateModal]
  );

  return (
    <div className="project-body-item" ref={ref} style={style}>
      <div className="half-width">{body}</div>

      <div className="half-width images">
        <img src="/img/thumbnail/mie-vs1.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/mie-vs2.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/mie-vs3.jpg" onClick={imageToModal} alt="Project thumbnail" />
        <img src="/img/thumbnail/mie-vs4.jpg" onClick={imageToModal} alt="Project thumbnail" />
      </div>
    </div>
  );
}
