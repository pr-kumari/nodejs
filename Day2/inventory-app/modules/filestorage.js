const fs = require('fs').promises;

const INVENTORY_FILE = './data/inventory.json';

async function saveInventory(inventory) {
    await fs.writeFile(INVENTORY_FILE, JSON.stringify(inventory));
}

async function loadInventory() {
    const data = await fs.readFile(INVENTORY_FILE, 'utf-8');
    return JSON.parse(data);
}

module.exports = {
    saveInventory,
    loadInventory
};