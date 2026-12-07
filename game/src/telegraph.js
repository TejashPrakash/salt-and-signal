import { state } from './state.js';
import { playBeep } from './dialogue.js';
import { showWinScreen } from './ending.js';

const telegraphUI = document.getElementById('telegraph-ui');
const display = document.getElementById('telegraph-display');
const keyBtn = document.getElementById('telegraph-key');
const closeBtn = document.getElementById('close-telegraph');

let currentInput = "";
const targetWord = "AMBER";

export function openTelegraph() {
    telegraphUI.classList.remove('hidden');
    currentInput = "";
    updateDisplay();
}

export function closeTelegraph() {
    telegraphUI.classList.add('hidden');
}

function updateDisplay() {
    display.innerText = currentInput || "_";
}

keyBtn.onmousedown = () => {
    playBeep(800, 0.2, 'square');
};

keyBtn.onclick = () => {
    if (currentInput.length < targetWord.length) {
        currentInput += targetWord[currentInput.length];
        updateDisplay();
        playBeep(800, 0.1, 'square');
        
        if (currentInput === targetWord) {
            setTimeout(() => {
                closeTelegraph();
                showWinScreen();
            }, 500);
        }
    }
};

closeBtn.onclick = closeTelegraph;
