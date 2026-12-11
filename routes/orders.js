const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { client_id, delivery_address, payment_method, items, total_amount } = req.body;
  const products = req.app.locals.products;
  const orders = req.app.locals.orders;

  if (!client_id || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Estructura de pedido inválida. Se requiere client_id e items." });
  }

  for (const item of items) {
    const product = products.find(p => p.id === item.product_id);
    if (!product) return res.status(404).json({ error: `El producto con ID ${item.product_id} no existe.` });
    if (product.stock < item.quantity) {
      return res.status(409).json({ error: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}` });
    }
    product.stock -= item.quantity;
  }

  const newOrder = {
    order_id: 1000 + orders.length + 1,
    client_id,
    delivery_address: delivery_address || "Dirección registrada en perfil",
    payment_method: payment_method || "CONTADO",
    items,
    total_amount,
    status: "Pendiente",
    created_at: new Date().toISOString()
  };

  orders.push(newOrder);
  res.status(201).json({ message: "Pedido registrado y stock actualizado en tiempo real.", order: newOrder });
});

router.get('/user/:clientId', (req, res) => {
  const userOrders = req.app.locals.orders.filter(o => o.client_id === parseInt(req.params.clientId));
  res.status(200).json({
    client_id: parseInt(req.params.clientId),
    total_orders: userOrders.length,
    orders: userOrders
  });
});

module.exports = router;