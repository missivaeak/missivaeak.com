"use client";
import { type MouseEvent, useCallback, useMemo } from "react";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import type { ScrollableElementProps } from "./Scrollable";

export default function Scrapbook({ ref, style }: ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              This is a shared and persistent painting web app. Try it out at{" "}
              <a href="https://scrapbook.missivaeak.com/">
                scrapbook.missivaeak.se
              </a>
              .
            </p>

            <p>
              It supports drawing rectangles and circles of any colour, fill and
              borders. Users can move or delete shapes added. All of this is
              shared with anyone on the app at the same and also retained
              indefinietly.
            </p>

            <p>
              The app uses the Canvas API to draw everything on the painting
              surface. The scrapbook state and updates are shared with users
              through a websocket server with an SQLite database.
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>
              Detta är en delat, beständig webb-app för att rita former. Testa
              appen på{" "}
              <a href="https://scrapbook.missivaeak.com/">
                scrapbook.missivaeak.se
              </a>
              .
            </p>

            <p>
              Appen stödjer att rita rektanglar och cirklar med valfri färg,
              ifylld eller med border. Dessutom kan användare flytta eller ta
              bort former. Allt detta delas med andra som använder appen
              samtidigt samt sparas tills vidare.
            </p>

            <p>
              För att åstadkomma detta används Canvas API för att rita till
              ritytan. Ritytans state och uppdateringar delas mellan användare
              genom en websocket-server som använder en SQLite-databas.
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
    [updateModal],
  );

  return (
    <div className="project-body-item" ref={ref} style={style}>
      <div className="half-width">{body}</div>

      <div className="half-width images">
        <img
          src="/img/thumbnail/scrapbook1.png"
          onClick={imageToModal}
          alt="Project thumbnail"
        />
        <img
          src="/img/thumbnail/scrapbook2.png"
          onClick={imageToModal}
          alt="Project thumbnail"
        />
        <img
          src="/img/thumbnail/scrapbook3.png"
          onClick={imageToModal}
          alt="Project thumbnail"
        />
        <img
          src="/img/thumbnail/scrapbook4.png"
          onClick={imageToModal}
          alt="Project thumbnail"
        />
      </div>
    </div>
  );
}
