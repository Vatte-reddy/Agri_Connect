const Requirement = require("../models/Requirement");

exports.createRequirement = async (req, res) => {
  try {
    const { cropName, quantity, enterpriseName } = req.body;
    const newReq = await Requirement.create({
      cropName,
      quantity,
      enterpriseName,
    });
    res.status(201).json(newReq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRequirements = async (req, res) => {
  try {
    const requirements = await Requirement.find({ status: "OPEN" }).sort({
      createdAt: -1,
    });
    res.status(200).json(requirements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addResponse = async (req, res) => {
  try {
    const { id } = req.params;
    const { farmerName, farmerPhone, proposedQuantity } = req.body;

    const requirement = await Requirement.findById(id);
    if (!requirement) {
      return res.status(404).json({ message: "Requirement not found" });
    }

    requirement.responses.push({ farmerName, farmerPhone, proposedQuantity });
    await requirement.save();

    res.status(200).json(requirement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveResponse = async (req, res) => {
  try {
    const { id, responseId } = req.params;

    const requirement = await Requirement.findById(id);
    if (!requirement) {
      return res.status(404).json({ message: "Requirement not found" });
    }

    const response = requirement.responses.id(responseId);
    if (!response) {
      return res.status(404).json({ message: "Response not found" });
    }

    response.status = "APPROVED";
    await requirement.save();

    res.status(200).json(requirement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
