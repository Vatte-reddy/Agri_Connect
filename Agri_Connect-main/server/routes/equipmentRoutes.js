const express = require("express");
const router = express.Router();
const Equipment = require("../models/Equipment");

// Middleware to authenticate
const authMiddleware = require("../middleware/authMiddleware");

// GET all active equipments
router.get("/", async (req, res) => {
  try {
    const equipments = await Equipment.find().sort({ createdAt: -1 });
    res.json(equipments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new equipment list
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, category, price, unit, image, status } = req.body;
    
    // Fallback values
    const ownerName = req.user.name || "Farmer";
    const phone = req.user.phone || "+91 99999 00000";

    const newEquipment = new Equipment({
      name,
      category,
      owner: ownerName,
      ownerId: req.user.userId,
      phone: phone,
      distance: "0.0 km away", // Fixed default
      price,
      unit,
      status: status || "Available Now",
      image,
    });

    const savedEquipment = await newEquipment.save();
    res.status(201).json(savedEquipment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE equipment
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const equipment = await Equipment.findById(id);

    if (!equipment) {
      return res.status(404).json({ error: "Equipment not found" });
    }

    if (equipment.ownerId.toString() !== req.user.userId.toString()) {
      return res.status(403).json({ error: "Not authorized to delete this equipment" });
    }

    await equipment.deleteOne();
    res.json({ message: "Equipment deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
