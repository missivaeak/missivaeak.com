import { AddInstruction, ModifyInstruction } from "@/scrapbook/types/Instruction";
import { Item, ItemType } from "@/scrapbook/types/Item";
import { AssertionError } from "assert";

export function modulo(a: number, b: number) {
  return ((a % b) + b) % b;
}

export function getBareFilename(path: string) {
  const regex = /[^\\\/]+(?=\.[\w]+$)|[^\\\/]+$/

  return (path.match(regex) ?? [])[0]
}

export function getFullsizeImageUrl(path: string) {
  const filename = getBareFilename(path);

  return `/img/fullsize/${filename}.png`;
}

export function clearInlineStyle(elements: HTMLElement[]) {
  for (const element of elements) {
    element.removeAttribute("style");
  }
}

export function wait(seconds: number) {
  return new Promise(resolve => {
    setTimeout(resolve, seconds * 1000)
  })
}

const english = ["Portfolio", "Projects", "Next", "Previous", "WebGPU"];
const swedish = ["Portfölj", "Projekt", "Nästa", "Föregående", "WebGPU"];

export function toEnglish(swedish: string) {
  const index = swedish.indexOf(swedish);

  return english[index] ?? swedish;
}

export function toSwedish(english: string) {
  const index = english.indexOf(english);

  return swedish[index] ?? english;
}

export function guardNull<T extends unknown>(value: T[]): asserts value is NonNullable<T>[]
export function guardNull<T extends unknown>(value: T): asserts value is NonNullable<T>
export function guardNull<T extends unknown>(value: T) {
  if (value === null || value === undefined) {
    throw new AssertionError({message:`${value} is nullish`})
  }
}

