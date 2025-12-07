import * as THREE from "three";
import { CSG } from "three-csg-ts";
import Experience from "../../Experience";
export default class BookShelf {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;

		this.setCGShelf();
		this.resources.on("ready", () => {
			this.handleTexture();
		});
	}

	setCGShelf() {
		this.shelf = new THREE.Mesh(
			new THREE.BoxGeometry(5, 3, 1.5),
			new THREE.MeshStandardMaterial({
				// color: "red",
			})
		);
		this.shelf.rotation.y = Math.PI * 0.5;
		this.shelf.position.z = 9;
		this.shelf.position.x = 5;
		this.shelf.position.y = -2;

		this.compartment1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 1), new THREE.MeshStandardMaterial({}));

		this.compartment1.rotation.y = Math.PI * 0.5;
		this.compartment1.position.z = 7.2;
		this.compartment1.position.x = 4.5 + 0.25;
		this.compartment1.position.y = -1.2;

		this.compartment2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 1), new THREE.MeshStandardMaterial({}));

		this.compartment2.rotation.y = Math.PI * 0.5;
		this.compartment2.position.z = 7.2 + 1.2;
		this.compartment2.position.x = 4.5 + 0.25;
		this.compartment2.position.y = -1.2;

		this.compartment3 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 1), new THREE.MeshStandardMaterial({}));

		this.compartment3.rotation.y = Math.PI * 0.5;
		this.compartment3.position.z = 7.2 + 1.2 + 1.2;
		this.compartment3.position.x = 4.5;
		this.compartment3.position.y = -1.2;

		this.compartment4 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 1), new THREE.MeshStandardMaterial({}));

		this.compartment4.rotation.y = Math.PI * 0.5;
		this.compartment4.position.z = 7.2 + 1.2 * 3;
		this.compartment4.position.x = 4.5;
		this.compartment4.position.y = -1.2;

		this.compartment5 = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.2, 1), new THREE.MeshStandardMaterial({}));

		this.compartment5.rotation.y = Math.PI * 0.5;
		this.compartment5.position.z = 7.8;
		this.compartment5.position.x = 4.5;
		this.compartment5.position.y = -2.8;

		this.compartment6 = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.2, 1), new THREE.MeshStandardMaterial({}));

		this.compartment6.rotation.y = Math.PI * 0.5;
		this.compartment6.position.z = 7.8 + 2.4;
		this.compartment6.position.x = 4.5;
		this.compartment6.position.y = -2.8;

		this.shelf.updateMatrix();
		this.compartment1.updateMatrix();
		this.compartment2.updateMatrix();
		this.compartment3.updateMatrix();
		this.compartment4.updateMatrix();
		this.compartment5.updateMatrix();
		this.compartment6.updateMatrix();

		let instance = CSG.subtract(this.shelf, this.compartment1);
		instance = CSG.subtract(instance, this.compartment2);
		instance = CSG.subtract(instance, this.compartment3);
		instance = CSG.subtract(instance, this.compartment4);
		instance = CSG.subtract(instance, this.compartment5);
		instance = CSG.subtract(instance, this.compartment6);

		// this.instance.rotation.y = Math.PI * 0.5;
		// this.instance.position.z = 9;
		// this.instance.position.x = 5;
		// this.instance.position.y = -2;
		// this.instance = CSG.subtract(this.instance, this.compartment2);
		// instance.castShadow = true;
		// instance.receiveShadow = true;

		this.scene.add(instance);
		// this.scene.add(this.shelf);
		// this.scene.add(this.compartment1);
		// this.scene.add(this.compartment2);
		// this.scene.add(this.compartment3);
		// this.scene.add(this.compartment4);
		// this.scene.add(this.compartment5);
		// this.scene.add(this.compartment6);
	}

	handleTexture() {
		this.tableTexture = {};
		this.tableTexture.color = this.resources.items.tableTextureColor;
		this.tableTexture.color.colorSpace = THREE.SRGBColorSpace;
		this.tableTexture.arm = this.resources.items.tableTextureARM;
		this.tableTexture.normal = this.resources.items.tableTextureNormal;

		this.shelf.material.map = this.tableTexture.color;
		this.shelf.material.aoMap = this.tableTexture.arm;
		this.shelf.material.roughnessMap = this.tableTexture.arm;
		this.shelf.material.metalnessMap = this.tableTexture.arm;
		this.shelf.material.normalMap = this.tableTexture.normal;
	}
}
