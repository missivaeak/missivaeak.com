import { Bus } from "@/scrapbook/types/Bus";
import { ZoomOptions } from "../makeView";
import { ZOOM_MAX, ZOOM_MIN } from "@/scrapbook/constants";

export default function makeOnWheel(bus: Bus) {
  return function onWheel(event: WheelEvent) {
    bus.emit('withMouseToView', { x: event.clientX, y: event.clientY }, ({ x, y }) => {
      bus.emit('withZoom', (zoomAmount) => {
        const zoomDiff = event.deltaY >= 0 ? -10 : 10;
        const amount = Math.max(ZOOM_MIN, Math.min(zoomAmount + zoomDiff, ZOOM_MAX));
        const zoomOptions: ZoomOptions = {
          amount,
          origin: { x, y }
        };
    
        bus.emit('zoom', zoomOptions);
      })
    })
  }
}