import Experience from "../../Experience";

export default class Chair {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.resources.on("ready", () => {
			this.importGltf();
		});
	}

	importGltf() {
		this.model = this.resources.items.Chair;
		this.model.scene.traverse((child) => {
			if (child.isMesh) {
				child.castShadow = true;
			}
		});
		this.model.scene.scale.set(3, 3, 3);
		this.model.scene.position.z = 4.3;
		this.model.scene.position.y = -3.4;
		this.model.scene.position.x = 2;
		this.model.scene.rotation.y = -1;
		this.scene.add(this.model.scene);
	}
}
