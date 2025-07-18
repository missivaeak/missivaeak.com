import { Bus } from "../types/Bus"
import { isKeybound, preventDefault } from "../utils";
import { TOOL_DEFAULT } from "../constants";
import { ControlState } from "../types/Controls";
import { isToolType, ToolType, toolTypes } from "../types/Tools";
import useZoom from "./controlHooks/useZoom";
import useDrawCircle from "./controlHooks/useDrawCircle";
import useDrawRectangle from "./controlHooks/useDrawRectangle";
import usePan from "./controlHooks/usePan";
import useSelect from "./controlHooks/useSelect";
import useOpenContextMenu from "./controlHooks/useOpenContextMenu";

export default function makeControls(bus: Bus) {
  const storedTool = localStorage.getItem('currentTool') ?? '';
  const controlState: ControlState = {
    tool: isToolType(storedTool) ? storedTool : TOOL_DEFAULT,
    action: 'none',
    altPressed: false,
    ctrlPressed: false,
    shiftPressed: false,
    rmbPressed: false,
    lmbPressed: false,
    selectedItems: []
  };

  const onKeyDown = function(event: KeyboardEvent) {
    switch (event.key) {
      case 'Shift':
        event.preventDefault();
        controlState.shiftPressed = true;
        break;
      case 'Ctrl':
        event.preventDefault();
        controlState.ctrlPressed = true;
        break;
      case 'Alt':
        event.preventDefault();
        controlState.altPressed = true;
        break;
    }

    updateCursor();
  };

  const onKeyUp = function(event: KeyboardEvent) {
    switch (event.key) {
      case 'Shift':
        event.preventDefault();
        controlState.shiftPressed = false;
        break;
      case 'Ctrl':
        event.preventDefault();
        controlState.ctrlPressed = false;
        break;
      case 'Alt':
        event.preventDefault();
        controlState.altPressed = false;
        break;
    }

    updateCursor();
  };

  const onKeyPress = function(event: KeyboardEvent) {
    if (isKeybound(event.key)) {
      bus.emit('controlDispatch', event.key, structuredClone(controlState), event);
    }
  };

  const onMouseDown = function(event: MouseEvent) {
    switch (event.button) {
      case 0:
        event.preventDefault();
        controlState.lmbPressed = true;
        bus.emit('controlDispatch', 'Lmb', structuredClone(controlState), event);
        break;
      case 2:
        event.preventDefault();
        controlState.rmbPressed = true;
        bus.emit('controlDispatch', 'Rmb', structuredClone(controlState), event);
        break;
    }

    updateCursor();
  };
  
  const onMouseUp = function(event: MouseEvent) {    
    switch (event.button) {
      case 0:
        event.preventDefault();
        controlState.lmbPressed = false;
        break;
      case 2:
        event.preventDefault();
        controlState.rmbPressed = false;
        break;
    }

    updateCursor();
  };

  const onWheel = function(event: WheelEvent) {
    if (event.deltaY > 0) {
      bus.emit('controlDispatch', 'Mwu', structuredClone(controlState), event);
    }
    
    if (event.deltaY < 0) {
      bus.emit('controlDispatch', 'Mwd', structuredClone(controlState), event);
    }
  };

  const updateCursor = function() {
    bus.emit('withCanvas', (canvas) => {
      if (controlState.altPressed && controlState.lmbPressed) {
        return canvas.style.cursor = 'grabbing';
      }

      if (controlState.altPressed) {
        return canvas.style.cursor = 'grab';
      }

      canvas.style.cursor = 'unset';
    });
  };

  const onSelectedTool = function(tool: ToolType) {
    controlState.tool = tool;
    localStorage.setItem('currentTool', tool);
    updateCursor();
  };

  const onWithSelectedTool = function(callback: (tool: ToolType) => void) {
    callback(controlState.tool);
  };

  const onWithControlState = function(callback: (controlState: ControlState) => void) {
    callback(controlState);
  };

  const affordances = [
    usePan(bus),
    useZoom(bus),
    useDrawCircle(bus),
    useDrawRectangle(bus),
    useSelect(bus),
    useOpenContextMenu(bus)
  ];

  const kill = function() {
    bus.emit('withCanvas', (canvas) => {
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('contextmenu', preventDefault);
      canvas.removeEventListener('wheel', onWheel);
    });
    
    affordances.forEach(affordance => affordance.kill());
    
    window.removeEventListener('mouseup', onMouseUp)
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('keypress', onKeyPress);
    bus.off('selectedTool', onSelectedTool);
    bus.off('withSelectedTool', onWithSelectedTool);
    bus.off('withControlState', onWithControlState);
  };

  bus.emit('withCanvas', (canvas) => {
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('contextmenu', preventDefault)
    canvas.addEventListener('wheel', onWheel, { passive: true })
  });
  
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('keypress', onKeyPress);
  bus.on('selectedTool', onSelectedTool);
  bus.on('withSelectedTool', onWithSelectedTool);
  bus.on('withControlState', onWithControlState);

  return {
    kill
  };
}