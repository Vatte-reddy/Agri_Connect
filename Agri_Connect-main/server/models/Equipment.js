const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  owner: { type: String, required: true }, // The user's name
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  phone: { type: String, required: true },
  distance: { type: String, default: "0.0 km away" },
  price: { type: Number, required: true },
  unit: { type: String, required: true },
  rating: { type: Number, default: 5.0 },
  reviews: { type: Number, default: 0 },
  status: { type: String, default: "Available Now" },
  image: { type: String, required: true }, // Base64 string for image
  color: { type: String, default: "from-indigo-500 to-indigo-600" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Equipment", equipmentSchema);
