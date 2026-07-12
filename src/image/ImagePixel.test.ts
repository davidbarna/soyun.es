import { describe, expect, it } from "vitest";
import { ImagePixel } from "./ImagePixel";

describe("ImagePixel", () => {
	it("defaults red/green/blue to 0 when setRBG is called with no args", () => {
		const pixel = new ImagePixel(1, 2);
		pixel.setRBG();
		expect(pixel.red).toBe(0);
		expect(pixel.green).toBe(0);
		expect(pixel.blue).toBe(0);
	});

	it("sets red/green/blue and returns itself for chaining", () => {
		const pixel = new ImagePixel(0, 0);
		const result = pixel.setRBG(10, 20, 30);
		expect(result).toBe(pixel);
		expect(pixel.red).toBe(10);
		expect(pixel.green).toBe(20);
		expect(pixel.blue).toBe(30);
	});
});
