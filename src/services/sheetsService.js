const { auth, google } = require("../config/google");
const { parseDate } = require("../utils/parser");

async function addExpense(data) {
  const client = await auth.getClient();

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!B:F",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [data],
    },
  });
}

async function getExpenses(start_date, end_date) {
  const client = await auth.getClient();

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!B:F",
  });

  return (response.data.values || []).filter((row) => {
    if (!row[0]) return false;
    const tanggal = parseDate(row[0]);
    return tanggal >= start_date && tanggal <= end_date;
  });
}

async function getCategories() {
  const IS_NOT_CATEGORY = (row) =>
    row[2] === undefined || row[2] === null || row[2] === "Kategori";

  const client = await auth.getClient();

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!B:F",
  });

  const categories = [
    ...new Set(
      (response.data.values || [])
        .filter((row) => !IS_NOT_CATEGORY(row))
        .map((row) => row[2]),
    ),
  ];

  return categories;
}

async function undoLastExpense() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!B:F",
  });

  const rows = response.data.values || [];
  if (rows.length <= 1) return null;

  const lastRow = rows[rows.length - 1];

  const sheetInfo = await sheets.spreadsheets.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    ranges: ["Sheet1"],
    fields: "sheets.properties.sheetId",
  });
  const sheetId = sheetInfo.data.sheets[0].properties.sheetId;

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: process.env.SPREADSHEET_ID,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rows.length - 1,
              endIndex: rows.length,
            },
          },
        },
      ],
    },
  });

  return lastRow;
}

module.exports = {
  addExpense,
  getExpenses,
  getCategories,
  undoLastExpense,
};
