import { state } from './state.js';
import { showDialogue } from './dialogue.js';

export function showWinScreen() {
    document.getElementById('win-screen').classList.remove('hidden');
    state.flags.signalSent = true;
}

const hints = [
    "I should check the bunk. I might have left something there.",
    "The tool locker in the lamp room is locked. I need the key.",
    "The lamp needs a new wick before I can turn the fuel on.",
    "The lamp is lit, but the radio still needs a battery and a cable.",
    "The battery needs to be inserted into the radio, and the cable must connect it to the power.",
    "The radio is powered. Time to send the signal 'AMBER'."
];

export function checkHints() {
    if (state.flags.signalSent) return;
    
    const now = Date.now();
    if (now - state.lastInteractionTime > 45000) {
        let hintIndex = state.progress - 1;
        if (hintIndex >= 0 && hintIndex < hints.length) {
            showDialogue(hints[hintIndex], "THOUGHT");
            state.lastInteractionTime = now; // Reset timer after hint
        }
    }
}
