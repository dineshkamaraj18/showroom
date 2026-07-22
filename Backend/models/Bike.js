const mongoose = require('mongoose');

const BikeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    showroomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Showroom', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Bike', BikeSchema);

