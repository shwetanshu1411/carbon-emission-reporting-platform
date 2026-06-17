const express = require("express");
const cors = require("cors");

const emissionRoutes =
  require("./routes/emissionRoutes");

const analyticsRoutes =
  require("./routes/analyticsRoutes");

const businessMetricRoutes = require(
  "./routes/businessMetricRoutes"
);

const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Carbon Emissions Platform API Running",
  });
});
app.use(
  "/api/emissions",
  emissionRoutes
);

app.use(
  "/api/analytics",
  analyticsRoutes
);

app.use(
  "/api/business-metrics",
  businessMetricRoutes
);

module.exports = app;