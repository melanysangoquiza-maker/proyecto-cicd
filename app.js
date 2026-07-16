require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const formRoutes = require('./routes/formRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de la API
app.use('/api/entries', formRoutes);

// Ruta de salud (útil para monitoreo en Render)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// Conexión a MongoDB (solo si no estamos en modo test, los tests manejan su propia conexión)
async function connectDB() {
  if (!MONGODB_URI) {
    console.error('ERROR: falta la variable de entorno MONGODB_URI');
    process.exit(1);
  }
  await mongoose.connect(MONGODB_URI);
  console.log('Conectado a MongoDB');
}

// Solo arrancamos el servidor si este archivo se ejecuta directamente (no cuando lo importan los tests)
if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
    })
    .catch((err) => {
      console.error('No se pudo conectar a la base de datos:', err.message);
      process.exit(1);
    });
}

module.exports = app;
