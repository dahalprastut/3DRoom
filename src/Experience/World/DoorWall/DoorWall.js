import * as THREE from "three";
import constants from "./../../constants";
import Experience from "../../Experience";

export default class DoorWall {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.createWall();
		this.createDoor();

		this.resources.on("ready", () => {
			this.handleTexture();
		});
	}

	createWall() {
		this.wall = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.wallWidth, constants.wallLength, 100, 100),
			new THREE.MeshStandardMaterial({
				// color: constants.wallColor,
				side: THREE.BackSide,
			})
		);

		this.wall.position.z = constants.leftWallWidth;

		this.scene.add(this.wall);
	}

	createDoor() {
		this.door = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.wallWidth * 0.35, constants.wallLength * 0.8, 100, 100),
			new THREE.MeshStandardMaterial({
				side: THREE.BackSide,
			})
		);

		this.door.position.z = constants.leftWallWidth - 0.03;
		this.door.position.x = constants.wallWidth * 0.5 - constants.wallWidth * 0.25;
		this.door.position.y = constants.wallLength * 0.5 - constants.wallLength * 0.65;
		this.scene.add(this.door);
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

		this.doorTexture = {};
		this.doorTexture.color = this.resources.items.doorTextureColor;
		this.doorTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.doorTexture.ao = this.resources.items.doorTextureAO;
		this.doorTexture.normal = this.resources.items.doorTextureNormal;
		this.doorTexture.displacement = this.resources.items.doorTextureDisplacement;
		this.doorTexture.roughness = this.resources.items.doorTextureRoughness;
		this.doorTexture.metalness = this.resources.items.doorTextureMetalness;
		this.doorTexture.alpha = this.resources.items.doorTextureAlpha;

		this.door.material.map = this.doorTexture.color;
		this.door.material.aoMap = this.doorTexture.ao;
		this.door.material.roughnessMap = this.doorTexture.roughness;
		this.door.material.normalMap = this.doorTexture.normal;
		this.door.material.metalnessMap = this.doorTexture.metalness;
		this.door.material.alphaMap = this.doorTexture.alpha;
		this.door.material.transparent = true;
	}
}
