const XLSX = require('xlsx');

function getExcelData(path, sheetName) {

    const workbook = XLSX.readFile(path);

    const sheet = workbook.Sheets[sheetName];

    return XLSX.utils.sheet_to_json(sheet);
}

module.exports = {
    getExcelData
};