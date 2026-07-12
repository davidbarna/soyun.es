export class ImagePixel {
	red = 0;
	green = 0;
	blue = 0;

	// Never assigned anywhere in this codebase — ImageConstructionScene reads
	// `pixel.z` when building meshes, but ImagePixel (a 2D image-grid
	// coordinate) never sets it, so it's always `undefined`. Ported as-is:
	// PixelCubesMesh#addPixel's `z = 0` parameter default silently substitutes
	// 0 at the call site, matching the original CoffeeScript's behavior.
	z?: number;

	constructor(
		public x: number,
		public y: number,
	) {}

	setRBG(red = 0, green = 0, blue = 0): this {
		this.red = red;
		this.green = green;
		this.blue = blue;
		return this;
	}
}
