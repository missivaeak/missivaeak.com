import { EventEmitter } from "stream";
import { Coordinates, Instruction } from "./Instruction";
import { Item, ItemTransform, ItemType } from "./Item";
import { ZoomOptions } from "../workflow/makeView";

export type EventMap = {
  externalInstruction: [Instruction];
  instruction: [Instruction];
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