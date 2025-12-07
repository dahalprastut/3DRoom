import * as THREE from "three";
import Experience from "../Experience";
import Environment from "./Environment";
import WallFront from "./WallFront/WallFront";
import WallLeft from "./WallLeft/WallLeft";
import WallRight from "./WallRight/WallRight";
import Galaxy from "./Window/Galaxy";
import Floor from "./Floor/Floor";
import Ceiling from "./Ceiling/Ceiling";
import DoorWall from "./DoorWall/DoorWall";

export default class World {
	constructor() {
		this.experience = new Experience();
		this.resources = this.experience.resources;
		this.galaxy = new Galaxy();
		this.wallFront = new WallFront();
		this.wallLeft = new WallLeft();
		this.wallLeft = new WallRight();
		this.floor = new Floor();
		this.ceiling = new Ceiling();
		this.doorWall = new DoorWall();
		this.resources.on("ready", () => {
			this.environment = new Environment();
		});
	}
}
