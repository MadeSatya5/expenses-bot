const { auth, google } = require("../config/google");

async function addExpense(data) {
  console.log("1. Masuk addExpense");
  const client = await auth.getClient();
  console.log("2. Auth OK");

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });
  console.log("3. Sheets client OK");

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!A:E",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [data],
    },
  });

  console.log("4. Append OK");
}

module.exports = {
  addExpense,
};
