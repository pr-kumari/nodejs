class Product {
    constructor(id, name, price, quantity) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
}

const inventory = [];

function addProduct(product) {
    inventory.push(product);
}

function updateProduct(index, updates) {
    Object.assign(inventory[index], updates);
}

module.exports = {
    Product,
    addProduct,
    updateProduct,
    inventory
};
