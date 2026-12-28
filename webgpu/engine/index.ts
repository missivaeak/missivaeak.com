import Engine from "./control/Engine";
import NoHTMLElementError from "./errors/NoHTMLElementError";

/** Main */
// (async () => {
// 	const canvas = document.getElementById(
// 		"main-canvas",
// 	) as HTMLCanvasElement | null;

// 	if (!canvas) throw new NoHTMLElementError("canvas");

// 	const engine = new Engine(canvas);
// 	await engine.initialize();

// 	engine.start();
// })();
export async function mountEngine(canvas: HTMLCanvasElement) {
	const engine = new Engine(canvas);
	await engine.initialize();

	engine.start();

	return engine;
}
