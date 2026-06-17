const express = require("express");

const router = express.Router();

const {
  createBusinessMetric,
} = require("../controllers/businessMetricController");

router.post(
  "/",
  createBusinessMetric
);

module.exports = router;