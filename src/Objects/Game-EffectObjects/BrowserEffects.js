const BrowserEffects = {
  originalTitle: document.title,
  glitchInterval: null,

  /**
   * CLASS PRESENTATION SPECIAL: Triggers a legitimate browser popup window.
   * Note: Make sure to allow popups in your browser settings for localhost/your site!
   */
  popUp() {
    // Opens a small 300x200 browser window centered or pinned to the top left
    const popup = window.open("", "popup", "width=300,height=200,top=200,left=200");
    if (popup) {
      popup.document.write(`
        <body style="background:black; color:red; font-family:monospace; display:flex; justify-content:center; align-items:center; height:80vh; margin:0;">
          <div style="text-align:center;">
            <h2 style="margin:0; font-size:1.5rem;">⚠️ WARNING ⚠️</h2>
            <p style="color:white; margin-top:10px;">PARANORMAL ACTIVITY DETECTED IN THIS TAB</p>
          </div>
        </body>
      `);
    }
  },

  shakeAsciiScreen(duration = 500) {
    const el = document.body;

    const interval = setInterval(() => {
      const x = (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 6;

      el.style.transform = `translate(${x}px, ${y}px)`;
    }, 25);

    setTimeout(() => {
      clearInterval(interval);
      el.style.transform = "";
    }, duration);
  },

  /**
   * PHANTOM EFFECT: Quietly changes the browser tab text.
   */
  hijackTabTitle(creepyText) {
    document.title = creepyText;
  },

  resetTabTitle() {
    document.title = this.originalTitle;
  },

  /**
   * DEMON EFFECT: Rapidly flashes the browser tab title bar.
   */
  startTabPanicFlashing() {
    if (this.glitchInterval) return;
    const titles = ["⚠️ SYSTEM ERROR", "❌ RUN AWAY", "⚠️ HUNTING", "...HELP..."];
    let i = 0;
    this.glitchInterval = setInterval(() => {
      document.title = titles[i % titles.length];
      i++;
    }, 250);
  },

  stopTabPanicFlashing() {
    clearInterval(this.glitchInterval);
    this.glitchInterval = null;
    this.resetTabTitle();
  },

  /**
   * GENERAL HUNT EFFECT: Rapidly flashes the background color behind the ASCII effect.
   */
  flashScreenGhostly(durationMs = 2000) {
    const originalBg = document.body.style.backgroundColor;
    let isRed = false;

    const flashTimer = setInterval(() => {
      document.body.style.backgroundColor = isRed ? "black" : "#200000";
      isRed = !isRed;
    }, 150);

    setTimeout(() => {
      clearInterval(flashTimer);
      document.body.style.backgroundColor = originalBg;
    }, durationMs);
  },

  /**
   * SHADE EFFECT: A slow, creeping CSS contrast distortion.
   */
  applyAnalogDistortion(intensity = 1) {
    document.body.style.filter = `contrast(${1 + intensity * 0.5}) brightness(${1 - intensity * 0.2}) grayscale(${intensity * 0.3})`;
    document.body.style.transition = "filter 0.5s ease";
  },

  clearDistortion() {
    document.body.style.filter = "none";
  },

  /**
   * CREEPY LOGGING: Style developer tools console log.
   */
  corruptConsoleLog(message) {
    console.warn(
      `%c [PARANORMAL ACTIVITY DETECTED]: ${message} `,
      "background: #111; color: #ff0033; font-size: 14px; font-weight: bold; border: 1px solid red; padding: 5px;"
    );
  },

  whisper(message) {
    if ('speechSynthesis' in window && Math.random() < 0.01) { // Throttle it so it's rare
      const speech = new SpeechSynthesisUtterance(message);
      speech.pitch = 0.1;
      speech.rate = 0.6;
      window.speechSynthesis.speak(speech);
    }
    console.log(`%c ${message}`, "color: gray; font-style: italic;");
  }
};

export default BrowserEffects;