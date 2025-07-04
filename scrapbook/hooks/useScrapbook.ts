import { useEffect, useState } from "react";
import makeScrapbook from "../workflow/makeScrapbook";
import { ConnectionStatus } from "../components/ConnectionStatusHUD";
import { ZoomOptions } from "../workflow/makeView";
import useZoomControls, { ZoomControls } from "./useZoomControls";
import { Bus } from "../types/Bus";
import useConnectionStatus from "./useConnectionStatus";

type ScrapbookHook = {
  zoomControls?: ZoomControls;
  connectionStatus?: ConnectionStatus;
}

export default function useScrapbook(canvas: HTMLCanvasElement | null): ScrapbookHook {
  const [bus, setBus] = useState<Bus>();
  const connectionStatus = useConnectionStatus(bus);
  const zoomControls = useZoomControls(bus);
  
  useEffect(() => {
    if (canvas) {
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;

      const { kill, bus } = makeScrapbook(canvas);

      /** Setup */
      const onResize = function() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        bus.emit('canvasResized');
      };

      setBus(bus)

      window.addEventListener("resize", onResize);

      /** Teardown */
      return () => {
        window.removeEventListener("resize", onResize);
        kill;
      }
    }
  }, [canvas])

  return { connectionStatus, zoomControls };
}