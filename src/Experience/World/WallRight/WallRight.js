import * as THREE from "three";
import constants from "./../../constants";
import Experience from "../../Experience";

export default class WallLeft {
	constructor() {
		this.experience = new Experience();
		this.debug = this.experience.debug;
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.wall = new THREE.Mesh(
			new THREE.PlaneGeometry(constants.leftWallWidth, constants.wallLength, 100, 100),
			new THREE.MeshStandardMaterial({
				// color: constants.wallColor,
				side: THREE.BackSide,
			})
		);
		this.wall.receiveShadow = true;
		this.wall.rotation.y = Math.PI * 0.5;
		this.wall.position.x = constants.wallWidth / 2;
		this.wall.position.z = constants.leftWallWidth / 2;
		this.scene.add(this.wall);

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

		this.wall.material.map = this.wallTexture.color;
		this.wall.material.aoMap = this.wallTexture.arm;
		this.wall.material.roughnessMap = this.wallTexture.arm;
		this.wall.material.metalnessMap = this.wallTexture.arm;
		this.wall.material.normalMap = this.wallTexture.normal;
		this.wall.material.displacementMap = this.wallTexture.displacement;
		this.wall.material.displacementScale = 0.31;
		this.wall.material.displacementBias = -0.246;
	}
}
