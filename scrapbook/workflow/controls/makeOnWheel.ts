import { Bus } from "@/scrapbook/types/Bus";
import { ZoomOptions } from "../makeView";

export default function makeOnWheel(bus: Bus) {
  return function onWheel(event: WheelEvent) {
    bus.emit('withMouseToView', { x: event.clientX, y: event.clientY }, ({ x, y }) => {
      const zoomOptions: ZoomOptions = {
        amount: event.deltaY >= 0 ? -1 : 1,
        origin: { x, y }
      };
  
      bus.emit('zoom', zoomOptions);
    })
  }
}