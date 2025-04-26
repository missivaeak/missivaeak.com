export default function WebGpuPage() {
  return (
    <>
      <canvas id="main-canvas" height="720" width="1024"></canvas>
      <div className="ui-div" id="ui-left"></div>
      <div className="ui-div" id="ui-right"></div>
      <div className="ui-div small" id="ui-jump"></div>
    </>
  );
}
