const prisma = require("../../prisma/client");

const getYoYEmissions = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const previousYear = currentYear - 1;

    const currentYearRecords =
      await prisma.emissionRecord.findMany({
        where: {
          activityDate: {
            gte: new Date(`${currentYear}-01-01`),
            lte: new Date(`${currentYear}-12-31`),
          },
        },
      });

    const previousYearRecords =
      await prisma.emissionRecord.findMany({
        where: {
          activityDate: {
            gte: new Date(`${previousYear}-01-01`),
            lte: new Date(`${previousYear}-12-31`),
          },
        },
      });

    const calculateScopeTotals = (records) => {
      return {
        scope1: records
          .filter((r) => r.scope === "Scope1")
          .reduce((sum, r) => sum + r.calculatedEmission, 0),

        scope2: records
          .filter((r) => r.scope === "Scope2")
          .reduce((sum, r) => sum + r.calculatedEmission, 0),
      };
    };

    res.json({
      [previousYear]: calculateScopeTotals(previousYearRecords),
      [currentYear]: calculateScopeTotals(currentYearRecords),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getEmissionHotspot = async (req, res) => {
  try {
    const records = await prisma.emissionRecord.findMany();

    const hotspotMap = {};

    records.forEach((record) => {
      if (!hotspotMap[record.activity]) {
        hotspotMap[record.activity] = 0;
      }

      hotspotMap[record.activity] += record.calculatedEmission;
    });

    const result = Object.entries(hotspotMap)
  .map(([source, emissions]) => ({
    source,
    emissions,
  }))
  .sort(
    (a, b) =>
      b.emissions - a.emissions
  )
  .slice(0, 10);

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getEmissionIntensity = async (req, res) => {
  try {
    const totalEmissions =
      await prisma.emissionRecord.aggregate({
        _sum: {
          calculatedEmission: true,
        },
      });

    const productionMetric =
      await prisma.businessMetric.findFirst({
        where: {
          metricName: "Steel Produced",
        },
        orderBy: {
          metricDate: "desc",
        },
      });

    if (!productionMetric) {
      return res.status(404).json({
        message: "Production metric not found",
      });
    }

    const total =
      totalEmissions._sum.calculatedEmission || 0;
// Calculate emission intensity using latest production metric
    const intensity =
      total / productionMetric.value;

    res.json({
      totalEmissions: total,
      production: productionMetric.value,
      intensity,
      unit: "kgCO2e per Ton",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getMonthlyEmissions = async (req, res) => {
  try {
    const records = await prisma.emissionRecord.findMany();

    const monthlyData = {};

    records.forEach((record) => {
      const month = new Date(
        record.activityDate
      ).toLocaleString("default", {
        month: "short",
      });

      if (!monthlyData[month]) {
        monthlyData[month] = 0;
      }

      monthlyData[month] +=
        record.calculatedEmission;
    });

    const result = Object.entries(
      monthlyData
    ).map(([month, emissions]) => ({
      month,
      emissions,
    }));

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getPlantEmissions = async (req, res) => {
  try {
    const records =
      await prisma.emissionRecord.findMany();

    const plantMap = {};

    records.forEach((record) => {
      const plant =
        record.location || "Unknown";

      if (!plantMap[plant]) {
        plantMap[plant] = 0;
      }

      plantMap[plant] +=
        record.calculatedEmission;
    });

    const result = Object.entries(
      plantMap
    ).map(([plant, emissions]) => ({
      plant,
      emissions,
    }));

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getQuarterlyEmissions = async (
  req,
  res
) => {
  try {
    const records =
      await prisma.emissionRecord.findMany();

    const quarterMap = {};

    records.forEach((record) => {
      const quarter =
        record.quarter || "Unknown";

      if (!quarterMap[quarter]) {
        quarterMap[quarter] = 0;
      }

      quarterMap[quarter] +=
        record.calculatedEmission;
    });

    const result = Object.entries(
      quarterMap
    ).map(([quarter, emissions]) => ({
      quarter,
      emissions,
    }));

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getYoYEmissions,
  getEmissionHotspot,
  getEmissionIntensity,
  getMonthlyEmissions,
  getPlantEmissions,
  getQuarterlyEmissions,
};