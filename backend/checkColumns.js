const XLSX = require("xlsx");

const workbook = XLSX.readFile(
  "./GHG Sheet .xlsx"
);

for (const sheetName of workbook.SheetNames) {
  const sheet =
    workbook.Sheets[sheetName];

  const data =
    XLSX.utils.sheet_to_json(sheet);

  console.log(
    "\n===== " +
      sheetName +
      " ====="
  );

  if (data.length > 0) {
    console.log(
      Object.keys(data[0])
    );
  }
}