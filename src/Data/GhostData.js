import BrowserEffects from "../Objects/Game-EffectObjects/BrowserEffects.js";

export const GHOST_DATABASE = [
  {
    id: "Wraith",
    name: "Wraith",
    description: "A dangerous ghost that is considered among one of the most aggressive entities, likes to hide in dark areas.",
    browserDescription: "Wraiths disrupt baseline telemetry. They trigger phantom hardware warnings unexpectedly, and their hunts leave distorted memory fragments scattered in the browser logs.",
    evidence: ["freezing", "emf5", "spiritbox"],
    hostility: "High",
    speed: 0.16,
    aggression: 1.2,
    minTemp: -10,
    huntDuration: 15,
    onHuntStart: () => {
      BrowserEffects.flashScreenGhostly(15000);
      BrowserEffects.hijackTabTitle("✖ [NULL-SPACE] ✖");
    },
    onHuntTick: () => {
      if (Math.random() < 0.05) BrowserEffects.corruptConsoleLog("MEM_ERR: 0x000F7A");
    },
    onPassiveScare: () => {
      BrowserEffects.corruptConsoleLog("System alert: Over-allocation detected in thread_0.");
    }
  },
  {
    id: "Demon",
    name: "Demon",
    description: "A highly aggressive entity that attacks without warning, considered most deadly.",
    browserDescription: "Demons trigger extreme visual instability. During hunts, the tab title bar degrades into an endless, rapid panic state, flickering erratic symbols at the user.",
    evidence: ["freezing", "emf5"],
    hostility: "Extremely High",
    speed: 0.14,
    aggression: 1.3,
    minTemp: -5,
    huntDuration: 10,
    onHuntStart: () => {
      BrowserEffects.flashScreenGhostly(10000);
      BrowserEffects.startTabPanicFlashing();
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      if (Math.random() < 0.5) {
        BrowserEffects.hijackTabTitle(" CRITICAL OVERFLOW ");
        BrowserEffects.shakeAsciiScreen(500)
        setTimeout(() => BrowserEffects.resetTabTitle(), 3000);
      }
    }
  },
  {
    id: "Shade",
    name: "Shade",
    description: "A shy ghost. It will stop activity if multiple people are nearby.",
    browserDescription: "Shades absorb ambient visual data. Their presence dims application contrast and applies a creeping analog color filter that deepens over time.",
    evidence: ["freezing", "spiritbox"],
    hostility: "Low",
    speed: 0.08,
    aggression: 0.7,
    minTemp: 5,
    huntDuration: 8,
    onHuntStart: () => {
      BrowserEffects.applyAnalogDistortion(0.8);
    },
    onHuntTick: (progress) => {
      BrowserEffects.applyAnalogDistortion(0.5 + progress * 0.5);
    },
    onPassiveScare: () => {
      BrowserEffects.applyAnalogDistortion(0.3);
      setTimeout(() => BrowserEffects.clearDistortion(), 3000);
    }
  },
  {
    id: "Banshee",
    name: "Banshee",
    description: "Singles out one target at a time. Its piercing cries can be heard echoing through space.",
    browserDescription: "Banshees exploit system audio-visual APIs to modulate raw acoustic hooks. They hijack the browser's hardware vocal frequencies directly when checking coordinates.",
    evidence: ["freezing"],
    hostility: "Medium",
    speed: 0.12,
    aggression: 1.0,
    minTemp: -2,
    huntDuration: 11,
    onHuntStart: () => {
      BrowserEffects.hijackTabTitle(" . . . . . .");
    },
    onHuntTick: () => {
      if (Math.random() < 0.1) BrowserEffects.whisper("Behind.");
    },
    onPassiveScare: () => {
      BrowserEffects.whisper("Found.");
    }
  },
  {
    id: "Phantom",
    name: "Phantom",
    description: "An entity that can look directly at you and drain sanity quickly.",
    browserDescription: "Phantoms alter cognitive continuity. They swap tab title headers with broken string requests, disorienting the operator's viewport orientation.",
    evidence: ["spiritbox", "emf5"],
    hostility: "Medium",
    speed: 0.11,
    aggression: 1.0,
    minTemp: 2,
    huntDuration: 12,
    onHuntStart: () => {
      BrowserEffects.hijackTabTitle("¿ ... ?");
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      BrowserEffects.hijackTabTitle("CRITICAL OVERFLOW");
      setTimeout(() => BrowserEffects.resetTabTitle(), 4000);

    }
  },
  {
    id: "Revenant",
    name: "Revenant",
    description: "A slow, lumbering ghost while hiding, but travels at terrifying speeds once it spots its prey.",
    browserDescription: "Revenants disrupt thread calculations. Their proximity generates math execution drops in the debugger right as their movement metrics scale up.",
    evidence: ["emf5"],
    hostility: "High",
    speed: 0.05,
    aggression: 1.4,
    minTemp: 8,
    huntDuration: 14,
    onHuntStart: () => {
      BrowserEffects.flashScreenGhostly(14000);
      BrowserEffects.hijackTabTitle(" INDEX_PING_RUSH ");
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      BrowserEffects.corruptConsoleLog("SIGKILL: Delta processing tracking burst.");
    }
  },
  {
    id: "Oni",
    name: "Oni",
    description: "An entity that loves to display raw physical strength, causing intense environmental reactions.",
    browserDescription: "Onis create intensive application draw-calls. They fire short, rapid bursts of full screen color inverted flashes and leave massive canvas footprints.",
    evidence: ["emf5"],
    hostility: "High",
    speed: 0.13,
    aggression: 1.1,
    minTemp: 12,
    huntDuration: 10,
    onHuntStart: () => {
      BrowserEffects.flashScreenGhostly(5000);
    },
    onHuntTick: () => {
      if (Math.random() < 0.1) BrowserEffects.flashScreenGhostly(500);
    },
    onPassiveScare: () => {
      BrowserEffects.flashScreenGhostly(1000);
    }
  },
  {
    id: "Poltergeist",
    name: "Poltergeist",
    description: "Known for throwing objects and manipulating things in the physical world around it.",
    browserDescription: "Poltergeists cause immediate rendering turbulence, violently shaking up the browser viewport filter variables in aggressive, short increments.",
    evidence: ["spiritbox"],
    hostility: "Medium",
    speed: 0.10,
    aggression: 0.9,
    minTemp: 10,
    huntDuration: 9,
    onHuntStart: () => {
      BrowserEffects.applyAnalogDistortion(1.5);
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      BrowserEffects.applyAnalogDistortion(1.2);
      setTimeout(() => BrowserEffects.clearDistortion(), 1500);
    }
  },
  {
    id: "Yurei",
    name: "Yurei",
    description: "A ghost bound to the physical plane by a deep grudge, draining the player's energy silently.",
    browserDescription: "Yureis pull resource limits downward. They lock a persistent, stagnant color reduction across the document workspace without resetting.",
    evidence: ["spiritbox"],
    hostility: "Medium",
    speed: 0.11,
    aggression: 0.8,
    minTemp: 4,
    huntDuration: 13,
    onHuntStart: () => {
      BrowserEffects.applyAnalogDistortion(1.0);
      BrowserEffects.hijackTabTitle(". . . . . .");
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      BrowserEffects.applyAnalogDistortion(0.6);
    }
  },
  {
    id: "Leviathan",
    name: "Leviathan",
    description: "A massive, ancient presence pulling the room's energy into an absolute void.",
    browserDescription: "Leviathans choke frame loops entirely. They drop the viewport into long, methodical black screen durations while injecting deep resource warnings into standard outputs.",
    evidence: ["freezing", "emf5"],
    hostility: "Low",
    speed: 0.07,
    aggression: 0.5,
    minTemp: -15,
    huntDuration: 20,
    onHuntStart: () => {
      BrowserEffects.flashScreenGhostly(20000);
      BrowserEffects.hijackTabTitle("■ ■ ■ ■ ■");
    },
    onHuntTick: () => { },
    onPassiveScare: () => {
      BrowserEffects.corruptConsoleLog("SYS_ERR: Ambient resource pool baseline exhausted.");
    }
  }
];