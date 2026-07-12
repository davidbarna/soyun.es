import * as THREE from "three";

export class GroundMesh {
	material: THREE.MeshPhongMaterial;
	geometry: THREE.PlaneGeometry;
	mesh: THREE.Mesh;

	constructor(size = 10000) {
		// `ambient` was a legacy MeshPhongMaterial param, long removed/a no-op;
		// dropped here. The scene already has a HemisphereLight (MainLight)
		// providing an equivalent ambient contribution, so no visual change.
		this.material = new THREE.MeshPhongMaterial({
			color: 0xdddddd,
			shininess: 300,
			specular: 0x333333,
		});
		this.geometry = new THREE.PlaneGeometry(size, size);
		this.mesh = new THREE.Mesh(this.geometry, this.material);
		this.mesh.rotation.x = -0.5 * Math.PI;
		this.mesh.position.y = -10;
		this.mesh.receiveShadow = true;
	}
}
