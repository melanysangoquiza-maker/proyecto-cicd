const mongoose = require('mongoose');

const FormEntrySchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    edad: {
      type: Number,
      required: false,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FormEntry', FormEntrySchema);