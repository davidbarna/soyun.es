import type * as THREE from "three";

export class CubePlacement {
	xTarget: number;
	yTarget: number;
	zTarget: number;

	xVelocity: number;
	yVelocity: number;
	zVelocity: number;

	constructor(
		public mesh: THREE.Object3D,
		xRange = 0,
		yRange = 0,
		zRange = 0,
	) {
		const x = -xRange / 2 + Math.floor(Math.random() * xRange);
		const y = -yRange / 2 + Math.floor(Math.random() * yRange);
		const z = zRange / 2 + Math.floor(Math.random() * zRange);

		this.xTarget = mesh.position.x;
		this.yTarget = mesh.position.y;
		this.zTarget = mesh.position.z;
		mesh.position.x = x;
		mesh.position.y = y;
		mesh.position.z = z;

		this.xVelocity = 0.01 + Math.random() * 0.04;
		this.yVelocity = 0.01 + Math.random() * 0.04;
		this.zVelocity = 0.01 + Math.random() * 0.04;
	}

	animate = (): void => {
		this.mesh.position.x +=
			(this.xTarget - this.mesh.position.x) * this.xVelocity;
		this.mesh.position.y +=
			(this.yTarget - this.mesh.position.y) * this.yVelocity;
		this.mesh.position.z +=
			(this.zTarget - this.mesh.position.z) * this.zVelocity * 0.3;
		requestAnimationFrame(this.animate);
	};
}
