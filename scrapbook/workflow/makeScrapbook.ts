import EventEmitter from "events";
import { Bus } from "../types/Bus";
import assert from "assert";
import makeWorld from "./makeWorld";
import makeBrush from "./makeBrush";
import makeControls from "./makeControls";
import makeView from "./makeView";
import makeGrid, { GridsOptions } from "./makeGrid";
import makeSocket from "./makeSocket";

export default function makeScrapbook(canvas: HTMLCanvasElement) {
  const bus: Bus = new EventEmitter();
  const context = canvas.getContext('2d');
  const gridOptions: GridsOptions = {
    size: 1,
    colour: "#000000",
    thickness: 0.1,
    axisThickness: 1,
  }

  assert(context);
  
  bus.on('withCanvas', (callback) => callback(canvas));
  bus.on('withContext', (callback) => callback(context));

  const world = makeWorld(bus);
  const brush = makeBrush(bus);
  const controls = makeControls(bus);
  const view = makeView(bus);
  const grid = makeGrid(bus, gridOptions);
  const socket = makeSocket(bus);

  bus.emit('pan', { x: canvas.width / 2, y: canvas.height / 2 });

  const refreshCanvas = function() {
    bus.emit('canvasResized');
  }
  
  const kill = function() {
    socket.kill();
    context.reset();
    world.kill();
    brush.kill();
    view.kill();
    grid.kill();
    controls.kill();
    bus.removeAllListeners();
  }
  
  return { refreshCanvas, kill };
}
