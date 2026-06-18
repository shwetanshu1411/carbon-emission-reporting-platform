const express = require("express");

const router = express.Router();

const {
  getYoYEmissions,
  getEmissionHotspot,
  getEmissionIntensity,
  getMonthlyEmissions,
  getPlantEmissions,
  getQuarterlyEmissions,
} = require("../controllers/analyticsController");

router.get("/yoy", getYoYEmissions);
router.get("/hotspot", getEmissionHotspot);
router.get("/intensity", getEmissionIntensity);
router.get("/monthly", getMonthlyEmissions);
router.get("/plant", getPlantEmissions);
router.get(
  "/quarterly",
  getQuarterlyEmissions
);
module.exports = router;