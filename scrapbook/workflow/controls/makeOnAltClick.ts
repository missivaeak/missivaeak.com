import { Bus } from "@/scrapbook/types/Bus";

export default function makeOnAltClick(bus: Bus) {
  const onMove = function(event: MouseEvent) {
    bus.emit('pan', {
      x: event.movementX,
      y: event.movementY
    })
  }

  const teardown = function() {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', teardown);
  }

  return function onAltClick(event: MouseEvent) {
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', teardown);
  };
}