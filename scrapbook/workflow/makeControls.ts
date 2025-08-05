import { Bus } from "../types/Bus"
import { createDashedRectangle, getItemBoundingBox, isKeybound, pointInItem, preventDefault } from "../utils";
import { TOOL_DEFAULT } from "../constants";
import { ControlState } from "../types/Controls";
import { isToolType, ToolType, toolTypes } from "../types/Tools";
import useZoom from "./controlHooks/useZoom";
import useDrawCircle from "./controlHooks/useDrawCircle";
import useDrawRectangle from "./controlHooks/useDrawRectangle";
import usePan from "./controlHooks/usePan";
import useSelect from "./controlHooks/useSelect";
import useOpenContextMenu from "./controlHooks/useOpenContextMenu";
import { Item } from "../types/Item";
import { v4 } from "uuid";
import useClearSelection from "./controlHooks/useClearSelection";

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
    selectedItems: new Set<Item>()
  };
  const itemSelection = new Map<string, [string, string, string, string]>();

  const onKeyDown = function (event: KeyboardEvent) {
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
      default:
        if (isKeybound(event.key)) {
          event.preventDefault();
          bus.emit('controlDispatch', event.key, structuredClone(controlState), event);
        }
        break;
    }

    updateCursor();
  };

  const onKeyUp = function (event: KeyboardEvent) {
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

  const onKeyPress = function (event: KeyboardEvent) {
    event.preventDefault();
  };

  const onMouseDown = function (event: MouseEvent) {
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

    updateCursor(event);
  };

  const onMouseUp = function (event: MouseEvent) {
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

    updateCursor(event);
  };

  const onWheel = function (event: WheelEvent) {
    if (event.deltaY > 0) {
      bus.emit('controlDispatch', 'Mwu', structuredClone(controlState), event);
    }

    if (event.deltaY < 0) {
      bus.emit('controlDispatch', 'Mwd', structuredClone(controlState), event);
    }
  };

  const updateCursor = function (event?: MouseEvent) {
    bus.emit('withCanvas', (canvas) => {
      if (controlState.altPressed && controlState.lmbPressed) {
        return canvas.style.cursor = 'grabbing';
      }

      if (controlState.altPressed) {
        return canvas.style.cursor = 'grab';
      }

      canvas.style.cursor = 'unset';

      if (event) {
        bus.emit('withMouseToWorld', { x: event.offsetX, y: event.offsetY }, (coordinates) => {
          controlState.selectedItems.forEach((item) => {
            if (pointInItem(coordinates, item)) {
              canvas.style.cursor = 'move'
            }
          });
        });
      };
    });
  };

  const onSelectedTool = function (tool: ToolType) {
    controlState.tool = tool;
    localStorage.setItem('currentTool', tool);
    updateCursor();
  };

  const onWithSelectedTool = function (callback: (tool: ToolType) => void) {
    callback(controlState.tool);
  };

  const onWithControlState = function (callback: (controlState: ControlState) => void) {
    callback(controlState);
  };

  const onSelectItems = function (newItems: Set<Item>) {
    const oldItems = controlState.selectedItems;
    const addedItems = newItems.difference(oldItems);
    const removedItems = oldItems.difference(newItems);

    controlState.selectedItems = newItems;

    for (const item of addedItems) {
      const boundingBox = getItemBoundingBox(item);

      if (boundingBox) {
        const lineIds: [string, string, string, string] = [v4(), v4(), v4(), v4()];
        const lines = createDashedRectangle(boundingBox, lineIds);

        itemSelection.set(item.id, lineIds);

        for (const line of lines) {
          bus.emit('instruction', {
            type: 'item.add',
            item: line
          });
        }
      }
    }

    for (const item of removedItems) {
      const lineIds = itemSelection.get(item.id);

      itemSelection.delete(item.id);

      for (const id of lineIds ?? []) {
        bus.emit('instruction', {
          type: 'item.remove',
          id
        })
      }
    }
  }

  const onMouseMove = function (event: MouseEvent) {
    updateCursor(event);
  }

  const onEraseItem = function (itemId: string) {
    const lineIds = itemSelection.get(itemId);

    itemSelection.delete(itemId);

    for (const id of lineIds ?? []) {
      bus.emit('instruction', {
        type: 'item.remove',
        id
      })
    }
  }

  const affordances = [
    usePan(bus),
    useZoom(bus),
    useDrawCircle(bus),
    useDrawRectangle(bus),
    useSelect(bus),
    useOpenContextMenu(bus),
    useClearSelection(bus)
  ];

  const kill = function () {
    bus.emit('withCanvas', (canvas) => {
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('contextmenu', preventDefault);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('mousemove', onMouseMove);
    });

    affordances.forEach(affordance => affordance.kill());

    window.removeEventListener('mouseup', onMouseUp)
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('keypress', onKeyPress);
    bus.off('selectedTool', onSelectedTool);
    bus.off('withSelectedTool', onWithSelectedTool);
    bus.off('withControlState', onWithControlState);
    bus.off('selectItems', onSelectItems);
    bus.off('eraseItem', onEraseItem)
  };

  bus.emit('withCanvas', (canvas) => {
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('contextmenu', preventDefault)
    canvas.addEventListener('wheel', onWheel, { passive: true })
    canvas.addEventListener('mousemove', onMouseMove);
  });

  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('keypress', onKeyPress);
  bus.on('selectedTool', onSelectedTool);
  bus.on('withSelectedTool', onWithSelectedTool);
  bus.on('withControlState', onWithControlState);
  bus.on('selectItems', onSelectItems);
  bus.on('eraseItem', onEraseItem)

  return {
    kill
  };
}
