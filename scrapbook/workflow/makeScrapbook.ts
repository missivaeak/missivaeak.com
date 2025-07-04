import EventEmitter from "events";
import { Bus } from "../types/Bus";
import assert from "assert";
import makeWorld from "./makeWorld";
import makeBrush from "./makeBrush";
import makeControls from "./makeControls";
import makeView, { ZoomOptions } from "./makeView";
import makeGrid, { GridsOptions } from "./makeGrid";
import makeSocket from "./makeSocket";
import { ConnectionStatus } from "../components/ConnectionStatusHUD";

type MakeScrapbookProps = {
  canvas: HTMLCanvasElement;
  onConnectionStatus: (connectionStatus: Partial<ConnectionStatus>) => void;
  onZoom: (zoom: ZoomOptions) => void;
}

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
  // bus.on('connectionStatus', onConnectionStatus);
  // bus.on('zoom', onZoom);

  const world = makeWorld(bus);
  const brush = makeBrush(bus);
  const controls = makeControls(bus);
  const view = makeView(bus);
  const grid = makeGrid(bus, gridOptions);
  const socket = makeSocket(bus);

  bus.emit('pan', { x: canvas.width / 2, y: canvas.height / 2 });

  // const refreshCanvas = function() {
  //   bus.emit('canvasResized');
  // }
  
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

  // const setZoom = function(zoom: number) {
  //   // bus.emit('withZoom', (zoom) => {
  //   //   console.log(2);
  //   // });
  //   bus.emit('zoom', { amount: zoom });
  // }
  
  return { kill, bus };
}
