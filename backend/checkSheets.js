const XLSX = require("xlsx");

const workbook = XLSX.readFile(
  "./GHG Sheet .xlsx"
);

console.log(workbook.SheetNames);