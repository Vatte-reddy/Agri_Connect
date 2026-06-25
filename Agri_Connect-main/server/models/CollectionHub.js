const mongoose = require('mongoose');

const CollectionHubSchema = new mongoose.Schema({
  name: String,
  location: {
    lat: Number,
    lng: Number
  },
  capacity_kg: Number,
  manager_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('CollectionHub', CollectionHubSchema);