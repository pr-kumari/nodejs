const { Product , inventory, addProduct, updateProduct } = require('./product');
const { saveInventory, loadInventory } = require('./filestorage');
const { getTotalValue } = require('./billing');

module.exports = {
    Product,
    inventory,
    addProduct,
    updateProduct,
    saveInventory,
    loadInventory,
    getTotalValue
};