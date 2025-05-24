"use client";
import { mountEngine } from "@/webgpu/engine";
import Engine from "@/webgpu/engine/control/Engine";
import { useCallback, useRef, useState } from "react";

export default function WebGpuPage() {
  const [engineMounted, setEngineMounted] = useState(false);
  const [supported, setSupported] = useState(true);
  const onRef = useCallback(
    (canvas: HTMLCanvasElement | null) => {
      if (!navigator.gpu) {
        setSupported(false);
        return;
      }

      if (canvas && !engineMounted) {
        mountEngine(canvas).then((engine) => engine.start());
        setEngineMounted(true);
      }
    },
    [engineMounted]
  );

  if (supported) {
    return (
      <>
        <canvas ref={onRef} id="main-canvas" height="720" width="1024" />

        <button className="ui-button" id="ui-w">
          W
        </button>
        <button className="ui-button" id="ui-a">
          A
        </button>
        <button className="ui-button" id="ui-s">
          S
        </button>
        <button className="ui-button" id="ui-d">
          D
        </button>
        <button className="ui-button" id="ui-c">
          C
        </button>
        <button className="ui-button" id="ui-space">
          ⸻
        </button>
        <button className="ui-button" id="ui-up">
          ↑
        </button>
        <button className="ui-button" id="ui-left">
          ←
        </button>
        <button className="ui-button" id="ui-down">
          ↓
        </button>
        <button className="ui-button" id="ui-right">
          →
        </button>
      </>
    );
  }

  return (
    <>
      <h2>WebGPU is not supported on your browser</h2>
      <h3>Try using Edge or Chrome</h3>
    </>
  );

  return (
    <>
      {!supported && (
        <>
          <h2>WebGPU is not supported on your browser</h2>
          <h3>Try using Edge or Chrome</h3>
        </>
      )}
      {supported && (
        <>
          <canvas ref={onRef} id="main-canvas" height="720" width="1024" />

          <button className="ui-button" id="ui-ctrl">
            CTRL
          </button>
          <button className="ui-button" id="ui-w">
            W
          </button>
          <button className="ui-button" id="ui-a">
            A
          </button>
          <button className="ui-button" id="ui-s">
            S
          </button>
          <button className="ui-button" id="ui-d">
            D
          </button>
          <button className="ui-button" id="ui-space">
            ⸻
          </button>
          <button className="ui-button" id="ui-up">
            ↑
          </button>
          <button className="ui-button" id="ui-left">
            ←
          </button>
          <button className="ui-button" id="ui-down">
            ↓
          </button>
          <button className="ui-button" id="ui-right">
            →
          </button>
        </>
      )}
    </>
  );
}
