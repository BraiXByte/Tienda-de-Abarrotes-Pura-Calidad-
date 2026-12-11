const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const products = req.app.locals.products;
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
    return res.status(200).json({ total: filtered.length, products: filtered });
  }
  res.status(200).json({ total: products.length, products });
});

router.get('/:id', (req, res) => {
  const product = req.app.locals.products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: "Producto no encontrado en catálogo." });
  res.status(200).json(product);
});

router.post('/', (req, res) => {
  const { id, name, category, unit_price, stock } = req.body;
  if (!name || !category || unit_price === undefined || stock === undefined) {
    return res.status(400).json({ error: "Faltan campos obligatorios (name, category, unit_price, stock)." });
  }

  const newProduct = {
    id: id || Math.floor(100 + Math.random() * 900),
    name,
    category,
    unit_price: parseFloat(unit_price),
    stock: parseInt(stock)
  };

  req.app.locals.products.push(newProduct);
  res.status(201).json({ message: "Producto agregado al catálogo exitosamente.", product: newProduct });
});

router.put('/:id', (req, res) => {
  const products = req.app.locals.products;
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Producto no encontrado para actualizar." });

  const { name, category, unit_price, stock } = req.body;
  products[index] = {
    ...products[index],
    name: name ?? products[index].name,
    category: category ?? products[index].category,
    unit_price: unit_price !== undefined ? parseFloat(unit_price) : products[index].unit_price,
    stock: stock !== undefined ? parseInt(stock) : products[index].stock
  };

  res.status(200).json({ message: "Producto actualizado correctamente.", product: products[index] });
});

router.delete('/:id', (req, res) => {
  const products = req.app.locals.products;
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Producto no encontrado para eliminar." });

  const deleted = products.splice(index, 1);
  res.status(200).json({ message: "Producto eliminado del catálogo.", deleted_product: deleted[0] });
});

module.exports = router;