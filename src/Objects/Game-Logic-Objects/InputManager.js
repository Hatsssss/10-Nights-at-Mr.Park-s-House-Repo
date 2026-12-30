export default class InputManager {
  constructor() {
    this.keys = {};
    this.keyDownCallbacks = {};
    this.keyUpCallbacks = {};

    this.enabled = false;

    document.addEventListener("keydown", (e) => {
      if (!this.enabled) return;

      if (!this.keys[e.key]) {
        if (this.keyDownCallbacks[e.key]) {
          this.keyDownCallbacks[e.key].forEach(callback => callback());
        }
      }

      this.keys[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      this.keys[e.key] = false;

      if (!this.enabled) return;

      if (this.keyUpCallbacks[e.key]) {
        this.keyUpCallbacks[e.key].forEach(callback => callback());
      }
    });
    window.addEventListener("blur", () => {
      this.clearAllKeys();
    });
  }

  clearAllKeys() {
    for (const key in this.keys) {
      if (this.keys[key] === true) {
        this.keys[key] = false; 


        if (this.enabled && this.keyUpCallbacks[key]) {
          this.keyUpCallbacks[key].forEach(callback => callback());
        }
      }
    }
  }

  isDown(key) {
    if (!this.enabled) return false;
    return this.keys[key] === true;
  }

  onKeyDown(key, callback) {
    if (!this.keyDownCallbacks[key]) {
      this.keyDownCallbacks[key] = [];
    }
    this.keyDownCallbacks[key].push(callback);
  }

  onKeyUp(key, callback) {
    if (!this.keyUpCallbacks[key]) {
      this.keyUpCallbacks[key] = [];
    }
    this.keyUpCallbacks[key].push(callback);
  }
}