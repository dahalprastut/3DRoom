import * as THREE from "three";
import { CSG } from "three-csg-ts";
import constants from "./../../constants";
import Experience from "../../Experience";

export default class WallFront {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.debug = this.experience.debug;
		this.setCSGWall();

		this.windowGlass();
		this.windowBase();

		this.createWhiteBoard();

		this.addDebugGUI();

		this.resources.on("ready", () => {
			this.handleTexture();
		});
	}

	setCSGWall() {
		this.wall = new THREE.Mesh(
			new THREE.BoxGeometry(constants.wallWidth, constants.wallLength, constants.wallDepth, 100, 100),
			new THREE.MeshStandardMaterial({
				// color: constants.wallColor,
			})
		);

		this.wall.receiveShadow = true;
		this.window = new THREE.Mesh(
			new THREE.BoxGeometry(constants.windowWidth, constants.windowLength),
			new THREE.MeshStandardMaterial({
				color: constants.nightSkyColor,
			})
		);

		this.window.position.x = -3;
		this.window.position.y = 0.6;
		this.window.position.z = 0;
		// Make sure the .matrix of each mesh is current
		this.wall.updateMatrix();
		this.window.updateMatrix();
		const wallWithWindow = CSG.subtract(this.wall, this.window);
		wallWithWindow.receiveShadow = true;
		this.scene.add(wallWithWindow);
	}

	windowGlass() {
		this.glass = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.windowWidth, constants.windowLength),
			new THREE.MeshPhysicalMaterial({
				metalness: 0,
				roughness: 0,
			})
		);
		this.glass.position.x = this.window.position.x;
		this.glass.position.y = this.window.position.y;
		this.glass.position.z = 0.12;
		this.glass.material.thickness = 0.146;
		this.glass.material.transmission = 1;
		this.scene.add(this.glass);
	}

	windowBase() {
		this.base = new THREE.Mesh(
			new THREE.BoxGeometry(constants.windowWidth, 0.4, 0.6),
			new THREE.MeshStandardMaterial({
				color: constants.wallColor,
			})
		);
		// this.base.position.y = -constants.windowLength / 2;
		this.base.position.x = this.window.position.x;
		this.base.position.y = -1.35;
		this.base.position.z = 0.5;
		this.scene.add(this.base);
	}

	handleTexture() {
		this.wallTexture = {};
		this.wallTexture.color = this.resources.items.wallTextureColor;
		this.wallTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.wallTexture.arm = this.resources.items.wallTextureARM;
		this.wallTexture.normal = this.resources.items.wallTextureNormal;
		this.wallTexture.displacement = this.resources.items.wallTextureDisplacement;

		this.wall.material.map = this.wallTexture.color;
		this.wall.material.aoMap = this.wallTexture.arm;
		this.wall.material.roughnessMap = this.wallTexture.arm;
		this.wall.material.metalnessMap = this.wallTexture.arm;
		this.wall.material.normalMap = this.wallTexture.normal;
		this.wall.material.displacementMap = this.wallTexture.displacement;
		this.wall.material.displacementScale = 0.31;
		this.wall.material.displacementBias = -0.246;
	}

	createWhiteBoard() {
		this.whiteBoard = new THREE.Mesh(
			new THREE.PlaneGeometry(3, 2),
			new THREE.MeshStandardMaterial({
				color: "white",
				metalness: 0.4,
				roughness: 0.6,
			})
		);
		this.whiteBoard.position.x = 3.5;
		this.whiteBoard.position.y = 1.5;
		this.whiteBoard.position.z = 0.511;
		this.scene.add(this.whiteBoard);

		this.markerHolder = new THREE.Mesh(
			new THREE.CylinderGeometry(0.1, 0.1, 3, 5, 1),
			new THREE.MeshStandardMaterial({
				color: "white",
			})
		);

		this.markerHolder.position.x = 3.5;
		this.markerHolder.position.y = -1 + 1.6;
		this.markerHolder.position.z = 0.511;

		this.markerHolder.rotation.z = -Math.PI * 0.5;
		this.scene.add(this.markerHolder);
	}

	addDebugGUI() {
		if (this.debug.active) {
			this.windowFolder = this.debug.gui.addFolder("Window");

			this.windowFolder.add(this.glass.material, "metalness").min(0).max(10).step(0.001);
			this.windowFolder.add(this.glass.material, "roughness").min(0).max(10).step(0.001);
			this.windowFolder.add(this.glass.material, "thickness").min(0).max(1).step(0.001);
			this.windowFolder.add(this.glass.material, "transmission").min(0).max(1).step(0.001);

			this.wallFolder = this.debug.gui.addFolder("frontWall");
			this.wallFolder.add(this.wall.material, "displacementScale").min(-4).max(4).step(0.001);
			this.wallFolder.add(this.wall.material, "displacementBias").min(-4).max(4).step(0.001);
		}
	}
}
