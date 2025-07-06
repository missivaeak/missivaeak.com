import { EventEmitter } from "stream";
import { Instruction, InstructionDirection } from "./Instruction";
import { Coordinates, Item } from "./Item";
import { ZoomOptions } from "../workflow/makeView";
import { ConnectionStatus } from "../components/ConnectionStatusHUD";
import { ToolType } from "./Tools";
import { ControlDispatch, ControlState } from "./Controls";

export type EventMap = {
  instruction: [Instruction, InstructionDirection] | [Instruction];
  drawItem: [Item];

  withMouseToWorld: [Coordinates, (worldCoordinates: Coordinates) => void];
  withMouseToView: [Coordinates, (viewCoordinates: Coordinates) => void];
  
  withWorldItem: [string, (item: Item) => void];
  withWorldItems: [(item: Item) => void];
  withGridItems: [(gridItem: Item<'line'>) => void];
  withCanvas: [(canvas: HTMLCanvasElement) => void];
  withContext: [(context: CanvasRenderingContext2D) => void];
  withTransform: [(transform: DOMMatrix) => void];
  withZoom: [(zoomAmount: number) => void];
  
  canvasResized: [];
  zoom: [ZoomOptions];
  pan: [Coordinates];

  connectionStatusUpdated: [Partial<ConnectionStatus>];
  selectedTool: [ToolType];
  withSelectedTool: [(tool: ToolType) => void];

  withControlState: [(controlState: ControlState) => void];
  controlDispatch: ControlDispatch;
}

export type Bus = EventEmitter<EventMap>