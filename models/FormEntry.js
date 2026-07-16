const mongoose = require('mongoose');

const FormEntrySchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    // Campo de ejemplo para demostrar una migración futura:
    // aceptaTerminos: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FormEntry', FormEntrySchema);
