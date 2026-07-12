import * as THREE from "three";
import { AbstractViewport } from "./AbstractViewport";

// Dead code today — never instantiated (MeshObserverViewport is the only
// viewport actually wired up in ImageUnderConstruction). Ported faithfully
// rather than deleted, since removing features wasn't requested.
export class MeshPerspectiveViewport extends AbstractViewport {
	camera: THREE.PerspectiveCamera;
	private mesh?: THREE.Object3D;

	// `_distance` is unused, kept only to preserve the original constructor's
	// arity/signature (same rationale as AbstractViewport's dropped params).
	constructor(fov = 30, _distance = 400) {
		super();
		this._width = 0.5;
		this._height = 0.5;
		this._bottom = 0;
		this._left = 0.5;
		this.camera = new THREE.PerspectiveCamera(fov, 1, 1, 10000);
	}

	// `_targetZ` is accepted (matching the original signature) but unused —
	// the z position here is always a fixed offset, not target-relative.
	lookAt(targetX: number, targetY: number, _targetZ: number): void {
		this.camera.position.x = targetX - 60;
		this.camera.position.y = targetY + 60;
		this.camera.position.z = 60;
	}

	setTargetMesh(mesh: THREE.Object3D): void {
		this.mesh = mesh;
	}

	updateCamera(): void {
		if (!this.mesh) {
			return;
		}
		// The original also computed xRatio/yRatio here (mesh.position / target)
		// but never used the result — dropped as genuinely dead computation.
		this.camera.lookAt(this.mesh.position);
	}
}
