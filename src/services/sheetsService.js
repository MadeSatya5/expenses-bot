const { auth, google } = require("../config/google");
const { parseDate } = require("../utils/parser");

function getCurrentSheetName() {
  return new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    month: "long",
    year: "numeric",
  });
}

async function getSheetIdByName(name) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });
  const response = await sheets.spreadsheets.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    fields: "sheets.properties",
  });
  const sheet = response.data.sheets.find(
    (s) => s.properties.title === name,
  );
  return sheet ? sheet.properties.sheetId : null;
}

async function ensureSheet(name) {
  const existingId = await getSheetIdByName(name);
  if (existingId) return existingId;

  const templateId = await getSheetIdByName("Template");
  if (!templateId) throw new Error('Sheet "Template" tidak ditemukan.');

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const result = await sheets.spreadsheets.batchUpdate({
    spreadsheetId: process.env.SPREADSHEET_ID,
    requestBody: {
      requests: [
        {
          duplicateSheet: {
            sourceSheetId: templateId,
            newSheetName: name,
          },
        },
      ],
    },
  });

  return result.data.replies[0].duplicateSheet.properties.sheetId;
}

async function addExpense(data) {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!B:F`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [data] },
  });
}

async function getExpenses(start_date, end_date) {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!B:F`,
  });

  return (response.data.values || []).filter((row) => {
    if (!row[0]) return false;
    const tanggal = parseDate(row[0]);
    return tanggal >= start_date && tanggal <= end_date;
  });
}

async function getMonthTransactions(sheetName) {
  // Avoid ensureSheet: querying a past/future month must not create a tab from Template.
  const sheetId = await getSheetIdByName(sheetName);
  if (sheetId === null) return null;

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${sheetName}!B:F`,
  });

  return (response.data.values || []).filter(
    (row) => row[1] === "Keluar" || row[1] === "Masuk",
  );
}

async function getCategories() {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const IS_NOT_CATEGORY = (row) =>
    row[2] === undefined || row[2] === null || row[2] === "Kategori";

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!B:F`,
  });

  return [
    ...new Set(
      (response.data.values || [])
        .filter((row) => !IS_NOT_CATEGORY(row))
        .map((row) => row[2]),
    ),
  ];
}

async function undoLastExpense() {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!B:F`,
  });

  const rows = response.data.values || [];
  if (rows.length <= 1) return null;

  const lastRow = rows[rows.length - 1];

  const sheetId = await getSheetIdByName(name);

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

async function setBudget(limit) {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!H3`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[limit]] },
  });
}

async function updateTotalBudget(amount) {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!H3`,
    valueRenderOption: "UNFORMATTED_VALUE",
  });

  const current = response.data.values?.[0]?.[0]
    ? Number(response.data.values[0][0])
    : 0;

  await sheets.spreadsheets.values.update({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!H3`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[current + amount]] },
  });
}

async function getBudget() {
  const name = getCurrentSheetName();
  await ensureSheet(name);

  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: `${name}!H3`,
    valueRenderOption: "UNFORMATTED_VALUE",
  });

  const rows = response.data.values || [];
  return rows.length > 0 ? Number(rows[0][0]) : null;
}

module.exports = {
  getCurrentSheetName,
  addExpense,
  getExpenses,
  getMonthTransactions,
  getCategories,
  undoLastExpense,
  setBudget,
  getBudget,
  updateTotalBudget,
};
