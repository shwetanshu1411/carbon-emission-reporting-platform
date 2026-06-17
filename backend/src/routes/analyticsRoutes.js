const express = require("express");

const router = express.Router();

const {
  getYoYEmissions,
  getEmissionHotspot,
    getEmissionIntensity,
     getMonthlyEmissions,

} = require("../controllers/analyticsController");

router.get("/yoy", getYoYEmissions);
router.get("/hotspot", getEmissionHotspot);
router.get("/intensity", getEmissionIntensity);
router.get("/monthly", getMonthlyEmissions);

module.exports = router;