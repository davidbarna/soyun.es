import * as THREE from "three";
import { CubePlacement } from "../animator/CubePlacement";
import type { ImagePixel } from "../image/ImagePixel";
import { ImageProcessor } from "../image/ImageProcessor";
import { imageSource } from "../image/imageSource";
import { MainLight } from "../light/MainLight";
import { GroundMesh } from "../mesh/GroundMesh";
import { ImageCubesMesh } from "../mesh/ImageCubesMesh";
import { PixelCubeMesh } from "../mesh/PixelCubeMesh";
import { RandomCubesMesh } from "../mesh/RandomCubesMesh";

// Renamed from `ImageConstruction` (the original's name) to disambiguate
// from `ImageUnderConstruction`, its caller — both existed as sibling
// entries under the global `window.ns` namespace before, which is fine
// under that trick but ambiguous once they're plain sibling imports.
export class ImageConstructionScene {
	fog: THREE.Fog;
	scene: THREE.Scene;

	private selectedPixels!: ImagePixel[];
	private discardedPixels!: ImagePixel[];
	private pixelsMesh!: ImageCubesMesh;
	private randomMesh!: RandomCubesMesh;
	private animators: CubePlacement[] = [];
	private onLoadCallbacks: Array<() => void> = [];

	constructor(imgUrl: string) {
		this.fog = new THREE.Fog(0xefefef, 1000, 1500);
		this.scene = new THREE.Scene();
		this.scene.fog = this.fog;

		this.scene.add(new MainLight().light);
		this.scene.add(new GroundMesh().mesh);

		imageSource.getFromUrl(imgUrl).then((image) => {
			this.setPixelsGroups(image);
			this.addPixelsMesh(this.selectedPixels);
			this.addRandomCubesMesh(this.pixelsMesh.palette);
			this.addDisplacedPixelsMesh(this.discardedPixels);
			for (const cb of this.onLoadCallbacks) {
				cb();
			}
		});
	}

	private setPixelsGroups(image: HTMLImageElement): void {
		const processor = new ImageProcessor(image);
		const pixels = processor.removePixelsByRGB(
			processor.getPixels(),
			255,
			255,
			255,
		);
		const [selected, discarded] = processor.randomSplit(
			pixels,
			pixels.length * 0.4,
		);
		this.selectedPixels = selected;
		this.discardedPixels = discarded;
	}

	private addPixelsMesh(pixels: ImagePixel[]): void {
		this.pixelsMesh = new ImageCubesMesh();
		this.pixelsMesh.addPixels(pixels);
		this.pixelsMesh.mesh.position.y = this.pixelsMesh.height / 2;
		this.scene.add(this.pixelsMesh.getMesh());
	}

	private addRandomCubesMesh(colors: THREE.Color[]): void {
		this.randomMesh = new RandomCubesMesh();
		this.randomMesh.addRandomPixels(colors, 2000, 300, 300, 300);
		this.randomMesh.mesh.position.y = 1.5;
		this.pixelsMesh.mesh.castShadow = true;
		this.scene.add(this.randomMesh.getMesh());
	}

	private addDisplacedPixelsMesh(pixels: ImagePixel[]): void {
		this.animators = [];
		for (const pixel of pixels) {
			const cube = new PixelCubeMesh(pixel);
			cube.mesh.position.x -= this.pixelsMesh.width / 2;
			const animator = new CubePlacement(cube.mesh, 400, 400, 400);
			this.animators.push(animator);
		}
	}

	getMainMesh(): THREE.Mesh {
		return this.pixelsMesh.mesh;
	}

	getCubeAnimator(): CubePlacement | undefined {
		if (this.animators.length === 0) {
			return undefined;
		}
		const idx = Math.floor(Math.random() * this.animators.length);
		const animator = this.animators[idx];
		this.animators.splice(idx, 1);
		this.scene.add(animator.mesh);
		animator.animate();
		return animator;
	}

	// Dead code today — never called (the call site is commented out in the
	// original CoffeeScript, see ImageUnderConstruction). Ported faithfully.
	addHelpers(): void {
		this.scene.add(new THREE.AxesHelper(500));
	}

	onLoad(callback: () => void): void {
		this.onLoadCallbacks.push(callback);
	}
}
