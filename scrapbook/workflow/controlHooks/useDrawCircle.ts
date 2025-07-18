import { Bus } from "@/scrapbook/types/Bus";
import { ControlDispatch } from "@/scrapbook/types/Controls";
import { getRandomNiceColour } from "@/scrapbook/utils";
import { v4 } from "uuid";

export default function useDrawCircle(bus: Bus) {
  const onControlDispatch: (...args: ControlDispatch) => void = function(key, controlState, event) {
    if (!(key === 'Lmb' && controlState.tool === 'drawCircle' && !controlState.altPressed)) {
      return;
    }

    bus.emit('withMouseToWorld', { x: event.offsetX, y: event.offsetY }, ({x, y}) => {
      bus.emit('instruction', {
        type: 'item.add',
        item: {
          id: v4(),
          persist: true,
          coordinates: { x, y },
          rotation: 0,
          colour: getRandomNiceColour(),
          type: "circle",
          payload: {
            minorRadius: 0.6,
            majorRadius: 0.6
          }
        }
      })
    })    
  }

  bus.on('controlDispatch', onControlDispatch);

  const kill = function() {
    bus.off('controlDispatch', onControlDispatch);
  };

  return { kill };
}