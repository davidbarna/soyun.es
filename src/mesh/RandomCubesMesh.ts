import type * as THREE from "three";
import { PixelCubesMesh } from "./PixelCubesMesh";

export class RandomCubesMesh extends PixelCubesMesh {
	// Reads the palette built by an already-populated PixelCubesMesh (e.g.
	// ImageCubesMesh) and reuses one of its colors at random, rather than the
	// original's `materials: THREE.Material[]` (now `palette: THREE.Color[]`).
	addRandomPixels(
		colors: THREE.Color[],
		number: number,
		xRange = 0,
		yRange = 0,
		zRange = 0,
	): void {
		while (number > 0) {
			const colorIdx = Math.floor(colors.length * Math.random());
			const color = colors[colorIdx];

			const x = Math.floor(Math.random() * xRange);
			const y = Math.floor(Math.random() * yRange);
			const z = Math.floor(Math.random() * zRange);

			this.addPixel(color.r * 255, color.g * 255, color.b * 255, x, y, z);
			number--;
		}
		this.centerGeometry();
	}
}
