const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_pura_calidad_2026';

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Se requiere correo y contraseña en formato JSON." });
  }

  const token = jwt.sign(
    { client_id: 1045, email, role: "cliente_minorista" },
    JWT_SECRET,
    { expiresIn: '4h' }
  );

  res.status(200).json({
    message: "Autenticación exitosa",
    client_id: 1045,
    token
  });
});

module.exports = router;