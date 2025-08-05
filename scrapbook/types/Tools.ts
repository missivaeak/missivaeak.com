export const toolTypes = ["select", "drawCircle", "drawRectangle", "move"] as const;
export type ToolType = typeof toolTypes[number];

export function isToolType(tool: string): tool is ToolType {
  // @ts-expect-error
  return toolTypes.includes(tool);
}