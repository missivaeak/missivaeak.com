import { useEffect, useState } from "react";
import makeScrapbook, { Dimensions } from "../workflow/makeScrapbook";
import { ConnectionStatus } from "../components/ConnectionStatusHUD";
import { ZoomOptions } from "../workflow/makeView";
import useZoomControls, { ZoomControls } from "./useZoomControls";
import { Bus } from "../types/Bus";
import useConnectionStatus from "./useConnectionStatus";
import useToolSelectorControls, { ToolSelectorControls } from "./useToolSelectorControls";

type ScrapbookHook = {
  zoomControls?: ZoomControls;
  connectionStatus?: ConnectionStatus;
  toolSelectorControls?: ToolSelectorControls;
}

export default function useScrapbook(canvas: HTMLCanvasElement | null): ScrapbookHook {
  const [bus, setBus] = useState<Bus>();
  const connectionStatus = useConnectionStatus(bus);
  const zoomControls = useZoomControls(bus);
  const toolSelectorControls = useToolSelectorControls(bus);
  
  useEffect(() => {
    if (canvas) {
      const dimensions = {
        width: window.innerWidth,
        height: window.innerHeight
      }
      const { kill, bus, resize } = makeScrapbook({ canvas, dimensions });
      
      const onResize = function(_: Event) {
        resize({
          width: window.innerWidth,
          height: window.innerHeight
        });
      }

      setBus(bus)
      window.addEventListener("resize", onResize);

      /** Teardown */
      return () => {
        window.removeEventListener("resize", onResize);
        kill;
      }
    }
  }, [canvas])

  return { connectionStatus, zoomControls, toolSelectorControls };
}