import * as THREE from 'three';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect.js';
import Ghost from './Objects/EntityObjects/Ghost.js';
import BrowserEffects from './Objects/Game-EffectObjects/BrowserEffects.js';
import Flashlight from './Objects/ToolsObjects/Flashlight.js';
import Thermometer from './Objects/ToolsObjects/Thermometer.js';
import Crucifix from './Objects/ToolsObjects/Crucifix.js';
import SpiritBox from './Objects/ToolsObjects/SpiritBox.js';
import EMFReader from './Objects/ToolsObjects/EMFReader.js';
import Ambience from './Audios/Ambience.mp3'

import InputManager from "./Objects/Game-Logic-Objects/InputManager.js";
import Player from "./Objects/EntityObjects/Player.js";
import GameObject from './Objects/Game-Logic-Objects/GameModel.js';
import Hotbar from './Objects/Game-Logic-Objects/Hotbar.js';
import Journal from './Objects/Game-Logic-Objects/Journal.js';


import GhostWhisper from './Audios/GhostWhisper.mp3';
const ghostWhisperSound = new Audio(GhostWhisper);

const canvas = document.getElementById('bg');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ambience = new Audio(Ambience)
ambience.loop = true


const uiOverlay = document.createElement('div');
uiOverlay.id = 'game-ui-screen';
uiOverlay.style = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); color:red; display:flex; flex-direction:column; justify-content:center; align-items:center; font-family:sans-serif; z-index:999;';
document.body.appendChild(uiOverlay);

const input = new InputManager();
const hotbar = new Hotbar();
const scene = new THREE.Scene();

const gameClock = new THREE.Clock();
let huntCheckTimer = 0;


const GameState = {
  START: "START",
  PLAYING: "PLAYING",
  GAMEOVER: "GAMEOVER",
  VICTORY: "VICTORY"
};
let currentGameState = GameState.START;


const journal = new Journal((playerGuess) => {
  if (playerGuess === spookyGhost.type) {
    changeState(GameState.VICTORY);
  } else {
    playerKilled();
  }
});

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
scene.add(camera);

const player = new Player(camera, input, hotbar, journal);
const renderer = new THREE.WebGLRenderer({ canvas: canvas });


const effect = new AsciiEffect(
  renderer,
  ' .,:-=+*#%@',
  { invert: true }
);
effect.setSize(window.innerWidth, window.innerHeight);

effect.domElement.style.position = 'absolute';
effect.domElement.style.top = '0';
effect.domElement.style.left = '0';
effect.domElement.style.color = 'white';
effect.domElement.style.backgroundColor = 'black';

document.body.appendChild(effect.domElement);
canvas.style.display = 'none';


const spookyGhost = new Ghost({ scene: scene, player: player });

const houseColliders = [];

const hauntedHouseObject = new GameObject(scene, '/hauntedhouse/hauntedhouse.gltf');
hauntedHouseObject.load({
  position: { x: 0, y: -5, z: 0 },
  scale: { x: 3, y: 3, z: 3 },
  rotation: { x: 0, y: Math.PI, z: 0 }
});

const colliderInterval = setInterval(() => {
  if (!hauntedHouseObject.model) return;

  hauntedHouseObject.model.updateMatrixWorld(true);
  hauntedHouseObject.model.traverse((child) => {
    if (!child.isMesh) return;
    const box = new THREE.Box3();
    box.setFromObject(child);
    houseColliders.push(box);
  });

  player.colliders = houseColliders;
  console.log("Loaded", houseColliders.length, "house colliders");
  clearInterval(colliderInterval);
}, 100);

const EMFReaderObject = new GameObject(scene, '/emf_reader/scene.gltf');
EMFReaderObject.load({
  position: { x: 0.75, y: -0.65, z: -1 },
  scale: { x: .3, y: 0.3, z: .3 },
  rotation: { x: Math.PI / 2, y: 0, z: 0 },
  parent: camera
});
const emfReader = new EMFReader(scene, camera, EMFReaderObject, spookyGhost);

const spiritBoxObject = new GameObject(scene, '/spiritBox/spiritbox.gltf');
spiritBoxObject.load({
  position: { x: 0.75, y: -0.75, z: -1 },
  scale: { x: .15, y: 0.15, z: .15 },
  rotation: { x: 0, y: Math.PI / 2, z: 0 },
  parent: camera
});

const spiritBox = new SpiritBox(scene, camera, spiritBoxObject, spookyGhost);

const crucifixObject = new GameObject(scene, '/crucifix/crucifix/crucifix.gltf');
crucifixObject.load({
  position: { x: 0.75, y: -0.75, z: -1 },
  scale: { x: .25, y: 0.25, z: .25 },
  rotation: { x: 0, y: Math.PI / 2, z: 0 },
  parent: camera
});
const crucifix = new Crucifix(scene, camera, crucifixObject);

const thermometerObject = new GameObject(scene, '/tempModel/tempModel/temperature.gltf');
thermometerObject.load({
  position: { x: 0.75, y: -1, z: -1 },
  scale: { x: .5, y: .5, z: .5 },
  rotation: { x: 0, y: Math.PI, z: 0 },
  parent: camera
});
const thermometer = new Thermometer(scene, camera, thermometerObject, spookyGhost);

const flashlightObject = new GameObject(scene, '/flashlight/scene.gltf');
flashlightObject.load({
  position: { x: 1, y: -1, z: 0 },
  scale: { x: 0.05, y: 0.05, z: 0.05 },
  rotation: { x: 0, y: Math.PI, z: 0 },
  parent: camera
});
const flashlight = new Flashlight(scene, camera, flashlightObject);

hotbar.addItem(flashlight, 0);
hotbar.addItem(thermometer, 1);
hotbar.addItem(crucifix, 2);
hotbar.addItem(spiritBox, 3);
hotbar.addItem(emfReader, 4);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x111111, side: THREE.DoubleSide })
);
floor.rotation.x = Math.PI / 2;
floor.position.y = -5;
scene.add(floor);

scene.add(new THREE.AmbientLight(0xffffff, 0.15));

const originalLog = console.log;

console.log = function (...args) {
  originalLog.apply(console, args);

  const messageStr = args.join(" ").toLowerCase();


  if (
    messageStr.includes("...I see you...")||
    messageStr.includes("loaded") ||
    messageStr.includes("err:") ||
    messageStr.includes("sys_")
  ) {
    return;
  }
  if (!spiritBox || !spiritBox.isEquipped) {
    return;
  }

  if (
    !spookyGhost ||
    !spookyGhost.currentGhostProfile ||
    !spookyGhost.currentGhostProfile.evidence.includes("spiritbox")
  ) {
    return;
  }

 
  const ghostPos = spookyGhost.model?.position;

  if (ghostPos) {
    const distance = camera.position.distanceTo(ghostPos);

    if (distance > 35) {
      setTimeout(() => {
        originalLog("[Spirit Box]: ...static...");
      }, 300);

      return;
    }
  }

  const questions = [
    "where are you",
    "are you here",
    "give us a sign",
    "how old are you",
    "what do you want",
    "are you friendly",
    "can you hear me",
    "who are you",
    "are you alone",
    "what is your name"
  ];

  const askedQuestion = questions.some(question =>
    messageStr.includes(question)
  );

  if (!askedQuestion) {
    return;
  }

  const responseChance = 0.7;

  if (Math.random() > responseChance) {
    setTimeout(() => {
      originalLog("[Spirit Box]: ...");
    }, 500);

    return;
  }

  setTimeout(() => {
    ghostWhisperSound.play();
    originalLog(
      `[Spirit Box]: ${spiritBox.getRandomMessage()}`
    );
  }, 700);
};

function changeState(newState) {
  currentGameState = newState;

  if (
    newState === GameState.START ||
    newState === GameState.GAMEOVER ||
    newState === GameState.VICTORY
  ) {
    try {
      BrowserEffects.stopTabPanicFlashing();
      BrowserEffects.clearDistortion();
      BrowserEffects.resetTabTitle();
    } catch (e) {
      console.warn("BrowserEffects cleanup deferred:", e);
    }
  }

  if (newState === GameState.START) {
    input.enabled = false;

    uiOverlay.style.display = "flex";
    uiOverlay.style.background = "black";
    uiOverlay.style.color = "white";
    uiOverlay.style.fontFamily = "monospace";

    uiOverlay.innerHTML = `
<pre style="
color:white;
font-family:monospace;
font-size:16px;
text-align:center;
line-height:1.4;
margin-bottom:20px;
">

+--------------------------------------+
|                                      |
|      10 NIGHTS AT MR. PARK'S         |
|                                      |
+--------------------------------------+

MISSION OBJECTIVES

[1] FIND EVIDENCE
[2] IDENTIFY GHOST
[3] SURVIVE

WARNING:
PARANORMAL ACTIVITY DETECTED

</pre>

<button id="start-btn"
style="
background:black;
color:white;
border:1px solid white;
padding:10px 20px;
font-family:monospace;
cursor:pointer;
">
> ENTER HOUSE
</button>

<button id="how-to-play-btn"
style="
background:black;
color:white;
border:1px solid white;
padding:10px 20px;
font-family:monospace;
cursor:pointer;
margin-top:10px;
">
> HOW TO PLAY
</button>
`;

    document.getElementById("start-btn").onclick = () =>
      changeState(GameState.PLAYING);
    document.getElementById("how-to-play-btn").onclick = showHowToPlay;
  }

  else if (newState === GameState.PLAYING) {
    console.clear();
    ambience.play();
    input.enabled = true;
    uiOverlay.style.display = "none";

    player.reset();
    journal.resetJournalForm();
    spookyGhost.initializeRandomGhost();

    gameClock.getDelta();
    huntCheckTimer = 0;
  }

  else if (newState === GameState.GAMEOVER) {
    input.enabled = false;

    uiOverlay.style.display = "flex";
    uiOverlay.style.background = "black";

    uiOverlay.innerHTML = `
<pre style="
color:white;
font-family:monospace;
font-size:16px;
text-align:center;
line-height:1.4;
margin-bottom:20px;
">

########################################
#                                      #
#              YOU FAILED              #
#                                      #
########################################

IDENTIFIED GHOST:
${spookyGhost.type}

MISSION STATUS:
FAILED

</pre>

<button id="restart-btn"
style="
background:black;
color:white;
border:1px solid white;
padding:10px 20px;
font-family:monospace;
cursor:pointer;
">
> RETRY
</button>
`;

    document.getElementById("restart-btn").onclick = () =>
      changeState(GameState.START);
  }

  else if (newState === GameState.VICTORY) {
    input.enabled = false;

    uiOverlay.style.display = "flex";
    uiOverlay.style.background = "black";

    uiOverlay.innerHTML = `
<pre style="
color:white;
font-family:monospace;
font-size:16px;
text-align:center;
line-height:1.4;
margin-bottom:20px;
">

========================================
      CONTRACT COMPLETE
========================================

TARGET IDENTIFIED

ENTITY:
${spookyGhost.type}

STATUS:
SUCCESS

PAYMENT: $100000

========================================

</pre>

<button id="win-btn"
style="
background:black;
color:white;
border:1px solid white;
padding:10px 20px;
font-family:monospace;
cursor:pointer;
">
> RETURN TO HQ
</button>
`;

    document.getElementById("win-btn").onclick = () =>
      changeState(GameState.START);
  }
}

function showHowToPlay() {
  input.enabled = false;
  uiOverlay.innerHTML = `
    <section class="how-to-page" aria-labelledby="how-to-title">
      <h1 id="how-to-title">HOW TO PLAY</h1>
      <p class="how-to-intro">Explore the house, gather evidence, and identify the ghost before it gets you.</p>

      <div class="how-to-section">
        <h2>CONTROLS</h2>
        <ul class="how-to-controls">
          <li><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd><span>Move</span></li>
          <li><kbd>1</kbd>–<kbd>5</kbd><span>Select a tool</span></li>
          <li><kbd>E</kbd><span>Toggle your selected tool</span></li>
          <li><kbd>J</kbd><span>Open or close your journal</span></li>
          <li><kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd><span>Look around</span></li>
        </ul>
      </div>

      <div class="how-to-section">
        <h2>TOOLS</h2>
        <div class="how-to-tools">
          <article class="how-to-tool">
            <h3>FLASHLIGHT</h3>
            <p>See in the dark. Use it while other tools are equipped.</p>
          </article>
          <article class="how-to-tool">
            <h3>THERMOMETER</h3>
            <p>Check the temperature in different areas of the house.</p>
          </article>
          <article class="how-to-tool">
            <h3>CRUCIFIX</h3>
            <p>Can stop a hunt if you are within range of the ghost. Once a hunt has started, it will not stop the ghost.</p>
          </article>
          <article class="how-to-tool">
            <h3>SPIRIT BOX</h3>
            <p>Try asking the ghost questions with <code>console.log("are you here")</code>. Only ghosts that communicate through spirit boxes will respond.</p>
          </article>
          <article class="how-to-tool">
            <h3>EMF READER</h3>
            <p>Detect supernatural activity through electromagnetic fields and use the readings as clues about the ghost.</p>
          </article>
        </div>
      </div>

      <button id="back-to-menu-btn" class="how-to-button">&gt; BACK TO MENU</button>
    </section>
  `;
  document.getElementById("back-to-menu-btn").onclick = () =>
    changeState(GameState.START);
}

function playerKilled() {
  if (journal.isOpen) {
    journal.toggle();
  }
  spookyGhost.disappear();
  changeState(GameState.GAMEOVER);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  effect.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);

  const delta = gameClock.getDelta();


  if (currentGameState === GameState.PLAYING) {
    player.isActive = true;
    player.update();

    const isCrucifixDefending = crucifix.isHeldOut;
    spookyGhost.update(delta, isCrucifixDefending, playerKilled);

    if (spookyGhost.hunting) {
      if (Math.random() < 0.05) {
        BrowserEffects.whisper("...I see you...");
      }
    }
  } else {
    player.isActive = false;
  }

  effect.render(scene, camera);
}


changeState(GameState.START);
animate();