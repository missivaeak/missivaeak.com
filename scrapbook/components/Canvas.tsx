"use client";

import { useState } from "react";
import ZoomSlider from "./ZoomSlider";
import ConnectionStatusHUD from "./ConnectionStatusHUD";
import ToolSelector from "./ToolSelector";
import useScrapbook from "./hooks/useScrapbook";
import ContextMenu from "./ContextMenu";
import ColourSelector from "./ColourSelector";

export default function Canvas() {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const {
    zoomControls,
    connectionStatus,
    toolSelectorControls,
    contextMenuControls,
    colourSelectorControls
  } = useScrapbook(canvas);

  return (
    <>
      <div className="left-menu-drawer">
        <ToolSelector {...toolSelectorControls} />
        <ColourSelector {...colourSelectorControls} />
      </div>
      <ZoomSlider {...zoomControls} />
      <ConnectionStatusHUD connectionStatus={connectionStatus} />
      <ContextMenu {...contextMenuControls} />
      <canvas id="scrapbook-canvas" ref={setCanvas} />
    </>
  );
}
