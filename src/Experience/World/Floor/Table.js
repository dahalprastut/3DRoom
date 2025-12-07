import * as THREE from "three";
import Experience from "../../Experience";
import constants from "../../constants";

export default class Table {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.createDesk();
		this.createStand();

		this.resources.on("ready", () => {
			this.handleTexture();
		});
	}

	createDesk() {
		this.desk = new THREE.Mesh(
			new THREE.BoxGeometry(constants.deskWidth, 0.1, constants.deskLength),
			new THREE.MeshStandardMaterial({
				// color: "red",
			})
		);
		this.desk.position.z = 2;
		this.desk.position.x = 2.8;
		this.desk.position.y = -0.5;
		this.desk.castShadow = true;
		this.scene.add(this.desk);
	}
	createStand() {
		this.stand1 = new THREE.Mesh(
			new THREE.BoxGeometry(0.1, constants.wallLength / 2 - 0.5, 0.1),
			new THREE.MeshBasicMaterial({
				color: "black",
			})
		);
		this.stand1.position.x = 0.5;
		this.stand1.position.y = -2;
		this.stand1.position.z = 3;

		this.stand2 = new THREE.Mesh(
			new THREE.BoxGeometry(0.1, constants.wallLength / 2 - 0.5, 0.1),
			new THREE.MeshBasicMaterial({
				color: "black",
			})
		);
		this.stand2.position.x = 0.5;
		this.stand2.position.y = -2;
		this.stand2.position.z = 1;

		this.stand3 = new THREE.Mesh(
			new THREE.BoxGeometry(0.1, constants.wallLength / 2 - 0.5, 0.1),
			new THREE.MeshBasicMaterial({
				color: "black",
			})
		);
		this.stand3.position.x = constants.deskWidth + 0.1;
		this.stand3.position.y = -2;
		this.stand3.position.z = 1;

		this.stand4 = new THREE.Mesh(
			new THREE.BoxGeometry(0.1, constants.wallLength / 2 - 0.5, 0.1),
			new THREE.MeshBasicMaterial({
				color: "black",
			})
		);
		this.stand4.position.x = constants.deskWidth + 0.1;
		this.stand4.position.y = -2;
		this.stand4.position.z = 3;
		this.stand1.castShadow = true;
		this.stand2.castShadow = true;
		this.stand3.castShadow = true;
		this.stand4.castShadow = true;

		this.scene.add(this.stand1);
		this.scene.add(this.stand2);
		this.scene.add(this.stand3);
		this.scene.add(this.stand4);
	}

	handleTexture() {
		this.tableTexture = {};
		this.tableTexture.color = this.resources.items.tableTextureColor;
		this.tableTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.tableTexture.arm = this.resources.items.tableTextureARM;
		this.tableTexture.normal = this.resources.items.tableTextureNormal;

		this.desk.material.map = this.tableTexture.color;
		this.desk.material.aoMap = this.tableTexture.arm;
		this.desk.material.roughnessMap = this.tableTexture.arm;
		this.desk.material.metalnessMap = this.tableTexture.arm;
		this.desk.material.normalMap = this.tableTexture.normal;
	}
}
