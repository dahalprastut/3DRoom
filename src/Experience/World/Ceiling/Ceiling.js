import * as THREE from "three";
import constants from "./../../constants";
import Experience from "../../Experience";

export default class Ceiling {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;

		this.instance = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.wallWidth, constants.leftWallWidth, 100, 100),
			new THREE.MeshStandardMaterial({
				// color: constants.wallColor,
			})
		);
		// this.instance.rotation.x = 0.32;
		this.instance.rotation.x = Math.PI * 0.5;
		this.instance.position.x = 0;
		this.instance.position.z = constants.leftWallWidth / 2;
		this.instance.position.y = constants.wallLength / 2 + 0.01;
		this.scene.add(this.instance);

		this.resources.on("ready", () => {
			this.handleTexture();
		});
	}

	handleTexture() {
		this.wallTexture = {};
		this.wallTexture.color = this.resources.items.wallTextureColor;
		this.wallTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.wallTexture.arm = this.resources.items.wallTextureARM;
		this.wallTexture.normal = this.resources.items.wallTextureNormal;
		this.wallTexture.displacement = this.resources.items.wallTextureDisplacement;

		this.instance.material.map = this.wallTexture.color;
		this.instance.material.aoMap = this.wallTexture.arm;
		this.instance.material.roughnessMap = this.wallTexture.arm;
		this.instance.material.metalnessMap = this.wallTexture.arm;
		this.instance.material.normalMap = this.wallTexture.normal;
		this.instance.material.displacementMap = this.wallTexture.displacement;
		this.instance.material.displacementScale = 0.31;
		this.instance.material.displacementBias = -0.246;
	}
}
