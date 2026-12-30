import * as THREE from 'three';
import Tool from '../Tool.js';

export default class EMFReader extends Tool {
    constructor(scene, camera,gameObject, ghostInstance) {
        super({
            name: 'EMF Reader',
            description: 'Detects ghost aggression with a handheld cyan EMF meter.'
        });

        this.scene = scene;
        this.camera = camera;
        this.ghost = ghostInstance;
        this.isOn = false;
        this.currentValue = 0;
        this.gameObject = gameObject;
        this.uiElement = document.getElementById('emf-meter');
        this.fillElement = document.getElementById('emf-fill');
        this.textElement = document.getElementById('emf-text');

        if (this.uiElement) {
            this.uiElement.style.display = 'none';
            this.updateDisplay(0, 'OFF');
        }
        if (this.gameObject) {
            this.gameObject.hide();
        }
    }

    equip() {
        super.equip();
        this.isOn = false;
        if (this.uiElement) {
            this.uiElement.style.display = 'none';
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
        if (this.uiElement) {
            this.uiElement.style.display = this.isOn ? 'block' : 'none';
        }
        if (!this.isOn) {
            this.currentValue = 0;
            this.updateDisplay(0, 'OFF');
        }
    }

    update() {
        if (!this.isEquipped || !this.isOn) return;

    
        const playerPos = this.camera.position;
        const ghostPos = this.ghost.model ? this.ghost.model.position : this.ghost.favoriteRoomCenter;
        const flatPlayerPos = new THREE.Vector2(playerPos.x, playerPos.z);
        const flatGhostPos = new THREE.Vector2(ghostPos.x, ghostPos.z);
        const distance = flatPlayerPos.distanceTo(flatGhostPos);

        
        const profile = this.ghost.currentGhostProfile;
        const hasEMF5 = profile && profile.evidence ? profile.evidence.includes('emf5') : false;


        let emfLevel = 1; 

        if (this.ghost.hunting) {
            
            emfLevel = hasEMF5 ? 5 : 4;
        } else {
           
            if (distance < 12) {
                emfLevel = hasEMF5 ? 5 : 3; 
            } else if (distance < 25) {
                emfLevel = hasEMF5 ? 4 : 3;
            } else if (distance < 35) {
                emfLevel = 2;
            } else {
                emfLevel = 1;
            }
        }

      
        this.currentValue = emfLevel * 0.2;

        const percent = Math.round(this.currentValue * 100);
        const label = `EMF LEVEL ${emfLevel} (${percent}%)`;
        this.updateDisplay(this.currentValue, label);
    }

    updateDisplay(value, label) {
        if (!this.fillElement || !this.textElement) return;

        const width = `${Math.round(value * 100)}%`;
        this.fillElement.style.width = width;
        this.textElement.textContent = label;

        if (value <= 0) {
            this.fillElement.style.background = '#444';
            this.textElement.style.color = '#cccccc';
            return;
        }

        let barColor = '#00ffff'; 
        if (value <= 0.2) barColor = '#00ff44';      
        else if (value <= 0.4) barColor = '#a9ff00'; 
        else if (value <= 0.6) barColor = '#ffff00'; 
        else if (value <= 0.8) barColor = '#ff7700'; 
        else barColor = '#ff0000';                  

        this.fillElement.style.background = barColor;
        this.textElement.style.color = barColor;
    }
}