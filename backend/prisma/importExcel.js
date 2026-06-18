const XLSX = require("xlsx");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const workbook = XLSX.readFile(
    "./GHG Sheet .xlsx"
  );

  const scope1 =
    XLSX.utils.sheet_to_json(
      workbook.Sheets["Scope 1"]
    );

  const scope2 =
    XLSX.utils.sheet_to_json(
      workbook.Sheets["Scope 2"]
    );

    console.log(scope2[0]);
console.log(scope2[1]);

  const factor =
    await prisma.emissionFactor.findFirst();

  for (const row of scope1) {
    await prisma.emissionRecord.create({
      data: {
        activity:
          row["Material"] || "Unknown",

        amount:
          Number(row["Q1 Quantity"]) || 0,

        activityDate: new Date(),

        scope: "Scope1",

        calculatedEmission:
          Number(
            row["GHG Emission (tCO2)"]
          ) || 0,

        location:
          row["Location (Plant)"] ||
          null,

        quarter:
          row["Year/Timeline"] ||
          null,

        factorId: factor.id,
      },
    });
  }

  for (const row of scope2) {
    await prisma.emissionRecord.create({
      data: {
        activity:
          row["Energy Type"] ||
          "Electricity",

        amount:
          Number(
            row["Energy Consumed"]
          ) || 0,

        activityDate: new Date(),

        scope: "Scope2",

        calculatedEmission:
          Number(
            row[
              "Scope 2 Emissions (tCO₂)"
            ]
          ) || 0,

        location:
          row["Location (Plant)"] ||
          null,

        quarter:
          row["Quarter"] || null,

        factorId: factor.id,
      },
    });
  }

  console.log(
    `Imported ${scope1.length} Scope 1 records`
  );

  console.log(
    `Imported ${scope2.length} Scope 2 records`
  );
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
