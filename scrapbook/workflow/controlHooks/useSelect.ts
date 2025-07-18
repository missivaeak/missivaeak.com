import { Bus } from "@/scrapbook/types/Bus";
import { ControlDispatch } from "@/scrapbook/types/Controls";
import { v4 } from "uuid";

export default function useSelect(bus: Bus) {
  const onControlDispatch: (...args: ControlDispatch) => void = function(key, controlState, event) {
    if (!(key === 'Lmb' && controlState.tool === 'select')) {
      return;
    }

    // start selection
  }

  bus.on('controlDispatch', onControlDispatch);

  const kill = function() {
    bus.off('controlDispatch', onControlDispatch);
  };

  return { kill };
}