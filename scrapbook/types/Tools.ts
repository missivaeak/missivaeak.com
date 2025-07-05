const toolTypes = ["select", "circle", "square", "move"] as const;

export type ToolType = typeof toolTypes[number];