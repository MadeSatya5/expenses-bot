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

  console.log("Categories:", categories); // Log the categories to the console
  return categories;
}

module.exports = {
  addExpense,
  getExpenses,
  getCategories,
};
