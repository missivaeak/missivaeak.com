import { v4 } from "uuid";
import { Bus } from "../types/Bus"
import { getRandomColour, getRandomNiceColour, preventDefault } from "../utils";
import makeOnAltClick from "./controls/makeOnAltClick";
import makeOnNeutralClick from "./controls/makeOnNeutralClick";
import makeOnKey from "./controls/makeOnKey";
import makeOnRightClick from "./controls/makeOnRightClick";
import makeOnWheel from "./controls/makeOnWheel";
import makeOnShiftClick from "./controls/makeOnShiftClick";
import makeOnCtrlClick from "./controls/makeOnCtrlClick";

export default function makeUi(bus: Bus) {
  const onClick = function(event: MouseEvent) {
    event.preventDefault();
    switch (event.button) {
      case 0:
        return onLeftClick(event);
      case 2:
        return onRightClick(event);
    }
  }

  const onLeftClick = function(event: MouseEvent) {
    if (event.shiftKey) return onShiftClick(event);
    if (event.ctrlKey) return onCtrlClick(event);
    if (event.altKey) return onAltClick(event);
    return onNeutralClick(event);
  }

  const onRightClick = makeOnRightClick(bus);
  const onNeutralClick = makeOnNeutralClick(bus);
  const onAltClick = makeOnAltClick(bus);
  const onShiftClick = makeOnShiftClick(bus);
  const onCtrlClick = makeOnCtrlClick(bus);
  const onWheel = makeOnWheel(bus);
  const onKey = makeOnKey(bus);

  const kill = function() {
    bus.emit('withCanvas', (canvas) => {
      canvas.removeEventListener('mousedown', onClick);
      canvas.removeEventListener('contextmenu', preventDefault);
      canvas.removeEventListener('wheel', onWheel);
    });
    
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keypress', onKey);
  }

  bus.emit('withCanvas', (canvas) => {
    canvas.addEventListener('mousedown', onClick);
    canvas.addEventListener('contextmenu', preventDefault)
    canvas.addEventListener('wheel', onWheel)
  })
  
  window.addEventListener('keydown', onKey);
  window.addEventListener('keypress', onKey);

  return {
    kill
  }
}