const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Base de datos compartida en memoria
app.locals.products = [
  { id: 502, name: "Aceite Vegetal 1L (Caja 12 pzs)", category: "Abarrotes", unit_price: 420.00, stock: 150 },
  { id: 819, name: "Arroz Súper Extra 1kg (Fardo 10 pzs)", category: "Granos y Semillas", unit_price: 185.50, stock: 200 },
  { id: 910, name: "Leche Entera UHT 1L (Caja 12 pzs)", category: "Lácteos", unit_price: 264.00, stock: 95 }
];

app.locals.orders = [
  {
    order_id: 1001,
    client_id: 1045,
    delivery_address: "Av. Insurgentes Norte 1425, Col. Lindavista",
    payment_method: "CREDITO_15_DIAS",
    items: [{ product_id: 502, product_name: "Aceite Vegetal 1L (Caja 12 pzs)", quantity: 5, unit_price: 420.00 }],
    total_amount: 2100.00,
    status: "En Surtido",
    created_at: new Date().toISOString()
  }
];

app.get('/', (req, res) => {
  res.status(200).json({
    service: "API REST Distribuidora de Abarrotes 'Pura Calidad'",
    version: "1.0.0",
    runtime: "Node.js + Express",
    status: "Activo en ambiente productivo"
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`Servidor de Pura Calidad ejecutándose en http://localhost:${PORT}`);
});