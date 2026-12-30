import Tool from "../Tool.js";

export default class Crucifix extends Tool {
    constructor(scene, camera, gameObject) {
 
        super({
            name: "Crucifix",
            description: "Prevents hunts if held out close to the ghost room.",
            uses: Infinity,
            gameObject: gameObject
        });
        
        this.scene = scene;
        this.camera = camera;
        if (this.gameObject) {
            this.gameObject.hide();
        }
    }

   
    get isHeldOut() {
        return this.isEquipped;
    }

    equip() {
        super.equip(); 
    }

    unequip() {
        super.unequip(); 
    }
    
    toggle() {

    }
}