const prisma = require("../../prisma/client");

const createEmissionRecord = async (req, res) => {
  try {
    const {
      activity,
      amount,
      activityDate,
      scope,
    } = req.body;

    const numericAmount =
      parseFloat(amount);

    if (isNaN(numericAmount)) {
      return res.status(400).json({
        message:
          "Amount must be a valid number",
      });
    }

    const factor =
      await prisma.emissionFactor.findFirst({
        where: {
          activity,
          validFrom: {
            lte: new Date(activityDate),
          },
          validTo: {
            gte: new Date(activityDate),
          },
        },
      });

    if (!factor) {
      return res.status(404).json({
        message:
          "No valid emission factor found",
      });
    }

    const calculatedEmission =
      numericAmount *
      factor.factorValue;

    const record =
      await prisma.emissionRecord.create({
        data: {
          activity,
          amount: numericAmount,
          activityDate: new Date(
            activityDate
          ),
          scope,
          calculatedEmission,
          factorId: factor.id,
        },
      });

    res.status(201).json({
      success: true,
      factorUsed:
        factor.factorValue,
      calculatedEmission,
      record,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const overrideEmissionRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { newValue, reason } = req.body;

    const existingRecord =
      await prisma.emissionRecord.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!existingRecord) {
      return res.status(404).json({
        message: "Emission record not found",
      });
    }

    await prisma.auditLog.create({
      data: {
        recordId: existingRecord.id,
        oldValue: existingRecord.calculatedEmission,
        newValue,
        reason,
      },
    });

    const updatedRecord =
      await prisma.emissionRecord.update({
        where: {
          id: Number(id),
        },
        data: {
          calculatedEmission: newValue,
        },
      });

    res.json({
      success: true,
      updatedRecord,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createEmissionRecord,
  overrideEmissionRecord,
};