import * as THREE from 'three';
import Tool from '../Tool.js';
import clickSoundAsset from '../../Audios/ClickSound.mp3';
import clickOffSound from '../../Audios/TurnOffFlash.mp3';

export default class Flashlight extends Tool {
  
  constructor(scene, camera, flashlightObject) {
    super({
      name: "Flashlight",
      description: "Lights up dark areas.",
      gameObject: flashlightObject 
    });
    this.ClickSound = new Audio(clickSoundAsset);
    this.ClickOffSound = new Audio(clickOffSound);
    this.isOn = false;
    this.light = new THREE.SpotLight(0xffffff, 0);
    this.light.angle = Math.PI / 3;
    
  
    this.light.distance = 1000; 
    this.light.penumbra = 0.5;
    
    scene.add(this.light);
    scene.add(this.light.target);

    this.camera = camera;
    
    if (this.gameObject) {
      this.gameObject.hide();
    }
  }

  equip() {
    super.equip(); 
    
  }

  unequip() {
    super.unequip(); 
    
  }

  toggle() {
    if (!this.isEquipped) return;
    
    this.isOn = !this.isOn;
    
    
    this.light.intensity = this.isOn ? 150 : 0; 
    
    if (this.isOn) {
      this.ClickSound.play();
    } else {
      this.ClickOffSound.play();
    }
  }

  update() {
    if (!this.isOn) return;

    this.light.position.copy(this.camera.position);

    const direction = new THREE.Vector3();
    this.camera.getWorldDirection(direction);


    this.light.target.position.copy(
      this.camera.position.clone().add(direction.multiplyScalar(500))
    );
  }
}