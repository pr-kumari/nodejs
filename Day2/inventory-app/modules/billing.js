function getTotalValue(inventory) {
    return inventory.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);
}

module.exports = {
    getTotalValue
};