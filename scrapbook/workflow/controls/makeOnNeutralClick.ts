import { Bus } from "@/scrapbook/types/Bus";
import { getRandomNiceColour } from "@/scrapbook/utils";
import { v4 } from "uuid";

export default function makeOnNeutralClick(bus: Bus) {
  return function onNeutralClick(event: MouseEvent) {
    bus.emit('withMouseToWorld', { x: event.clientX, y: event.clientY }, ({x, y}) => {
      bus.emit('instruction', {
        type: 'item.add',
        item: {
          id: v4(),
          persist: true,
          type: "circle",
          payload: {
            minorRadius: 0.6,
            majorRadius: 0.6,
            angle: 0
          },
          colour: getRandomNiceColour(),
          coordinates: {
            x,
            y
          }
        }
      })
    })
  }
}