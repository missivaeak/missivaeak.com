"use client";

import { ChangeEvent, useCallback } from "react";
import { ColourSelectorControls } from "./hooks/useColourSelectorControls";
import ColourWheelIcon from "./icons/ColourWheelIcon";
import { ColourStateKey } from "../types/Controls";

type ColourSelectorProps = Partial<ColourSelectorControls>;

export default function ColourSelector({
  foreground,
  background,
  setColour,
}: ColourSelectorProps) {
  const makeOnChange = function (key: ColourStateKey) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      setColour?.(key, event.target.value);
    }
  };

  return (
    <menu className="colour-selector">
      <div className="colour-label">
        <ColourWheelIcon />
      </div>
      <div className="colour-selector-widget">
        <input type="color" value={foreground} onChange={makeOnChange('foreground')} />
        <input type="color" value={background} onChange={makeOnChange('background')} />
      </div>
    </menu>
  );
}
