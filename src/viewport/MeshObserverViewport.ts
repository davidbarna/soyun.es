import * as THREE from "three";
import { AbstractViewport } from "./AbstractViewport";

// The only viewport actually instantiated at runtime today.
export class MeshObserverViewport extends AbstractViewport {
	camera: THREE.PerspectiveCamera;
	private target?: THREE.Vector3;

	constructor(
		fov = 30,
		private distance = 1000,
	) {
		super();
		this._width = 1;
		this._height = 1;
		this._bottom = 0;
		this._left = 0;
		this.camera = new THREE.PerspectiveCamera(fov, 1, 1, 10000);
	}

	setTargetMesh(mesh: THREE.Object3D): void {
		this.target = mesh.position;
	}

	updateCamera(): void {
		const targetX = (this.mouse.x - this.width / 2) * 0.5;
		const targetY = (this.mouse.y - this.height) * 0.5;
		this.camera.position.x += (targetX - this.camera.position.x) * 0.03;
		this.camera.position.y += (-targetY - this.camera.position.y) * 0.03;
		this.camera.position.z = (this.target as THREE.Vector3).z + this.distance;

		if (this.target) {
			this.camera.lookAt(this.target);
		}
	}
}
