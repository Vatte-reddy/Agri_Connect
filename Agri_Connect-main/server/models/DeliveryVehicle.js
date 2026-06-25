const mongoose = require('mongoose');

const DeliveryVehicleSchema = new mongoose.Schema({
  driver_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vehicle_number: String,
  type: { type: String, enum: ['TRUCK', 'TRACTOR', 'BIKE'] },
  capacity_kg: Number
}, { timestamps: true });

module.exports = mongoose.model('DeliveryVehicle', DeliveryVehicleSchema);