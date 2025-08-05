import { useEffect, useState } from "react";
import { Bus } from "../../types/Bus";
import { TOOL_DEFAULT } from "../../constants";
import { ToolType } from "../../types/Tools";

export type ToolSelectorControls = {
  currentTool: ToolType | 'none';
  setCurrentTool: (tool: ToolType) => void;
};

export default function useToolSelectorControls(bus?: Bus) {
  const [toolSelectorControls, setToolSelectorControls] = useState<ToolSelectorControls>({ currentTool: 'none', setCurrentTool: () => {} });
  
  useEffect(() => {
    if (!bus) return;

    const onSelectedTool = function(tool: ToolType) {
      setToolSelectorControls({
        setCurrentTool,
        currentTool: tool,
      });
    }

    const setCurrentTool = function(tool: ToolType) {
      bus.emit('selectedTool', tool)
    }

    bus.emit('withSelectedTool', (tool) => {
      setToolSelectorControls({
        currentTool: tool,
        setCurrentTool
      })
    });

    bus.on('selectedTool', onSelectedTool);

    return () => {
      bus.off('selectedTool', onSelectedTool)
    };
  }, [bus]);

  return toolSelectorControls
}