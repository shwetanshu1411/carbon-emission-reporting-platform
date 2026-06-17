const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.emissionFactor.createMany({
   data: [
  // Diesel
  {
    activity: "Diesel",
    unit: "Liters",
    factorValue: 2.68,
    source: "EPA 2023",
    validFrom: new Date("2023-01-01"),
    validTo: new Date("2023-12-31"),
  },
  {
    activity: "Diesel",
    unit: "Liters",
    factorValue: 2.75,
    source: "EPA 2024",
    validFrom: new Date("2024-01-01"),
    validTo: new Date("2024-12-31"),
  },
  {
    activity: "Diesel",
    unit: "Liters",
    factorValue: 2.80,
    source: "EPA 2025",
    validFrom: new Date("2025-01-01"),
    validTo: new Date("2025-12-31"),
  },
  {
    activity: "Diesel",
    unit: "Liters",
    factorValue: 2.85,
    source: "EPA 2026",
    validFrom: new Date("2026-01-01"),
    validTo: new Date("2026-12-31"),
  },

  // Electricity
  {
    activity: "Grid Electricity",
    unit: "kWh",
    factorValue: 0.82,
    source: "Grid 2023",
    validFrom: new Date("2023-01-01"),
    validTo: new Date("2023-12-31"),
  },
  {
    activity: "Grid Electricity",
    unit: "kWh",
    factorValue: 0.85,
    source: "Grid 2024",
    validFrom: new Date("2024-01-01"),
    validTo: new Date("2024-12-31"),
  },
  {
    activity: "Grid Electricity",
    unit: "kWh",
    factorValue: 0.88,
    source: "Grid 2025",
    validFrom: new Date("2025-01-01"),
    validTo: new Date("2025-12-31"),
  },
  {
    activity: "Grid Electricity",
    unit: "kWh",
    factorValue: 0.90,
    source: "Grid 2026",
    validFrom: new Date("2026-01-01"),
    validTo: new Date("2026-12-31"),
  },
],
  });

  await prisma.businessMetric.createMany({
    data: [
      {
        metricName: "Steel Produced",
        value: 50000,
        metricDate: new Date("2024-12-31"),
      },
      {
        metricName: "Steel Produced",
        value: 45000,
        metricDate: new Date("2023-12-31"),
      },
    ],
  });

  console.log("Seed Data Inserted");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });