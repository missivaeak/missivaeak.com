import { Bus } from "@/scrapbook/types/Bus";

export default function makeOnKey(bus: Bus) {
  const onAlt = function(event: KeyboardEvent) {
    bus.emit('withCanvas', (canvas) => {
      canvas.style.cursor = "grab";

      document.addEventListener('keyup', onKeyUp)
    });
  }

  const onKeyUp = function(event: KeyboardEvent) {
    bus.emit('withCanvas', (canvas) => {
      canvas.style.cursor = "unset";
      document.removeEventListener('keyup', onKeyUp)
    });
  }

  return function onKey(event: KeyboardEvent) {
    switch (event.key) {
      case 'Alt':
        event.preventDefault();
        onAlt(event);
    }
  }
}