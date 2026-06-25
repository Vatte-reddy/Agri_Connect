const mongoose = require('mongoose');

const AntiGravityLogisticsSchema = new mongoose.Schema({
  drone_id: { type: String, required: true, unique: true },
  payload_capacity: { type: Number, required: true },
  real_time_coordinates: {
    lat: Number,
    lng: Number
  },
  flight_altitude: { type: Number, default: 400 },
  route_path: [{
    lat: Number,
    lng: Number
  }],
  battery_efficiency: { type: Number, max: 100 },
  cargo_weight: Number,
  destination_hub: { type: mongoose.Schema.Types.ObjectId, ref: 'CollectionHub' },
  mission_status: { type: String, enum: ['IDLE', 'EN_ROUTE_PICKUP', 'EN_ROUTE_DELIVERY', 'CHARGING', 'EMERGENCY_LANDING'] }
}, { timestamps: true });

module.exports = mongoose.model('AntiGravityLogistics', AntiGravityLogisticsSchema);