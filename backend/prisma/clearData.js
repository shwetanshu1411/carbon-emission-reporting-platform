const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.emissionRecord.deleteMany();

  console.log("Emission data cleared");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });