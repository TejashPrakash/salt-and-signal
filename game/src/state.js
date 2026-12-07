export const state = {
    currentScene: 'keepers_room',
    inventory: [],
    selectedItem: null,
    flags: {
        lockerOpened: false,
        wickInstalled: false,
        lampLit: false,
        batteryCollected: false,
        cableCollected: false,
        radioConnected: false,
        radioPowered: false,
        signalSent: false,
        keyCollected: false,
        wickCollected: false
    },
    progress: 1,
    lastInteractionTime: Date.now()
};

export const items = {
    brass_key: { id: 'brass_key', name: 'Brass Key', icon: '🔑' },
    spare_wick: { id: 'spare_wick', name: 'Spare Wick', icon: '🕯️' },
    battery: { id: 'battery', name: 'Dead Battery', icon: '🔋' },
    cable: { id: 'cable', name: 'Power Cable', icon: '🔌' }
};

export function updateProgress() {
    let step = 1;
    if (state.flags.keyCollected) step = 2;
    if (state.flags.wickCollected) step = 3;
    if (state.flags.lampLit) step = 4;
    if (state.flags.batteryCollected && state.flags.cableCollected) step = 5;
    if (state.flags.radioPowered) step = 6;
    
    state.progress = step;
    document.getElementById('progress-text').innerText = `step ${step} of 6`;
}
