import App from "./control/App";
import NoHTMLElementError from "./errors/NoHTMLElementError";

/** Main */
(async () => {
	const canvas = document.getElementById(
		"main-canvas",
	) as HTMLCanvasElement | null;

	if (!canvas) throw new NoHTMLElementError("canvas");

	const app = new App(canvas);
	await app.initialize();

	app.start();
})();
export async function mount(canvas: HTMLCanvasElement) {
	const app = new App(canvas);
	await app.initialize();

	app.start();

	return app;
}