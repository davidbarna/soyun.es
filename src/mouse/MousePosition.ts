const MOUSE_EVENT = "mousemove";

export class MousePosition {
	private static instance: MousePosition | undefined;

	x = 0;
	y = 0;

	private constructor() {
		document.addEventListener(MOUSE_EVENT, this.handleMouseMove, false);
	}

	static getInstance(): MousePosition {
		if (!MousePosition.instance) {
			MousePosition.instance = new MousePosition();
		}
		return MousePosition.instance;
	}

	private handleMouseMove = (evt: MouseEvent): void => {
		this.x = evt.clientX;
		this.y = evt.clientY;
	};
}
