"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Bus } from "../../types/Bus";
import { ColourStateKey } from "@/scrapbook/types/Controls";

export type ColourSelectorControls = {
  foreground: string;
  background: string;
  setColour: (key: ColourStateKey, colour: string) => void;
};

export default function useColourSelectorControls(bus?: Bus) {
  const [foreground, setForeground] = useState<string>("#000000")
  const [background, setBackground] = useState<string>("#ffffff")
  const setColour = useCallback((key: ColourStateKey, colour: string) => {
    bus?.emit('colour', key, colour)
  }, [bus]);

  useEffect(() => {
    if (!bus) return;

    const onColour = function (key: ColourStateKey, colour: string) {
      switch (key) {
        case 'foreground':
          return setForeground(colour);
        case 'background':
          return setBackground(colour);
      }
    }

    bus.emit('withColour', (colour) => {
      setForeground(colour.foreground);
      setBackground(colour.background);
    });

    bus.on('colour', onColour);

    return () => {
      bus.off('colour', onColour)
    };
  }, [bus]);

  return {
    background,
    foreground,
    setColour
  };
}
