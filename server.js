const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const products = [
  { id: 1, name: 'Wireless Headphones', price: 2999 },
  { id: 2, name: 'Mechanical Keyboard', price: 4499 },
  { id: 3, name: 'Laptop Stand', price: 1299 }
];

app.get('/', (req, res) => {
  res.send(`
    <h1>E-Commerce L1 Store (Azure App Service)</h1>
    <ul>
      ${products.map(p => `<li><strong>${p.name}</strong> - Rs. ${p.price}</li>`).join('')}
    </ul>
    <p>Blob Storage configured: ${process.env.BLOB_CONTAINER_URL ? 'Yes (via Key Vault)' : 'No'}</p>
    <p>SQL Password configured: ${process.env.SQL_ADMIN_PASSWORD ? 'Yes (via Key Vault)' : 'No'}</p>
  `);
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
