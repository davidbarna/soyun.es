import * as THREE from "three";
import { ImageConstructionScene } from "../scene/ImageConstructionScene";
import type { Viewport } from "../types";
import { MeshObserverViewport } from "../viewport/MeshObserverViewport";
import { ImageUnderConstructionLighting } from "./ImageUnderConstructionLighting";

export class ImageUnderConstruction {
	private viewports: Viewport[] = [];
	private scene: ImageConstructionScene;
	private renderer: THREE.WebGLRenderer;
	private element!: HTMLElement;

	constructor(imgUrl: string) {
		this.scene = new ImageConstructionScene(imgUrl);
		this.renderer = new THREE.WebGLRenderer({ antialias: true });
		// Original called setClearColor(color, 1, 1) — a pre-existing extra
		// third argument the old three.js API silently ignored. Dropped: the
		// modern signature only takes (color, alpha).
		this.renderer.setClearColor(this.scene.fog.color, 1);
		this.renderer.shadowMap.enabled = true;

		const meshObserver = new MeshObserverViewport();
		this.viewports.push(meshObserver);
		// Other viewports (MeshPerspectiveViewport, CubeObserverViewport) are
		// never enabled — kept commented out to match the original, which
		// never instantiated them either.
		// this.viewports.push(new MeshPerspectiveViewport());
		// this.viewports.push(new CubeObserverViewport());

		new ImageUnderConstructionLighting(this.scene.scene);
		// lighting.addHelpers();

		this.scene.onLoad(() => {
			meshObserver.setTargetMesh(this.scene.getMainMesh());

			const cubeAnimation = () => {
				this.scene.getCubeAnimator();
				// Second/third viewports (lookAt/setTargetMesh on the popped
				// animator) are commented out in the original too, since those
				// viewports are never enabled.
			};

			setInterval(cubeAnimation, 3000);
			cubeAnimation();

			this.render();
		});
	}

	appendTo(element: HTMLElement): this {
		this.element = element;
		element.appendChild(this.renderer.domElement);
		this.resize();
		return this;
	}

	resize(): void {
		this.setSize(this.element.offsetWidth, this.element.offsetHeight);
	}

	setSize(width: number, height: number): this {
		this.renderer.setSize(width, height);
		for (const viewport of this.viewports) {
			viewport.setSize(width, height);
		}
		return this;
	}

	render = (): void => {
		for (const v of this.viewports) {
			v.updateCamera();
			this.renderer.setViewport(v.left, v.bottom, v.width, v.height);
			this.renderer.setScissor(v.left, v.bottom, v.width, v.height);
			this.renderer.setScissorTest(true);
			this.renderer.render(this.scene.scene, v.camera);
		}

		requestAnimationFrame(this.render);
	};
}
