
import { useEffect, useState } from "react";
import { Bus } from "../../types/Bus";
import { ToolType } from "../../types/Tools";

export type ColourKey = 'foregound' | 'background';

export type ColourSelectorControls = {
  foreground: string;
  background: string;
  setColour: (key: ColourKey, colour: string) => void;
};

export default function useColourSelectorControls(bus?: Bus) {
  const [colourSelectorControls, setColourSelectorControls] = useState<ColourSelectorControls>({ foreground: '#FFFFFF', background: "#000000", setColour: () => { } });

  useEffect(() => {
    if (!bus) return;

    const onColour = function (key: ColourKey, colour: string) {
      setColourSelectorControls({
        ...colourSelectorControls,
        setColour,
        [key]: colour
      });
    }

    const setColour = function (key: ColourKey, colour: string) {
      bus.emit('colour', key, colour)
    }

    bus.emit('withColour', (colour) => {
      setColourSelectorControls({
        ...colour,
        setColour
      })
    });

    bus.on('colour', onColour);

    return () => {
      bus.off('colour', onColour)
    };
  }, [bus]);

  return colourSelectorControls
}
