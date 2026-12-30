import * as THREE from 'three';
import Tool from '../Tool.js';

export default class SpiritBox extends Tool {
    constructor(scene, camera, gameObject, ghost) {
        super({
            name: "Spirit Box",
            description: "Hold to communicate with spirits.",
            gameObject: gameObject
        });

        this.scene = scene;
        this.camera = camera;
        this.ghost = ghost;

        
        this.spookyMessages = [
            "...help me...", "...who's there...", "...leave this place...",
            "...can't escape...", "...I see you...", "...why are you here...",
            "...get out...", "...forever trapped...", "...so cold...",
            "...don't look back...", "...I'm watching...", "...join us...",
            "...alone in the dark...", "...scream for me...", "...forgotten souls...",
            "...the shadows move...", "...don't open the door...", "...it's behind you...",
            "...we remember...", "...the light won't save you..."
        ];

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

    toggle() {}

    update() {}

    getRandomMessage() {
        return this.spookyMessages[Math.floor(Math.random() * this.spookyMessages.length)];
    }
}