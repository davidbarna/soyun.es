import type { ImagePixel } from "../image/ImagePixel";
import { PixelCubesMesh } from "./PixelCubesMesh";

export class ImageCubesMesh extends PixelCubesMesh {
	addPixels(pixels: ImagePixel[]): this {
		for (const pixel of pixels) {
			this.addPixel(
				pixel.red,
				pixel.green,
				pixel.blue,
				pixel.x,
				pixel.y,
				pixel.z,
			);
		}
		this.centerGeometry();
		return this;
	}
}
