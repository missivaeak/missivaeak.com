import { useEffect, useState } from "react";
import { Bus } from "../types/Bus";
import { TOOL_DEFAULT } from "../constants";
import { ToolType } from "../types/Tools";

export type ToolSelectorControls = {
  currentTool: ToolType;
  setCurrentTool: (tool: ToolType) => void;
};

export default function useToolSelectorControls(bus?: Bus) {
  const [toolSelectorControls, setToolSelectorControls] = useState<ToolSelectorControls>({ currentTool: TOOL_DEFAULT, setCurrentTool: () => {} });
  
  useEffect(() => {
    if (bus) {
      const onToolSelected = function(tool: ToolType) {
        setToolSelectorControls({
          setCurrentTool,
          currentTool: tool,
        });
      }

      const setCurrentTool = function(tool: ToolType) {
        bus.emit('toolSelected', tool)
      }

      setToolSelectorControls({
        ...toolSelectorControls,
        setCurrentTool
      })

      bus.on('toolSelected', onToolSelected);

      return () => {
        bus.off('toolSelected', onToolSelected)
      };
    }
  }, [bus]);

  return toolSelectorControls
}