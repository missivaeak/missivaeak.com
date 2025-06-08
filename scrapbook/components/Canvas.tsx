"use client";

import { useEffect, useState } from "react";
import makeScrapbook from "../workflow/makeScrapbook";

export default function Canvas() {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>();

  useEffect(() => {
    if (canvas) {
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;

      const { refreshCanvas, kill } = makeScrapbook(canvas);

      const onResize = function () {
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        refreshCanvas();
      };

      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        kill();
      };
    }
  }, [canvas]);

  return <canvas id="scrapbook-canvas" ref={setCanvas} />;
}
