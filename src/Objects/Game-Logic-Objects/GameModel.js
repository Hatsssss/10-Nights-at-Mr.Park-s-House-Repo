import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export default class GameObject {
  constructor(scene, path) {
    this.scene = scene;
    this.path = path;
    this.model = null;
    this.loaded = false;
    this.visibleState = true; 
  }

  load({
    position = { x: 0, y: 0, z: 0 },
    scale = { x: 1, y: 1, z: 1 },
    rotation = { x: 0, y: 0, z: 0 },
    parent = null 
  } = {}) {

    loader.load(
      this.path,
      (gltf) => {
        this.model = gltf.scene;

        this.model.position.set(position.x, position.y, position.z);
        this.model.scale.set(scale.x, scale.y, scale.z);
        this.model.rotation.set(rotation.x, rotation.y, rotation.z);

        this.model.visible = this.visibleState;

        if (parent) {
          parent.add(this.model);
        } else {
          this.scene.add(this.model);
        }

        this.loaded = true;
        console.log(`${this.path} loaded`);
      },
      undefined,
      (error) => {
        
      }
    );
  }

  hide() {
    this.visibleState = false; 
    if (this.model) {
      this.model.visible = false;
    }
  }

  show() {
    this.visibleState = true; 
    if (this.model) {
      this.model.visible = true;
    }
  }
}