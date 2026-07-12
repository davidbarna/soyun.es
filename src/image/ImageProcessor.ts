import { ImagePixel } from "./ImagePixel";

export class ImageProcessor {
	constructor(private image: HTMLImageElement) {}

	getImageData(): ImageData {
		const canvas = document.createElement("canvas");
		const width = this.image.width;
		const height = this.image.height;
		canvas.width = width;
		canvas.height = height;

		document.body.appendChild(canvas);
		const context = canvas.getContext("2d") as CanvasRenderingContext2D;
		context.drawImage(this.image, 0, 0);
		const imageData = context.getImageData(0, 0, width, height);
		document.body.removeChild(canvas);

		return imageData;
	}

	getPixels(): ImagePixel[] {
		const imgData = this.getImageData();
		const data = imgData.data;
		const pixels: ImagePixel[] = [];
		let col = 0;
		let row = imgData.height;

		for (let i = 0; i < data.length; i += 4) {
			col++;
			if (i % (imgData.width * 4) === 0) {
				col = 0;
				row--;
			}

			const pixel = new ImagePixel(col, row);
			pixel.setRBG(data[i], data[i + 1], data[i + 2]);
			pixels.push(pixel);
		}

		return pixels;
	}

	// NOTE: this only ever compares `px.red` against all three of r/g/b — it
	// never checks `px.green`/`px.blue`. That's a pre-existing bug in the
	// original CoffeeScript, ported as-is (see ImageProcessor.test.ts, which
	// pins this exact behavior rather than "fixing" it).
	removePixelsByRGB(
		pixels: ImagePixel[],
		r: number,
		g: number,
		b: number,
	): ImagePixel[] {
		return pixels.filter((px) => px.red !== r && px.red !== g && px.red !== b);
	}

	randomSplit(
		pixels: ImagePixel[],
		number: number,
	): [ImagePixel[], ImagePixel[]] {
		const group2: ImagePixel[] = [];
		while (number > 0) {
			const idx = Math.round(Math.random() * pixels.length);
			const pixel = pixels.splice(idx, 1)[0];
			if (pixel) {
				group2.push(pixel);
			}
			number--;
		}
		return [pixels, group2];
	}
}
