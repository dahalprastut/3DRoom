import * as THREE from "three";
import constants from "./../../constants";
import Experience from "../../Experience";

export default class Lights {
	constructor() {
		this.experience = new Experience();
		this.scene = this.experience.scene;
		this.elapsed = this.experience.time.elapsedTime;
		this.addSpotLight();
		this.addPointLight();
		this.addRGBLights();
	}

	addSpotLight() {
		this.spotLight = new THREE.SpotLight("#fff", 10);
		this.spotLight.angle = Math.PI / 2;
		this.spotLight.position.set(0, constants.wallLength / 2, constants.wallLength);
		// this.spotLight.castShadow = true;
		// this.spotLight.shadow.camera.far = 15;
		// // this.spotLight.shadow.camera.fov = 550;
		// this.spotLight.shadow.camera.fov = 100;

		// this.spotLight.shadow.mapSize.width = 512;
		// this.spotLight.shadow.mapSize.height = 512;
		this.spotLight.target.position.z = constants.wallLength;
		this.scene.add(this.spotLight.target);
		this.spotLightHelper = new THREE.SpotLightHelper(this.spotLight);
		// const cameraHelper = new THREE.CameraHelper(this.spotLight.shadow.camera);
		this.scene.add(this.spotLight);
		// this.scene.add(cameraHelper);
	}

	addPointLight() {
		this.pointLight = new THREE.PointLight("#fff", 6);
		// this.pointLight.angle = Math.PI / 2;
		this.pointLight.position.set(0, constants.wallLength / 2, constants.wallLength);
		this.pointLight.castShadow = true;
		this.pointLight.shadow.camera.far = 20;
		console.log("this", this.pointLight);
		// this.pointLight.shadow.camera.fov = 200;
		// this.pointLight.shadow.mapSize.width = 256;
		// this.pointLight.shadow.mapSize.height = 256;
		// this.pointLight.shadow.camera.fov = 100;
		// this.pointLight.target.position.z = constants.wallLength;
		// this.scene.add(this.pointLight.target);
		this.pointLightHelper = new THREE.PointLightHelper(this.pointLight);
		const cameraHelper = new THREE.CameraHelper(this.pointLight.shadow.camera);
		this.scene.add(this.pointLight);
		// this.scene.add(cameraHelper);
	}

	addRGBLights() {
		this.rgbLights = {};
		this.rgbLights.redLight = new THREE.PointLight("red", 0.08);
		this.rgbLights.blueLight = new THREE.PointLight("blue", 0.08);
		this.rgbLights.greenLight = new THREE.PointLight("green", 0.08);

		this.rgbLights.redLight2 = new THREE.PointLight("red", 1);
		this.rgbLights.blueLight2 = new THREE.PointLight("blue", 1);
		this.rgbLights.greenLight2 = new THREE.PointLight("green", 1);

		this.rgbLights.yellowLight = new THREE.PointLight("yellow", 1);
		this.rgbLights.yellowLight2 = new THREE.PointLight("yellow", 2);

		this.rgbLights.redLight.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2);
		this.rgbLights.blueLight.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2 + 1);
		this.rgbLights.greenLight.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2 + 2);

		this.rgbLights.redLight2.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2);
		this.rgbLights.blueLight2.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2 + 0.3);
		this.rgbLights.greenLight2.position.set(constants.wallWidth / 2 - 0.09, 2, constants.wallLength / 2 + 1);

		this.rgbLights.yellowLight.position.set(constants.wallWidth / 2 - 0.09, 1, constants.wallLength / 2 + 3);
		this.rgbLights.yellowLight2.position.set(constants.wallWidth / 2 - 0.09, 1.5, constants.wallLength / 2 + 3);

		this.rgbLights.pointLightHelper = new THREE.PointLightHelper(this.rgbLights.redLight);
		this.scene.add(this.rgbLights.redLight);
		this.scene.add(this.rgbLights.blueLight);
		this.scene.add(this.rgbLights.greenLight);

		this.scene.add(this.rgbLights.redLight2);
		this.scene.add(this.rgbLights.blueLight2);
		this.scene.add(this.rgbLights.greenLight2);
		this.scene.add(this.rgbLights.yellowLight);
		this.scene.add(this.rgbLights.yellowLight2);
		// this.scene.add(this.rgbLights.pointLightHelper);
	}

	updateRGBLights() {
		this.elapsed = this.experience.time.elapsedTime;
		this.rgbLights.redLight.position.z = constants.wallLength / 2 + Math.sin(this.elapsed);
		this.rgbLights.redLight.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed);
		this.rgbLights.redLight.position.y = 2 + Math.cos(this.elapsed);

		this.rgbLights.blueLight.position.z = constants.wallLength / 2 + Math.sin(this.elapsed + 1.5) + 0.7;
		this.rgbLights.blueLight.position.x = constants.wallWidth / 2 + Math.cos(this.elapsed + 1.5) * 0.7;
		this.rgbLights.blueLight.position.y = 2 + Math.cos(this.elapsed + 1.5) * 0.7;

		this.rgbLights.greenLight.position.z = constants.wallLength / 2 + Math.cos(this.elapsed + 2);
		this.rgbLights.greenLight.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed + 2);
		this.rgbLights.greenLight.position.y = 2 + Math.sin(this.elapsed + 2);

		this.rgbLights.redLight2.position.z = constants.wallLength / 2 + 2 + Math.sin(this.elapsed + 1) * 0.3;
		this.rgbLights.redLight2.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed + 4) * 1.5;
		this.rgbLights.redLight2.position.y = -0.5 + Math.cos(this.elapsed + 2) * 1.6;

		this.rgbLights.blueLight2.position.z = constants.wallLength / 2 + 1.4 + Math.sin(this.elapsed + 3.5) * 0.7;
		this.rgbLights.blueLight2.position.x = constants.wallWidth / 2 + Math.cos(this.elapsed + 1.5);
		this.rgbLights.blueLight2.position.y = 1 + Math.cos(this.elapsed + 2.5) * 1.7;

		this.rgbLights.greenLight2.position.z = constants.wallLength / 2 + 1.3 + Math.cos(this.elapsed + 2) * 0.5;
		this.rgbLights.greenLight2.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed + 4) * 1.2;
		this.rgbLights.greenLight2.position.y = 2 + Math.sin(this.elapsed + 1);

		this.rgbLights.yellowLight.position.z = constants.wallLength / 2 + 1.4 + Math.sin(this.elapsed + 3) * 0.7;
		this.rgbLights.yellowLight.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed + 2) * 1.2;
		this.rgbLights.yellowLight.position.y = 1 + Math.cos(this.elapsed + 1);

		this.rgbLights.yellowLight2.position.z = constants.wallLength / 2 + 1.4 + Math.cos(this.elapsed + 3) * 0.6;
		this.rgbLights.yellowLight2.position.x = constants.wallWidth / 2 + Math.sin(this.elapsed + 2) + 1;
		this.rgbLights.yellowLight2.position.y = 1 + Math.cos(this.elapsed + 1.5) * 0.7;
	}
}
