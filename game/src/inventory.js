import { state, items } from './state.js';
import { playBeep } from './dialogue.js';

const inventoryEl = document.getElementById('inventory-strip');

export function updateInventoryUI() {
    inventoryEl.innerHTML = '';
    state.inventory.forEach(itemId => {
        const item = items[itemId];
        const itemEl = document.createElement('div');
        itemEl.className = `inventory-item ${state.selectedItem === itemId ? 'selected' : ''}`;
        itemEl.dataset.name = item.name;
        itemEl.innerHTML = `<span>${item.icon}</span>`;
        itemEl.onclick = () => selectItem(itemId);
        inventoryEl.appendChild(itemEl);
    });
}

export function selectItem(itemId) {
    if (state.selectedItem === itemId) {
        state.selectedItem = null;
    } else {
        state.selectedItem = itemId;
        playBeep(660, 0.05);
    }
    updateInventoryUI();
}

export function addItem(itemId) {
    if (!state.inventory.includes(itemId)) {
        state.inventory.push(itemId);
        updateInventoryUI();
        playBeep(880, 0.1);
    }
}

export function removeItem(itemId) {
    state.inventory = state.inventory.filter(id => id !== itemId);
    if (state.selectedItem === itemId) state.selectedItem = null;
    updateInventoryUI();
}
