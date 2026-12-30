export default class Tool {
  constructor({
    name,
    description,
    uses = Infinity,
    gameObject = null
  }) 
  {
    this.name = name;
    this.description = description;
    this.uses = uses;
    this.gameObject = gameObject; 
    this.isEquipped = false;
  }

  use() {
    
  }

  equip() {
    this.isEquipped = true;
    if (this.gameObject) {
      this.gameObject.show(); 
    }
  
  }

  unequip() {
    this.isEquipped = false;
    if (this.gameObject) {
      this.gameObject.hide(); 
    }
  
  }

  update() {

  }
}