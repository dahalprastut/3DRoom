import Experience from "../../Experience";

export default class Guitar {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.resources.on("ready", () => {
			this.importGltf();
		});
	}

	importGltf() {
		this.model = this.resources.items.Guitar;
		this.model.scene.traverse((child) => {
			if (child.isMesh) {
				child.castShadow = true;
			}
		});
		this.model.scene.scale.set(1, 1, 0.8);
		this.model.scene.position.z = 4.3;
		this.model.scene.position.y = -1.5;
		this.model.scene.position.x = 5.2;
		this.model.scene.rotation.x = Math.PI * 0.5;
		this.model.scene.rotation.z = Math.PI * 0.5;
		this.model.scene.rotation.y = -0.2;
		this.scene.add(this.model.scene);
	}
}
