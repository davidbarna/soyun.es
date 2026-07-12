import * as THREE from "three";
import type { ImagePixel } from "../image/ImagePixel";

export class PixelCubeMesh {
	spacing = 4;
	geometry: THREE.BoxGeometry;
	material: THREE.MeshLambertMaterial;
	mesh: THREE.Mesh;

	constructor(pixel: ImagePixel) {
		this.geometry = PixelCubeMesh.getGeometry();
		this.material = PixelCubeMesh.getMaterial(
			pixel.red,
			pixel.green,
			pixel.blue,
		);
		this.mesh = new THREE.Mesh(this.geometry, this.material);
		this.mesh.position.x = pixel.x * this.spacing;
		this.mesh.position.y = pixel.y * this.spacing;
	}

	// The original CoffeeScript called these as unbound prototype methods
	// (`ns.mesh.PixelCube::getGeometry(...)`) without ever constructing an
	// instance. None of them touch instance state, so they're ported as
	// `static` methods instead — the direct TypeScript equivalent.
	static getGeometry(
		xSize = 3,
		ySize = xSize,
		zSize = xSize,
	): THREE.BoxGeometry {
		return new THREE.BoxGeometry(xSize, ySize, zSize);
	}

	static getColor(R: number, G: number, B: number): THREE.Color {
		return new THREE.Color(R / 255, G / 255, B / 255);
	}

	static getMaterialId(R: number, G: number, B: number): string {
		return PixelCubeMesh.getColor(R, G, B).getHexString();
	}

	static getMaterial(
		R: number,
		G: number,
		B: number,
	): THREE.MeshLambertMaterial {
		return new THREE.MeshLambertMaterial({
			color: PixelCubeMesh.getColor(R, G, B),
		});
	}
}
