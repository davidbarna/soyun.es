import type * as THREE from "three";

export interface Viewport {
	left: number;
	bottom: number;
	width: number;
	height: number;
	camera: THREE.PerspectiveCamera;
	setSize(width: number, height: number): this;
	updateCamera(): void;
}
