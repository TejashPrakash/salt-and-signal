import { state, updateProgress } from './state.js';
import { showDialogue, playBeep } from './dialogue.js';
import { addItem, removeItem } from './inventory.js';
import { openTelegraph } from './telegraph.js';

export function handleHotspotClick(hotspotId, sceneId) {
    state.lastInteractionTime = Date.now();
    const item = state.selectedItem;

    if (sceneId === 'keepers_room') {
        if (hotspotId === 'bunk') {
            if (!state.flags.keyCollected) {
                state.flags.keyCollected = true;
                addItem('brass_key');
                showDialogue("Found it. The brass key was tucked under the pillow. This should open the tool locker upstairs.");
                updateProgress();
            } else {
                showDialogue("Just the dusty bunk. I shouldn't dally; the boat will be here soon.");
            }
        } else if (hotspotId === 'window') {
            showDialogue("The gale is picking up. I can barely see the 'Amber Dawn' through the spray.");
        } else if (hotspotId === 'desk') {
            showDialogue("The logbook stops at yesterday. 'Light failing. Battery low. Keeper gone to the lamp.' Strange.");
        }
    }

    if (sceneId === 'lamp_room') {
        if (hotspotId === 'locker') {
            if (item === 'brass_key') {
                state.flags.lockerOpened = true;
                showDialogue("The key turns smoothly. Let's see what's inside...");
                if (!state.flags.wickCollected) {
                    state.flags.wickCollected = true;
                    addItem('spare_wick');
                    showDialogue("A fresh wick. Exactly what the lamp needs.");
                    updateProgress();
                }
            } else if (state.flags.lockerOpened) {
                showDialogue("The locker is empty now. I've taken the only thing that mattered.");
            } else {
                showDialogue("Locked tight. The heavy brass lock requires a specific key.");
            }
        } else if (hotspotId === 'lamp') {
            if (item === 'spare_wick') {
                state.flags.wickInstalled = true;
                removeItem('spare_wick');
                showDialogue("I've threaded the new wick. Now for the fuel.");
            } else if (!state.flags.wickInstalled) {
                showDialogue("The old wick is burnt to a cinder. It won't hold a flame.");
            } else if (state.flags.lampLit) {
                showDialogue("The great lens is brilliant. The beam should cut through the fog now.");
            } else {
                showDialogue("The wick is ready, but the fuel valve is still closed.");
            }
        } else if (hotspotId === 'valve') {
            if (!state.flags.wickInstalled) {
                showDialogue("I can't turn the fuel on yet. It would just soak the lamp housing without a proper wick.");
            } else if (!state.flags.lampLit) {
                state.flags.lampLit = true;
                showDialogue("The fuel flows, and the spark catches. The light lives again!");
                const glow = document.getElementById('lamp-glow');
                if (glow) glow.style.display = 'block';
                updateProgress();
            } else {
                showDialogue("The valve is open. Best to leave it be.");
            }
        }
    }

    if (sceneId === 'signal_room') {
        if (hotspotId === 'cabinet') {
            if (!state.flags.batteryCollected) {
                state.flags.batteryCollected = true;
                addItem('battery');
                showDialogue("The heavy lead battery is stone dead. I'll need to charge it from the lamp's dynamo.");
                updateProgress();
            } else {
                showDialogue("Empty shelves. The previous keeper was meticulous, if nothing else.");
            }
        } else if (hotspotId === 'panel') {
            if (!state.flags.cableCollected) {
                state.flags.cableCollected = true;
                addItem('cable');
                showDialogue("I've taken the heavy patch cable. This can bridge the circuit.");
                updateProgress();
            } else {
                showDialogue("The panel is a maze of wires, but I have the main bridge cable.");
            }
        } else if (hotspotId === 'telegraph') {
            if (!state.flags.lampLit) {
                showDialogue("The radio set is silent. Without the lamp's dynamo running, there's no power down here.");
            } else if (!state.flags.radioConnected) {
                if (item === 'cable') {
                    state.flags.radioConnected = true;
                    removeItem('cable');
                    showDialogue("I've patched the radio into the secondary circuit.");
                } else {
                    showDialogue("Still no power. The cable from the panel needs to be connected to the radio.");
                }
            } else if (!state.flags.radioPowered) {
                if (item === 'battery') {
                    state.flags.radioPowered = true;
                    removeItem('battery');
                    showDialogue("The battery is in place. The tubes are starting to glow. We have power!");
                    document.getElementById('radio-light').setAttribute('fill', '#4caf50');
                    updateProgress();
                } else {
                    showDialogue("Connected, but the battery slot is empty. I need that lead battery.");
                }
            } else {
                openTelegraph();
            }
        }
    }
    
    // Clear selection after use (if it was used)
    if (item && state.selectedItem === item) {
        // Simple heuristic: if we used an item on a hotspot, unselect it
        // Actually, it's better for the player to unselect manually or if it's consumed
    }
}
