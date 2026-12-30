import Tool from "../Tool.js";
import * as THREE from 'three';

export default class Thermometer extends Tool {
  constructor(scene, camera, gameObject, ghostInstance) {
    
    super({
      name: "Thermometer",
      description: "Measures ambient room temperature.",
      gameObject: gameObject
    });

    this.scene = scene;
    this.camera = camera;
    this.ghost = ghostInstance; 

    this.isOn = false; 
    this.currentTemperature = 20.0;
    this.baseTemperature = 20.0;
    this.uiElement = document.getElementById('thermometer-display');

    if (this.gameObject) {
      this.gameObject.hide();
    }
  }

  equip() {
    super.equip();
    this.isOn = false;
    
    if (this.uiElement) {
      this.uiElement.style.display = 'block';
      this.uiElement.innerText = "---°C"; 
      this.uiElement.style.color = '#555555';
    }
  }

  unequip() {
    super.unequip();
    this.isOn = false; 
    
    if (this.uiElement) {
      this.uiElement.style.display = 'none';
    }
  }

  toggle() {

    if (!this.isEquipped) return;

    this.isOn = !this.isOn;

    if (!this.isOn && this.uiElement) {

      this.uiElement.innerText = "---°C";
      this.uiElement.style.color = '#555555';
    }
  }

  update() {
   
    if (!this.isEquipped || !this.isOn) return;

    let targetTemp = this.baseTemperature;

    
    if (this.ghost) {
      targetTemp = this.ghost.getAmbientTemperature();
    }

    
    this.currentTemperature += (targetTemp - this.currentTemperature) * 0.05;

   
    const jitter = (Math.random() - 0.5) * 0.2;
    const displayedTemp = (this.currentTemperature + jitter).toFixed(1);

   
    if (this.uiElement) {
      this.uiElement.innerText = `${displayedTemp}°C`;
      
     
      if (this.currentTemperature <= 3) {
        this.uiElement.style.color = '#00e5ff'; 
      } else {
        this.uiElement.style.color = '#00ffcc'; 
      }
    }
  }
}