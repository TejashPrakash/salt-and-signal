import { state, updateProgress } from './state.js';
import { scenes } from './scenes.js';
import { renderArt } from './art.js';
import { showDialogue, playBeep } from './dialogue.js';
import { updateInventoryUI, selectItem } from './inventory.js';
import { handleHotspotClick } from './interactions.js';
import { checkHints } from './ending.js';

const bgEl = document.getElementById('scene-background');
const hotspotsEl = document.getElementById('scene-hotspots');
const characterEl = document.getElementById('character-layer');
const titleCard = document.getElementById('title-card');
const startBtn = document.getElementById('start-button');

function init() {
    startBtn.onclick = startGame;
    
    // Keyboard support
    window.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '9') {
            const index = parseInt(e.key) - 1;
            const scene = scenes[state.currentScene];
            if (scene.hotspots[index]) {
                handleHotspot(scene.hotspots[index]);
            }
        }
        if (e.key.toLowerCase() === 'i') {
            // Toggle inventory? It's always visible in this design, 
            // but we could implement a toggle if we wanted.
        }
        if (e.key === 'Escape') {
            state.selectedItem = null;
            updateInventoryUI();
        }
    });

    // Start hint timer
    setInterval(checkHints, 1000);
    
    // Rain effect
    createRain();
}

function startGame() {
    titleCard.classList.add('hidden');
    loadScene('keepers_room');
    showDialogue("The storm is raging outside. I need to get the light burning and signal the 'Amber Dawn' before it's too late.");
    playBeep(220, 0.5);
}

export function loadScene(sceneId) {
    state.currentScene = sceneId;
    const scene = scenes[sceneId];
    
    // Render Background
    renderArt(sceneId, bgEl);
    
    // Render Character
    renderArt('keeper', characterEl);
    
    // Render Hotspots
    hotspotsEl.innerHTML = '';
    scene.hotspots.forEach((hs, i) => {
        const hsEl = document.createElement('div');
        hsEl.className = 'hotspot';
        hsEl.style.left = `${hs.x}px`;
        hsEl.style.top = `${hs.y}px`;
        hsEl.style.width = `${hs.w}px`;
        hsEl.style.height = `${hs.h}px`;
        
        const label = document.createElement('div');
        label.className = 'hotspot-label';
        label.innerText = `${i + 1}. ${hs.label}`;
        hsEl.appendChild(label);
        
        hsEl.onclick = () => handleHotspot(hs);
        hotspotsEl.appendChild(hsEl);
    });
    
    updateProgress();
    updateInventoryUI();
}

function handleHotspot(hs) {
    if (hs.target) {
        loadScene(hs.target);
        playBeep(330, 0.1);
    } else {
        handleHotspotClick(hs.id, state.currentScene);
    }
}

function createRain() {
    const viewport = document.getElementById('scene-viewport');
    for (let i = 0; i < 50; i++) {
        const streak = document.createElement('div');
        streak.className = 'rain-streak';
        streak.style.left = `${Math.random() * 100}%`;
        streak.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
        streak.style.animationDelay = `${Math.random() * 2}s`;
        viewport.appendChild(streak);
    }
}

init();
