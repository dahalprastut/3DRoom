import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";
import Experience from "./Experience";
export default class Camera {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.sizes = this.experience.sizes;
		this.canvas = this.experience.canvas;
		this.instance = new THREE.PerspectiveCamera(75, this.sizes.width / this.sizes.height, 0.1, 100);
		this.instance.position.set(0, 0, 8);
		this.scene.add(this.instance);

		/* Orbit controls start */
		// this.controls = new OrbitControls(this.instance, this.canvas);
		// this.controls.enableDamping = true;
		// this.controls.update();

		/* Orbit Control ends */

		/* POinter Lock */
		this.controls = new PointerLockControls(this.instance, this.canvas);

		// Event listeners for Pointer Lock
		this.canvas.addEventListener("click", () => {
			this.controls.lock(); // User gesture to lock the pointer
		});

		this.controls.addEventListener("lock", () => {
			console.log("Pointer locked");
		});

		this.controls.addEventListener("unlock", () => {
			console.log("Pointer unlocked");
		});

		const onKeyDown = (event) => {
			switch (event.code) {
				case "KeyW":
					this.controls.moveForward(0.25);
					break;
				case "KeyA":
					this.controls.moveRight(-0.25);
					break;
				case "KeyS":
					this.controls.moveForward(-0.25);
					break;
				case "KeyD":
					this.controls.moveRight(0.25);
					break;
			}
		};
		document.addEventListener("keydown", (event) => onKeyDown(event), false);

		/* Pointer lock ends */
	}

	resizeHandler() {
		this.instance.aspect = this.sizes.width / this.sizes.height;
		this.instance.updateProjectionMatrix();
	}

	updateHandler() {
		this.controls.update();
	}
}
