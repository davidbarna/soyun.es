import "./style.css";
import { ImageUnderConstruction } from "./image-construction/ImageUnderConstruction";

let story: ImageUnderConstruction;

window.onload = () => {
	story = new ImageUnderConstruction("img/background.png");
	story.appendTo(document.getElementById("main-viewport") as HTMLElement);
};

window.onresize = () => {
	story.resize();
};
