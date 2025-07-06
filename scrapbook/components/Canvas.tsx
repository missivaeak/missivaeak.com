"use client";

import { useState } from "react";
import ZoomSlider from "./ZoomSlider";
import ConnectionStatusHUD from "./ConnectionStatusHUD";
import ToolSelector from "./ToolSelector";
import useScrapbook from "./hooks/useScrapbook";

export default function Canvas() {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const { zoomControls, connectionStatus, toolSelectorControls } =
    useScrapbook(canvas);

  return (
    <>
      <ToolSelector {...toolSelectorControls} />
      <ZoomSlider {...zoomControls} />
      <ConnectionStatusHUD connectionStatus={connectionStatus} />
      <canvas id="scrapbook-canvas" ref={setCanvas} />
    </>
  );
}
