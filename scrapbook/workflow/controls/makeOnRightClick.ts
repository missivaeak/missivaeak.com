import { Bus } from "@/scrapbook/types/Bus";
import { getRandomNiceColour } from "@/scrapbook/utils";
import { v4 } from "uuid";

export default function makeOnRightClick(bus: Bus) {
  return function onRightClick(event: MouseEvent) {
    bus.emit('withMouseToWorld', { x: event.clientX, y: event.clientY }, ({x, y}) => {
      bus.emit('instruction', {
        type: 'item.add',
        item: {
          id: v4(),
          persist: true,
          type: "rectangle",
          payload: {
            width: 1,
            height: 1
          },
          colour: getRandomNiceColour(),
          coordinates: { x, y }
        }
      })
    })
  }
}