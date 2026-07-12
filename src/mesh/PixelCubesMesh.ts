import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { PixelCubeMesh } from "./PixelCubeMesh";

// The original CoffeeScript merged many small BoxGeometries into one
// THREE.Geometry, using THREE.MeshFaceMaterial + a per-face `materialIndex`
// to give different cubes different flat colors (with a hex->index dedup
// cache so repeated colors reused the same material). Both THREE.Geometry
// and THREE.MeshFaceMaterial were removed from three.js.
//
// This is ported as baked per-vertex colors merged into a single
// BufferGeometry, rendered with one MeshLambertMaterial({ vertexColors:
// true, flatShading: true }). `flatShading` makes three.js compute each
// triangle's normal from its position data (rather than interpolating
// vertex normals), preserving the original's per-face-flat-color lighting
// look with a single draw call instead of one material per unique color.
export class PixelCubesMesh {
	spacing = 4;
	width = 0;
	height = 0;
	depth = 0;

	// Replaces `materials: THREE.Material[]` — a deduped palette of colors,
	// looked up by hex string via `colors`, same dedup semantics as before.
	palette: THREE.Color[] = [];

	// Only valid after centerGeometry() has run (see centerGeometry below).
	mesh!: THREE.Mesh;
	geometry!: THREE.BufferGeometry;
	material!: THREE.MeshLambertMaterial;

	protected pixelGeometry: THREE.BoxGeometry;

	private colors: Record<string, number> = {};
	private cubeGeometries: THREE.BufferGeometry[] = [];

	constructor(xSize?: number, ySize?: number, zSize?: number) {
		this.pixelGeometry = PixelCubeMesh.getGeometry(xSize, ySize, zSize);
	}

	addPixel(r = 0, g = 0, b = 0, x = 0, y = 0, z = 0): void {
		const paletteIndex = this.addColor(r, g, b);
		const color = this.palette[paletteIndex];

		const box = this.pixelGeometry.clone();
		box.translate(x * this.spacing, y * this.spacing, z * this.spacing);
		box.setAttribute(
			"color",
			PixelCubesMesh.buildVertexColorAttribute(box, color),
		);

		this.setSize(x, y, z);
		this.cubeGeometries.push(box);
	}

	private static buildVertexColorAttribute(
		geometry: THREE.BufferGeometry,
		color: THREE.Color,
	): THREE.BufferAttribute {
		const count = geometry.attributes.position.count;
		const colorArray = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			colorArray.set([color.r, color.g, color.b], i * 3);
		}
		return new THREE.BufferAttribute(colorArray, 3);
	}

	protected addColor(R: number, G: number, B: number): number {
		const hex = PixelCubeMesh.getMaterialId(R, G, B);
		const existing = this.colors[hex];
		if (existing !== undefined) {
			return existing;
		}

		const idx = this.palette.length;
		this.colors[hex] = idx;
		this.palette[idx] = PixelCubeMesh.getColor(R, G, B);

		return idx;
	}

	private setSize(x: number, y: number, z: number): void {
		const { widthSegments, heightSegments, depthSegments } =
			this.pixelGeometry.parameters;

		const width = x * this.spacing + widthSegments;
		if (width > this.width) {
			this.width = width;
		}

		const height = y * this.spacing + heightSegments;
		if (height > this.height) {
			this.height = height;
		}

		const depth = z * this.spacing + depthSegments;
		if (depth > this.depth) {
			this.depth = depth;
		}
	}

	// Finalize step: batches the accumulated per-cube geometries into one
	// merged BufferGeometry. Unlike the original's in-place `.merge()` calls,
	// `mergeGeometries` returns a *new* geometry object, so `mesh`/`geometry`/
	// `material` can only be built here, once — matching how every call site
	// already only reads `.mesh`/`.getMesh()` after this has run.
	centerGeometry(): void {
		this.geometry = mergeGeometries(this.cubeGeometries);
		this.geometry.translate(-this.width / 2, -this.height / 2, -this.depth / 2);
		this.cubeGeometries = [];

		this.material = new THREE.MeshLambertMaterial({
			vertexColors: true,
			flatShading: true,
		});
		this.mesh = new THREE.Mesh(this.geometry, this.material);
	}

	getMesh(): THREE.Mesh {
		return this.mesh;
	}
}
