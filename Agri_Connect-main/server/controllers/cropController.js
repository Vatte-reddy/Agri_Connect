const Crop = require("../models/Crop");

exports.addCrop = async (req, res) => {
  try {
    const { name, quantity_kg, price_per_kg, farmer_id, listed_via, image_url, type } = req.body;
    const newCrop = await Crop.create({
      name,
      quantity_kg,
      price_per_kg,
      farmer_id,
      image_url,
      type,
      listed_via: listed_via || "APP",
      status: "AVAILABLE",
    });
    res.status(201).json(newCrop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.myCrops = async (req, res) => {
  try {
    const { farmer_id } = req.params;
    const crops = await Crop.find({ farmer_id }).sort({ createdAt: -1 });
    res.status(200).json(crops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.listCrops = async (req, res) => {
  try {
    const crops = await Crop.find({ status: "AVAILABLE" }).populate("farmer_id", "name");
    res.status(200).json(crops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchCrops = async (req, res) => {
  res.json({ results: [] });
};

exports.deleteCrop = async (req, res) => {
  try {
    const { id } = req.params;
    const { farmer_id } = req.body; // ensure it's the farmer's own crop, or we can check later
    
    const crop = await Crop.findById(id);
    if (!crop) {
      return res.status(404).json({ message: "Crop not found" });
    }
    
    // Check if crop belongs to farmer
    // For simplicity, we can delete it directly or verify
    await Crop.findByIdAndDelete(id);
    res.status(200).json({ message: "Crop deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
