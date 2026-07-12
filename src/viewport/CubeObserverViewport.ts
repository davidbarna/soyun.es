import * as THREE from "three";
import { AbstractViewport } from "./AbstractViewport";

// Dead code today — never instantiated (MeshObserverViewport is the only
// viewport actually wired up in ImageUnderConstruction). Ported faithfully
// rather than deleted, since removing features wasn't requested.
export class CubeObserverViewport extends AbstractViewport {
	camera: THREE.PerspectiveCamera;
	private mesh?: THREE.Object3D;
	private targetX?: number;
	private targetY?: number;
	private targetZ?: number;

	// `_distance` is unused, kept only to preserve the original constructor's
	// arity/signature (same rationale as AbstractViewport's dropped params).
	constructor(fov = 60, _distance = 400) {
		super();
		this._width = 0.5;
		this._height = 0.5;
		this._bottom = 0;
		this._left = 0;
		this.camera = new THREE.PerspectiveCamera(fov, 1, 1, 10000);
	}

	lookAt(targetX: number, targetY: number, targetZ: number): void {
		this.targetX = targetX;
		this.targetY = targetY;
		this.targetZ = targetZ;
	}

	setTargetMesh(mesh: THREE.Object3D): void {
		this.mesh = mesh;
	}

	updateCamera(): void {
		if (!this.mesh) {
			return;
		}

		const xRatio = this.mesh.position.x / (this.targetX as number);
		const yRatio = this.mesh.position.y / (this.targetY as number);

		this.camera.position.x = this.mesh.position.x * xRatio;
		this.camera.position.y = this.mesh.position.y * yRatio;
		this.camera.position.z = this.mesh.position.z + 20;
		this.camera.lookAt(
			this.targetX as number,
			this.targetY as number,
			this.targetZ as number,
		);
	}
}
