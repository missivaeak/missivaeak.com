import { ChangeEvent, useCallback } from "react";
import ArrowCrossIcon from "./icons/ArrowCrossIcon";
import DashedSquareIcon from "./icons/DashedSquareIcon";
import SquareIcon from "./icons/SquareIcon";
import CircleIcon from "./icons/CircleIcon";
import ToolsIcon from "./icons/ToolsIcon";

type ToolSelectorProps = {};

export default function ToolSelector({}: ToolSelectorProps) {
  // const onChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
  //   const zoomAmount = Number.parseInt(event.target.value);

  //   if (!Number.isNaN(zoomAmount)) {
  //     setZoom(zoomAmount);
  //   }
  // }, []);

  return (
    <div className="tool-selector">
      <ToolsIcon styles={{ margin: "12px 0" }} />

      <button>
        <DashedSquareIcon />
      </button>
      <button>
        <CircleIcon />
      </button>
      <button>
        <SquareIcon />
      </button>
      <button>
        <ArrowCrossIcon />
      </button>
      {/* <button>↔↕</button> */}
      {/* <button>⤹⤸</button> */}
      {/* <button>✩</button> */}
      {/* <button>◯</button> */}
      {/* <button>○</button> */}
      {/* <button>□</button> */}
      {/* <button>⬚</button> */}
      {/* <button>✋</button> */}
      {/* <button>✊</button> */}
    </div>
  );
}
