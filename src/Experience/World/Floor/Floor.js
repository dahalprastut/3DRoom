import * as THREE from "three";
import Experience from "../../Experience";
import constants from "../../constants";
import Bed from "./Bed";
import Table from "./Table";
import Chair from "./Chair";
import Guitar from "./Guitar";
import BookShelf from "./BookShelf";

export default class Floor {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.debug = this.experience.debug;
		this.createFloor();

		this.bed = new Bed();
		this.table = new Table();
		this.chair = new Chair();
		this.guitar = new Guitar();
		this.bookShelf = new BookShelf();
		this.resources.on("ready", () => {
			this.handleTexture();
		});

		this.addDebugGUI();
	}

	createFloor() {
		this.floor = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.wallWidth, constants.leftWallWidth, 100, 100),
			new THREE.MeshStandardMaterial({
				color: constants.wallColor,
				side: THREE.BackSide,
			})
		);
		this.floor.rotation.x = Math.PI * 0.5;
		this.floor.position.y = -constants.wallLength / 2;
		this.floor.position.z = constants.leftWallWidth / 2;
		this.floor.receiveShadow = true;
		this.scene.add(this.floor);
	}

	handleTexture() {
		this.carpetTexture = {};
		this.carpetTexture.color = this.resources.items.carpetTextureColor;
		this.carpetTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.carpetTexture.ao = this.resources.items.carpetTextureAO;
		this.carpetTexture.normal = this.resources.items.carpetTextureNormal;
		this.carpetTexture.displacement = this.resources.items.carpetTextureDisplacement;
		this.carpetTexture.roughness = this.resources.items.carpetTextureRoughness;

		this.floor.material.map = this.carpetTexture.color;
		this.floor.material.aoMap = this.carpetTexture.ao;
		this.floor.material.roughnessMap = this.carpetTexture.roughness;
		this.floor.material.normalMap = this.carpetTexture.normal;
		this.floor.material.displacementMap = this.carpetTexture.displacement;
		this.floor.material.displacementScale = 0.37;
		this.floor.material.displacementBias = -0.19;
	}

	addDebugGUI() {
		if (this.debug.active) {
			this.floorFolder = this.debug.gui.addFolder("floor");
			this.floorFolder.add(this.floor.material, "displacementScale").min(-1).max(1).step(0.001);
			this.floorFolder.add(this.floor.material, "displacementBias").min(-1).max(1).step(0.001);
		}
	}
}
