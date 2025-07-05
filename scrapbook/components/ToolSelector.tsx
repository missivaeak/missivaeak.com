import { ChangeEvent, FC, JSX, useCallback } from "react";
import ArrowCrossIcon from "./icons/ArrowCrossIcon";
import DashedSquareIcon from "./icons/DashedSquareIcon";
import SquareIcon from "./icons/SquareIcon";
import CircleIcon from "./icons/CircleIcon";
import ToolsIcon from "./icons/ToolsIcon";
import { ToolType } from "../types/Tools";

type ToolSelectorProps = {
  currentTool?: ToolType;
  setCurrentTool?: (toolType: ToolType) => void;
};

type Tool = {
  component: FC;
  type: ToolType;
};

export default function ToolSelector({
  currentTool,
  setCurrentTool,
}: ToolSelectorProps) {
  const tools: Tool[] = [
    {
      component: DashedSquareIcon,
      type: "select",
    },
    {
      component: CircleIcon,
      type: "circle",
    },
    {
      component: SquareIcon,
      type: "square",
    },
    {
      component: ArrowCrossIcon,
      type: "move",
    },
  ];

  return (
    <div className="tool-selector">
      <div className="tool-label">
        <ToolsIcon />
      </div>
      {tools.map((tool, i) => (
        <button
          name={tool.type}
          className={tool.type === currentTool ? "active" : ""}
          onClick={() => setCurrentTool?.(tool.type)}
          key={i}
        >
          <tool.component />
        </button>
      ))}
    </div>
  );
}
