import { describe, expect, it } from "vitest";
import { ImagePixel } from "./ImagePixel";
import { ImageProcessor } from "./ImageProcessor";

// getImageData/getPixels need a real <canvas> + decoded image and are not
// exercised here; only the pure-logic methods below are unit tested.
const processor = new ImageProcessor({} as HTMLImageElement);

describe("ImageProcessor#removePixelsByRGB", () => {
	it("documents the pre-existing bug: only `red` is compared, green/blue are ignored", () => {
		const keep = new ImagePixel(0, 0).setRBG(10, 99, 99);
		const dropByRed = new ImagePixel(0, 0).setRBG(255, 0, 0);
		// Matches the filter's `g`/`b` values on green, not red — NOT dropped,
		// because the implementation only ever compares px.red.
		const notDroppedDespiteGreenMatch = new ImagePixel(0, 0).setRBG(1, 255, 1);

		const result = processor.removePixelsByRGB(
			[keep, dropByRed, notDroppedDespiteGreenMatch],
			255,
			255,
			255,
		);

		expect(result).toEqual([keep, notDroppedDespiteGreenMatch]);
	});
});

describe("ImageProcessor#randomSplit", () => {
	it("splits pixels into two groups whose lengths sum to the original length", () => {
		const pixels = Array.from({ length: 10 }, (_, i) => new ImagePixel(i, 0));
		const [group1, group2] = processor.randomSplit([...pixels], 4);
		expect(group1.length + group2.length).toBe(pixels.length);
	});

	it("never puts more than the requested count into the second group", () => {
		const pixels = Array.from({ length: 5 }, (_, i) => new ImagePixel(i, 0));
		const [, group2] = processor.randomSplit([...pixels], 3);
		expect(group2.length).toBeLessThanOrEqual(3);
	});
});
