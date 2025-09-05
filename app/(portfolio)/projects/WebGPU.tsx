"use client";
import { useLanguageStore, useModalStore } from "@/store/store";
import { getFullsizeImageUrl } from "@/utils/utils";
import { MouseEvent, useCallback, useMemo } from "react";
import { ScrollableElementProps } from "./Scrollable";

export default function WebGPU({ ref, style }: ScrollableElementProps) {
  const language = useLanguageStore((state) => state.language);
  const body = useMemo(() => {
    switch (language) {
      case "en": {
        return (
          <>
            <p>
              A 3d engine created as hobby project in order learn more about
              graphics programming. It uses the new{" "}
              <a href="https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API">
                WebGPU Web API
              </a>{" "}
              to create a 3d world.
            </p>

            <p>
              The world is generated programatically from Perlin noise as well
              as a few textures. Check it out <a href="/webgpu">here</a>, try
              using the debug tool if you want to tweak some parameters.
            </p>

            <p>
              Some of the features implemented in the engine are lighting, water
              wave shaders, collision detection, procedural world generation and
              player controls.
            </p>
          </>
        );
      }
      default: {
        return (
          <>
            <p>
              En 3d-motor skapad som ett hobbyprojekt för att lära mig mer om
              grafik-programmering. Motorn använder den nya{" "}
              <a href="https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API">
                WebGPU Web API:n
              </a>{" "}
              för att skapa en 3d-värld.
            </p>

            <p>
              Världen genereras programmatiskt från Perlinbrus och ett fåtal
              texturer. Kolla in projeketet på{" "}
              <a href="/webgpu">missivaeak.com/webgpu</a>, prova att justera
              några av parametrarna i debug-verktyget.
            </p>

            <p>
              Bland annat är belysning, en våg-shader, kollision, procedurell
              generering av välden och spelarkontroller implementerat.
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
        <img src="/img/thumbnail/webgpu1.png" onClick={imageToModal} alt="Project thumbnail" className="desaturate" />
        <img src="/img/thumbnail/webgpu2.png" onClick={imageToModal} alt="Project thumbnail" className="desaturate" />
        <img src="/img/thumbnail/webgpu3.png" onClick={imageToModal} alt="Project thumbnail" className="desaturate" />
        <img src="/img/thumbnail/webgpu4.png" onClick={imageToModal} alt="Project thumbnail" className="desaturate" />
      </div>
    </div>
  );
}
