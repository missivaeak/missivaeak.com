import { Keybind, keybinds } from "./types/Controls";
import { ItemAddInstruction, ItemModifyInstruction } from "./types/Instruction";
import { Coordinates, Item, ItemType } from "./types/Item";

export function hasItemType<T extends ItemType>(instruction: ItemAddInstruction, itemType: T): instruction is ItemAddInstruction<Item<T>>
export function hasItemType<T extends ItemType>(instruction: ItemModifyInstruction, itemType: T): instruction is ItemModifyInstruction<Item<T>>
export function hasItemType<T extends ItemType>(instruction: ItemAddInstruction | ItemModifyInstruction, itemType: T): instruction is ItemAddInstruction<Item<T>> | ItemModifyInstruction<Item<T>> {
  return instruction.item.type === itemType;
}

export function getRandomColour() {
  function getRandomHex() {
    const ints = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];

    return ints[Math.floor(Math.random() * ints.length)];
  }
  let result = "#";

  for (let i = 0; i < 6; i++) {
    result += getRandomHex();
  }

  return result;
}

export function getRandomNiceColour() {
  const colours = [
    "#f4c7ff",
    "#ffdcc7",
    "#fcfccf",
    "#d1bdfc",
    "#ceeff5",
    "#e1f7c8",
    "#f7c8ce"
  ]

  return colours[Math.floor(Math.random() * colours.length)];
}

export function preventDefault(event: Event) {
  event.preventDefault()
}

export function isKeybound(key: string): key is Keybind {
  // @ts-expect-error
  return keybinds.includes(key);
}

export function pointInItem(point: Coordinates, item: Item) {
  switch (item.type) {
    case "rectangle":
      return pointInRectangle(point, item);
    case "circle":
      return pointInCircle(point, item);
    default:
      return false;
  }
}

export function pointInRectangle(point: Coordinates, rectangle: Item<'rectangle'>) {
  const left = rectangle.coordinates.x - (rectangle.payload.width / 2);
  const right = rectangle.coordinates.x + (rectangle.payload.width / 2);
  const bottom = rectangle.coordinates.y - (rectangle.payload.height / 2);
  const top = rectangle.coordinates.y + (rectangle.payload.height / 2);

  return point.x >= left && point.x <= right && point.y >= bottom && point.y <= top;
}

export function pointInCircle(point: Coordinates, circle: Item<'circle'>) {
    const cos = Math.cos(circle.rotation);
    const sin = Math.sin(circle.rotation);
    const dx  = (point.x - circle.coordinates.x);
    const dy  = (point.y - circle.coordinates.y);
    const tdx = cos * dx + sin * dy;
    const tdy = sin * dx - cos * dy;
    const rx = circle.payload.majorRadius;
    const ry = circle.payload.minorRadius;

    return (tdx * tdx) / (rx * rx) + (tdy * tdy) / (ry * ry) <= 1;
}

// export function canvasToWorld(coordinates: Coordinates, view: View) {
  
// }

// export function worldToCanvas(coordinates: Coordinates, view: View): Coordinates {
//   const xWorld = coordinates.x;
//   const yWorld = coordinates.y;
//   const xCanvas = xWorld + (width / 2);
//   const yCanvas = xWorld + (width / 2);



//   return {
//     x:
//   }
// }