const express = require('express');
const router = express.Router();
const FormEntry = require('../models/FormEntry');

// Crear una nueva entrada (esto es lo que dispara el botón "Subir" del formulario)
router.post('/', async (req, res) => {
  try {
    const { nombre, edad } = req.body;
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ error: 'El campo "nombre" es obligatorio' });
    }
    const nuevaEntrada = await FormEntry.create({ nombre, edad });
    res.status(201).json(nuevaEntrada);
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar la entrada', detalle: err.message });
  }
});

// Listar todas las entradas
router.get('/', async (req, res) => {
  try {
    const entradas = await FormEntry.find().sort({ createdAt: -1 });
    res.status(200).json(entradas);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener las entradas', detalle: err.message });
  }
});

module.exports = router;