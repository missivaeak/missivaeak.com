import { useEffect, useState } from "react";
import { Bus } from "../types/Bus";
import { ZoomOptions } from "../workflow/makeView";
import { ConnectionStatus } from "../components/ConnectionStatusHUD";

export default function useConnectionStatus(bus?: Bus) {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({ online: false, latency: 0 });
  
  useEffect(() => {
    if (bus) {
      const onConnectionStatus = function(updatedConnectionStatus: Partial<ConnectionStatus>) {
        setConnectionStatus({
          ...connectionStatus,
          ...updatedConnectionStatus,
        });
      }

      bus.on('connectionStatus', onConnectionStatus);

      return () => {
        bus.off('connectionStatus', onConnectionStatus)
      };
    }
  }, [bus]);

  return connectionStatus
}