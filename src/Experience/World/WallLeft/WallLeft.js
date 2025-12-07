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
			})
		);
		this.wall.rotation.y = Math.PI * 0.5;
		this.wall.position.x = -constants.wallWidth / 2;
		this.wall.position.z = constants.leftWallWidth / 2;
		this.scene.add(this.wall);

		this.resources.on("ready", () => {
			this.handleTexture();
		});
		this.addDebugGUI();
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

	addDebugGUI() {
		if (this.debug.active) {
			this.debugFolder = this.debug.gui.addFolder("Wall");
			this.debugFolder.addColor(constants, "wallColor").onChange((e) => {
				this.wall.material.color.set(e);
				this.experience.world.wallFront.wall.material.color.set(e);
				this.experience.world.wallFront.base.material.color.set(e);
				this.experience.world.ceiling.instance.material.color.set(e);
				console.log("this", this.experience.world);
			});
		}
	}
}
