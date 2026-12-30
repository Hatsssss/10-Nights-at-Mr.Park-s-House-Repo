import * as THREE from "three";

export default class Player {
  constructor(camera, input, hotbar, journal, audioListener) {
    this.camera = camera;
    this.input = input;
    this.hotbar = hotbar;
    this.journal = journal;

    this.yaw = 0;
    this.pitch = 0;

    this.lookSpeed = 0.025;
    this.moveSpeed = 10;
    this.smoothing = 0.15;

    this.velocity = new THREE.Vector3();
    this.direction = new THREE.Vector3();

    this.clock = new THREE.Clock();
    this.colliders = [];

    // --- FOOTSTEP AUDIO SETUP ---
    this.audioListener = audioListener;
    this.footstepSound = null;
    this.footstepInterval = 0.45; // Slightly faster for 10 moveSpeed
    this.footstepTimer = 0;
    this.initAudio(audioListener);

    this.initActionInputs();
  }

  initAudio(audioListener) {
    if (!audioListener) {
      console.warn("Player: No AudioListener provided!");
      return;
    }

    this.footstepSound = new THREE.Audio(audioListener);
    const audioLoader = new THREE.AudioLoader();

    // Using absolute public path or double dot relative depending on bundler
    audioLoader.load('../../Audios/Footstep.mp3',
      (buffer) => {
        this.footstepSound.setBuffer(buffer);
        this.footstepSound.setVolume(0.4);
        console.log("Footstep audio loaded successfully!");
      },
      undefined,
      (err) => {
        console.error("Failed to load footstep audio. Check file path!", err);
      }
    );
  }

  initActionInputs() {
    this.input.onKeyDown("j", () => {
      this.journal.toggle();
    });

    this.input.onKeyDown("e", () => {
      const item = this.hotbar.getEquipped();
      if (item) {
        item.toggle();
      }
    });

    for (let i = 1; i <= 5; i++) {
      this.input.onKeyDown(i.toString(), () => {
        const slotIndex = i - 1;
        this.selectHotbarSlot(slotIndex);
      });
    }
  }

  selectHotbarSlot(slotIndex) {
    this.hotbar.select(slotIndex);

    const slotElements = document.querySelectorAll('#hotbar .slot');
    slotElements.forEach((element, index) => {
      if (index === slotIndex) {
        element.classList.add('active');
      } else {
        element.classList.remove('active');
      }
    });
  }

  update() {
    const delta = this.clock.getDelta();

    if (this.journal.isOpen) {
      return;
    }

    this.updateLook();
    this.updateMovement(delta);
    this.updateEquippedTool();
    this.updateFootsteps(delta);
  }

  updateEquippedTool() {
    const equippedItem = this.hotbar.getEquipped();
    this.hotbar.slots[0]?.update();
    if (equippedItem && equippedItem.name !== "Flashlight") {
      equippedItem.update();
    }
  }

  updateLook() {
    if (this.input.isDown("ArrowLeft")) this.yaw += this.lookSpeed;
    if (this.input.isDown("ArrowRight")) this.yaw -= this.lookSpeed;

    if (this.input.isDown("ArrowUp")) this.pitch += this.lookSpeed;
    if (this.input.isDown("ArrowDown")) this.pitch -= this.lookSpeed;

    this.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.pitch));

    this.camera.rotation.order = "YXZ";
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
  }

  updateMovement(delta) {
    this.direction.set(0, 0, 0);

    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, this.camera.up).normalize();

    if (this.input.isDown("w")) this.direction.add(forward);
    if (this.input.isDown("s")) this.direction.sub(forward);
    if (this.input.isDown("d")) this.direction.add(right);
    if (this.input.isDown("a")) this.direction.sub(right);

    if (this.direction.length() > 0) {
      this.direction.normalize();
    }

    this.velocity.lerp(
      this.direction.multiplyScalar(this.moveSpeed),
      this.smoothing
    );

    const oldPosition = this.camera.position.clone();

    this.camera.position.add(
      this.velocity.clone().multiplyScalar(delta)
    );

    const playerBox = new THREE.Box3();

    playerBox.setFromCenterAndSize(
      this.camera.position,
      new THREE.Vector3(1, 4, 1)
    );

    for (const collider of this.colliders) {
      if (playerBox.intersectsBox(collider)) {
        this.camera.position.copy(oldPosition);
        this.velocity.set(0, 0, 0);
        break;
      }
    }
  }

  updateFootsteps(delta) {
    if (!this.footstepSound || !this.footstepSound.buffer) return;

    // Check if user is pressing any movement key down
    const isTryingToMove =
      this.input.isDown("w") ||
      this.input.isDown("s") ||
      this.input.isDown("a") ||
      this.input.isDown("d");

    // Only play if actively holding keys AND moving fast enough (avoids wall sliding glitches)
    if (isTryingToMove && this.velocity.length() > 1.5) {
      this.footstepTimer += delta;

      if (this.footstepTimer >= this.footstepInterval) {
        // Auto-resume audio context if the browser suspended it
        if (this.audioListener && this.audioListener.context.state === 'suspended') {
          this.audioListener.context.resume();
        }

        if (this.footstepSound.isPlaying) {
          this.footstepSound.stop();
        }

        this.footstepSound.play();
        this.footstepTimer = 0;
      }
    } else {
      // Set to exactly hit the interval on the very next step, without triggering the lerp loop trap
      this.footstepTimer = this.footstepInterval;
    }
  }

  reset() {
    this.yaw = -30;
    this.pitch = 0;
    this.velocity.set(0, 0, 0);
    this.direction.set(0, 0, 0);
    this.camera.position.set(35, 2, 10);
    this.camera.rotation.set(0, 0, 0);
  }
}