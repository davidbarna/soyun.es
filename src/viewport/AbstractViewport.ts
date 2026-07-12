import type * as THREE from "three";
import { MousePosition } from "../mouse/MousePosition";
import type { Viewport } from "../types";

// The original CoffeeScript base class accepted (fov, distance) constructor
// params but never actually read them — only subclasses use their own
// fov/distance. Dropped here rather than kept as unused params.
export abstract class AbstractViewport implements Viewport {
	protected _left!: number;
	protected _bottom!: number;
	protected _width!: number;
	protected _height!: number;

	left!: number;
	bottom!: number;
	width!: number;
	height!: number;

	camera!: THREE.PerspectiveCamera;

	mouse: MousePosition = MousePosition.getInstance();

	setSize(width: number, height: number): this {
		this.left = width * this._left;
		this.bottom = height * this._bottom;
		this.width = width * this._width;
		this.height = height * this._height;
		this.camera.aspect = this.width / this.height;
		this.camera.updateProjectionMatrix();
		return this;
	}

	updateCamera(): void {}
}
