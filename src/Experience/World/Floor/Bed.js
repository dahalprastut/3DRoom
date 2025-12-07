import Experience from "../../Experience";
import constants from "../../constants";

export default class Bed {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.resources = this.experience.resources;
		this.resources.on("ready", () => {
			this.importGltf();
		});
	}

	importGltf() {
		this.model = this.resources.items.Bed;
		this.model.scene.scale.set(1, 1, 1);
		this.model.scene.rotation.y = -Math.PI * 0.5;
		this.model.scene.position.x = -constants.wallWidth / 3.2;
		this.model.scene.position.y = -constants.wallWidth / 5;
		this.model.scene.position.z = constants.leftWallWidth / 9.2;
		this.scene.add(this.model.scene);
	}
}
