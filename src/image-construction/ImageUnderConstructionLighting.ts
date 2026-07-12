import * as THREE from "three";

export class ImageUnderConstructionLighting {
	light1: THREE.SpotLight;
	light2: THREE.SpotLight;

	constructor(private scene: THREE.Scene) {
		this.light1 = new THREE.SpotLight(0xffffff, 2.5, 250);
		this.light1.position.set(8000, 100, 100);

		this.light2 = new THREE.SpotLight(0xffffff, 1.5, 1000);
		this.light2.position.set(-400, 200, 300);

		scene.add(this.light1);
		scene.add(this.light2);
	}

	// Dead code today — never called (the call site is commented out in the
	// original CoffeeScript, see ImageUnderConstruction). Ported faithfully.
	// `light.shadowCameraVisible` was removed from three.js with no direct
	// functional equivalent (superseded by THREE.CameraHelper(light.shadow.
	// camera)); dropped. The original also used THREE.PointLightHelper on
	// these THREE.SpotLight instances — a type mismatch strict TS now
	// catches; corrected to THREE.SpotLightHelper here since this code path
	// never actually runs (zero behavior risk).
	addHelpers(): void {
		const light1Helper = new THREE.SpotLightHelper(this.light1);
		const light2Helper = new THREE.SpotLightHelper(this.light2);
		this.scene.add(light1Helper);
		this.scene.add(light2Helper);
	}
}
