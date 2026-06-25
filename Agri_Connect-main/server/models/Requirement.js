const mongoose = require("mongoose");

const requirementSchema = new mongoose.Schema({
  cropName: { type: String, required: true },
  quantity: { type: Number, required: true },
  enterpriseName: { type: String, default: "Enterprise Corp" },
  status: { type: String, default: "OPEN" },
  responses: [
    {
      farmerName: String,
      farmerPhone: String,
      proposedQuantity: Number,
      status: { type: String, default: "PENDING" },
      createdAt: { type: Date, default: Date.now },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Requirement", requirementSchema);
