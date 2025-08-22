"use client";

import { useState } from "react";
import ZoomSlider from "./ZoomSlider";
import ConnectionStatusHUD from "./ConnectionStatusHUD";
import ToolSelector from "./ToolSelector";
import useScrapbook from "./hooks/useScrapbook";
import ContextMenu from "./ContextMenu";
import StyleSelector from "./StyleSelector";

export default function Canvas() {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const {
    zoomControls,
    connectionStatus,
    toolSelectorControls,
    contextMenuControls,
    styleSelectorControls
  } = useScrapbook(canvas);

  return (
    <>
      <div className="left-menu-drawer">
        <ToolSelector {...toolSelectorControls} />
        <StyleSelector {...styleSelectorControls} />
      </div>
      <ZoomSlider {...zoomControls} />
      <ConnectionStatusHUD connectionStatus={connectionStatus} />
      <ContextMenu {...contextMenuControls} />
      <canvas id="scrapbook-canvas" ref={setCanvas} />
    </>
  );
}
