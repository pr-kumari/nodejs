const http = require('http');
const { Product, inventory, addProduct, updateProduct, saveInventory, loadInventory, getTotalValue } = require('./modules/index');
const PORT = 3000;


async function handleRequest(req, res) {
    if (req.method === 'POST' && req.url === '/addProduct') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const { id, name, price, quantity } = JSON.parse(body);
            const product = new Product(id, name, price, quantity);
            addProduct(product);
            saveInventory(inventory).then(() => {
                res.writeHead(200, {'Content-Type': 'application/json'});
                res.end(JSON.stringify({ message: 'Product added successfully' }));
            });
        });
    }
}
async function startServer() {
    try {
        const loadedInventory = await loadInventory();
        loadedInventory.forEach(productData => {
            const product = new Product(productData.id, productData.name, productData.price, productData.quantity);
            addProduct(product);
        });
    } catch (error) {
        console.log('No existing inventory found, starting fresh.');
    }
    const server = http.createServer(handleRequest);

    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();