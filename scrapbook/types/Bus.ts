import { EventEmitter } from "stream";
import { Instruction, InstructionDirection } from "./Instruction";
import { Coordinates, Item } from "./Item";
import { ZoomOptions } from "../workflow/makeView";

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
  
  canvasResized: [];
  zoom: [ZoomOptions];
  pan: [Coordinates];
}

export type Bus = EventEmitter<EventMap>