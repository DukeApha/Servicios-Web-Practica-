// index.js
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(cors());

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Lista de contactos en memoria
let contactos = [];

// GET: lista de contactos
app.get('/contactos', (req, res) => {
  res.json(contactos);
});

// POST: agregar contacto
app.post('/contactos', (req, res) => {
  const { nombre, apellido, telefono } = req.body;

  if (!nombre || !apellido || !telefono) {
    return res.status(400).json({ error: 'Faltan datos del contacto' });
  }

  const nuevo = { nombre, apellido, telefono };
  contactos.push(nuevo);

  res.json({
    mensaje: 'Contacto agregado',
    contacto: nuevo
  });
});

// (OPCIONAL) endpoint para borrar todos los contactos (útil en pruebas)
app.delete('/contactos', (req, res) => {
  contactos = [];
  res.json({ mensaje: 'Contactos borrados' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servicio web corriendo en http://localhost:${PORT}`);
});
