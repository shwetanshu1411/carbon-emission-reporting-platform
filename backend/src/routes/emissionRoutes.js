const express = require("express");

const router = express.Router();

const {
  createEmissionRecord,
  overrideEmissionRecord,
} = require("../controllers/emissionController");

router.post("/", createEmissionRecord);

router.post(
  "/:id/override",
  overrideEmissionRecord
);

module.exports = router;