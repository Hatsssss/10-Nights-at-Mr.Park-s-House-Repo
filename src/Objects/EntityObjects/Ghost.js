import * as THREE from 'three';
import GameObject from '../Game-Logic-Objects/GameModel.js';
import { GHOST_DATABASE } from '../../Data/GhostData.js'; 
import BrowserEffects from '../Game-EffectObjects/BrowserEffects.js'; 
import GhostScream from '../../Audios/GhostScream.mp3';

const ghostScreamSound = new Audio(GhostScream);
export default class Ghost {
  constructor({ scene, player, modelPath = '/cloth_ghost/scene.gltf' }) {
    this.scene = scene;
    this.player = player;
    
    this.type = "";       
    this.speed = 0.1;
    this.aggression = 1.0;
    this.minTemp = 2;
    this.huntDuration = 10;
    this.currentGhostProfile = null; 
    
    this.active = false;
    this.hunting = false;
    this.huntTimer = 0;
    this.huntCheckTimer = 0; 

    this.favoriteRoomCenter = new THREE.Vector3();
    this.roomRadius = 25; 
    
    this.ghostObject = new GameObject(this.scene, modelPath);
    this.ghostObject.load({
      position: { x: 0, y: -25, z: 0 }, 
      scale: { x: 10, y: 10, z: 10 }, 
      rotation: { x: 0, y: Math.PI, z: 0 }
    });

    this.initializeRandomGhost();
  }

  get model() {
    return this.ghostObject.model;
  }

  initializeRandomGhost() {
    const chosenType = GHOST_DATABASE[Math.floor(Math.random() * GHOST_DATABASE.length)];
    this.currentGhostProfile = chosenType; 
    
    this.type = chosenType.id; 
    this.speed = chosenType.speed;
    this.aggression = chosenType.aggression;
    this.minTemp = chosenType.minTemp;
    this.huntDuration = chosenType.huntDuration;
    this.huntCheckTimer = 0; 
    
    this.favoriteRoomCenter.set(
      (Math.random() - 0.5) * 80, 
      -25, 
      (Math.random() - 0.5) * 80
    );

    this.disappear();


    BrowserEffects.corruptConsoleLog("ERR: Entity footprint detected. Signal telemetry corrupted.");
  }

  getAmbientTemperature() {
    if (!this.player || !this.player.camera) return 20; 
    
    const playerPos = this.player.camera.position;
    const ghostPos = this.model ? this.model.position : this.favoriteRoomCenter;
    
    const flatPlayerPos = new THREE.Vector2(playerPos.x, playerPos.z);
    const flatGhostPos = new THREE.Vector2(ghostPos.x, ghostPos.z);
    const distanceToGhost = flatPlayerPos.distanceTo(flatGhostPos);
    const freezingAuraRadius = 40; 

    if (distanceToGhost < freezingAuraRadius) {
      const factor = distanceToGhost / freezingAuraRadius; 
      return THREE.MathUtils.lerp(this.minTemp, 12, factor);
    }
    return 20; 
  }

  startHunt() {
    if (this.hunting) return;
    this.hunting = true;
    this.huntTimer = this.huntDuration; 
    
    const spawnPos = this.favoriteRoomCenter.clone().add(
      new THREE.Vector3((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10)
    );
    this.manifest(spawnPos);

    if (this.currentGhostProfile && typeof this.currentGhostProfile.onHuntStart === 'function') {
      this.currentGhostProfile.onHuntStart();
    }
  }

  manifest(spawnPosition) {
    this.active = true;
    this.ghostObject.show(); 
    if (!this.model) return;
    ghostScreamSound.play();
    if (spawnPosition) {
      this.model.position.copy(spawnPosition);
    } else {
      this.model.position.set(this.player.camera.position.x, -25, this.player.camera.position.z - 15);
    }
  }

  disappear() {
    this.active = false;
    this.hunting = false;
    this.ghostObject.hide(); 
    
    BrowserEffects.stopTabPanicFlashing();
    BrowserEffects.clearDistortion();
    BrowserEffects.resetTabTitle();
  }

  update(delta, isCrucifixDefending, onKillPlayer) {
    if (this.hunting) {
      this.huntTimer -= delta;
   
      if (this.currentGhostProfile && typeof this.currentGhostProfile.onHuntTick === 'function') {
        const progress = 1 - (this.huntTimer / this.huntDuration);
        this.currentGhostProfile.onHuntTick(progress);
      }

      if (this.huntTimer <= 0) {
        this.disappear();
      } else {
        this.followPlayer(onKillPlayer);
      }
    } else {
      this.huntCheckTimer += delta;

   
      if (Math.random() < 0.002) {
        if (this.currentGhostProfile && typeof this.currentGhostProfile.onPassiveScare === 'function') {
          this.currentGhostProfile.onPassiveScare();
        }
      }

      if (this.huntCheckTimer > 20) {
        this.huntCheckTimer = 0;
        const huntProbability = 0.4 * this.aggression;

        if (Math.random() < huntProbability) { 
          const playerPos = this.player.camera.position;
          const ghostPos = this.model ? this.model.position : this.favoriteRoomCenter;
          
          const flatPlayerPos = new THREE.Vector2(playerPos.x, playerPos.z);
          const flatGhostPos = new THREE.Vector2(ghostPos.x, ghostPos.z);
          const distanceToGhost = flatPlayerPos.distanceTo(flatGhostPos);

          if (isCrucifixDefending && distanceToGhost <= 30) {
            console.log(`The Crucifix flared! Blocked a hunt from the ghost.`);
            this.huntCheckTimer = -10; 
          } else {
            this.startHunt();
          }
        }
      }
    }
  }

  followPlayer(onKillPlayer) {
    if (!this.model) return;

    const playerPos = this.player.camera.position;
    const ghostPos = this.model.position;

    const direction = new THREE.Vector3();
    direction.subVectors(playerPos, ghostPos);
    direction.y = 0; 

    const distance = direction.length();

    if (distance < 2.5) {
      if (this.hunting) {
        onKillPlayer(); 
      }
      return;
    }

    direction.normalize();
    
    let trackingSpeed = this.speed * this.aggression;
    if (this.type === "Revenant" && distance < 35) {
      trackingSpeed = 0.28; 
    }

    this.model.position.addScaledVector(direction, trackingSpeed);

    const lookAtTarget = new THREE.Vector3(playerPos.x, ghostPos.y, playerPos.z);
    this.model.lookAt(lookAtTarget);
  }
}