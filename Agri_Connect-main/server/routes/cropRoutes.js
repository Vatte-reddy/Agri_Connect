const express = require("express");
const router = express.Router();
const cropController = require("../controllers/cropController");

router.post("/add", cropController.addCrop);
router.get("/list", cropController.listCrops);
router.get("/farmer/:farmer_id", cropController.myCrops);
router.get("/search", cropController.searchCrops);
router.delete("/:id", cropController.deleteCrop);

module.exports = router;
