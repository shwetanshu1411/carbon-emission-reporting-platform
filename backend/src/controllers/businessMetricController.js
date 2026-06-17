const prisma = require("../../prisma/client");

const createBusinessMetric = async (
  req,
  res
) => {
  try {
    const {
      metricName,
      value,
      metricDate,
    } = req.body;

    const metric =
      await prisma.businessMetric.create({
        data: {
          metricName,
          value: Number(value),
          metricDate: new Date(metricDate),
        },
      });

    res.status(201).json({
      success: true,
      metric,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBusinessMetric,
};