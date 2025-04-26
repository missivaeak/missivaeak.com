import type { vec2, vec3 } from "gl-matrix";
// import constants from "../../utils/constants";

export default {
	noiseWorkerWork(offset: vec2): Promise<Float32Array> {
		// Create worker
		const worker = new Worker(
			new URL("../../model/workers/NoiseWorker.ts", import.meta.url),
			{ type: "module" },
		);

		// Assign work
		// const data = {
		// 	map,
		// 	offset,
		// };
		worker.postMessage(offset);

		// Return promise
		return new Promise((resolve, reject) => {
			worker.addEventListener("message", (event: MessageEvent) => {
				if (event.data instanceof Float32Array) {
					return resolve(event.data);
				}

				console.error(event.data);
				return reject(event.data);
			});
		});
	},

	terrainMeshWorkerWork(
		noise: Float32Array,
		lod: 0 | 1 | 2 | 3 | 4 | 5 | 6,
	): Promise<{ triangles: Float32Array; points: vec3[][] }> {
		// Create worker
		const worker = new Worker(
			new URL("../../model/workers/TerrainMeshWorker.ts", import.meta.url),
			{ type: "module" },
		);

		// Assign work
		const data = {
			noise,
			lod,
		};
		worker.postMessage(data, [data.noise.buffer]);

		// Return promise
		return new Promise((resolve) => {
			worker.addEventListener("message", (event: MessageEvent) => {
				return resolve(event.data);
			});
		});
	},
};
