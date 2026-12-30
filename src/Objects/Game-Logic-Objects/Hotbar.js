export default class Hotbar {
  constructor(size = 5) {
    this.slots = new Array(size).fill(null);
    this.selectedSlot = -1;
  }

  addItem(item, slot) {
    if (slot >= 0 && slot < this.slots.length) {
      this.slots[slot] = item;
      
      if (slot === this.selectedSlot) {
        item.equip();
      }
    }
  }

  select(slot) {
    if (slot >= 0 && slot < this.slots.length) {

      if (this.selectedSlot === slot) return;

      const oldItem = this.slots[this.selectedSlot];
      if (oldItem) {
        oldItem.unequip();
      }

  
      this.selectedSlot = slot;

      const newItem = this.slots[this.selectedSlot];
      
      if (newItem) {
        newItem.equip();
      }
    }
  }

  getEquipped() {
    return this.slots[this.selectedSlot];
  }
}