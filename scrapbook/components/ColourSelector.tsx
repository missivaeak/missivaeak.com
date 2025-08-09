
import { ColourSelectorControls } from "./hooks/useColourSelectorControls";
import ColourPickerIcon from "./icons/ColourPickerIcon";
import ColourWheelIcon from "./icons/ColourWheelIcon";

type ColourSelectorProps = Partial<ColourSelectorControls>;

export default function ColourSelector({
  foreground,
  background,
  setColour,
}: ColourSelectorProps) {
  return (
    <menu className="colour-selector">
      <div className="colour-label">
        <ColourWheelIcon />
      </div>
      <div className="colour-selector-widget">
        <button
          onClick={() => console.log("förgrund")}
        >
          <ColourPickerIcon colour={foreground ?? "#000000"} />
        </button>
        <button
          onClick={() => console.log("bakgrund")}
        >
          <ColourPickerIcon colour={background ?? "#ffffff"} />
        </button>
      </div>
      {/* {tools.map((tool, i) => ( */}
      {/*   <button */}
      {/*     name={tool.type} */}
      {/*     onClick={() => setCurrentTool?.(tool.type)} */}
      {/*     key={i} */}
      {/*     className={tool.type === currentTool ? "active" : ""} */}
      {/*   > */}
      {/*     <tool.component /> */}
      {/*   </button> */}
      {/* ))} */}
    </menu>
  );
}
