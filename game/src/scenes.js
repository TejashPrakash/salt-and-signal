import { state } from './state.js';

export const scenes = {
    keepers_room: {
        id: 'keepers_room',
        name: "The Keeper's Room",
        hotspots: [
            { id: 'bunk', label: 'Under the Bunk', x: 180, y: 400, w: 140, h: 70 },
            { id: 'window', label: 'The Storm', x: 520, y: 60, w: 240, h: 260 },
            { id: 'stove', label: 'The Stove', x: 380, y: 400, w: 90, h: 120 },
            { id: 'desk', label: 'The Logbook', x: 880, y: 370, w: 160, h: 80 },
            { id: 'door_lamp', label: 'To the Tower', x: 1140, y: 180, w: 120, h: 360, target: 'lamp_room' }
        ]
    },
    lamp_room: {
        id: 'lamp_room',
        name: "The Lamp Room",
        hotspots: [
            { id: 'locker', label: 'Tool Locker', x: 120, y: 330, w: 140, h: 190 },
            { id: 'lamp', label: 'Great Lamp', x: 560, y: 90, w: 200, h: 330 },
            { id: 'valve', label: 'Fuel Valve', x: 790, y: 350, w: 80, h: 80 },
            { id: 'door_keepers', label: 'Back Down', x: 20, y: 380, w: 120, h: 180, target: 'keepers_room' },
            { id: 'door_signal', label: 'To Signal Room', x: 1150, y: 330, w: 120, h: 210, target: 'signal_room' }
        ]
    },
    signal_room: {
        id: 'signal_room',
        name: "The Signal Room",
        hotspots: [
            { id: 'cabinet', label: 'Battery Cabinet', x: 80, y: 240, w: 180, h: 280 },
            { id: 'panel', label: 'Patch Panel', x: 900, y: 200, w: 230, h: 270 },
            { id: 'telegraph', label: 'Telegraph', x: 500, y: 340, w: 260, h: 160 },
            { id: 'door_lamp_up', label: 'To Lamp Room', x: 20, y: 120, w: 130, h: 210, target: 'lamp_room' }
        ]
    }
};
