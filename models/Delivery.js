const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  food: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Delivery', deliverySchema);
