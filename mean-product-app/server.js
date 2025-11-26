// File: server.js (In the root 'mean-product-app' folder)

const express = require('express');
const cors = require('cors'); 

const app = express();
const port = 3000;

// Middleware: Enable CORS for Angular (usually runs on port 4200)
app.use(cors({
    origin: 'http://localhost:4200' 
}));
app.use(express.json());

// Hardcoded Product Data
const products = [
    { _id: '1', name: 'Angular T-Shirt', price: 25.99, description: 'High-quality cotton, Standalone edition.' },
    { _id: '2', name: 'Express Mug', price: 12.50, description: 'Perfect for late-night coding sessions.' },
    { _id: '3', name: 'MongoDB Sticker Pack', price: 5.00, description: 'Decorate your laptop with MERN/MEAN logos.' },
    { _id: '4', name: 'Node.js Hoodie', price: 45.00, description: 'Stay warm while running your server.' }
];

// API Route to fetch products
app.get('/api/products', (req, res) => {
    console.log('API Hit: Fetching products...');
    res.json(products);
});

// Start Server
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});