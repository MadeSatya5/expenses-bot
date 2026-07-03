const { auth, google } = require("../config/google");

async function addExpense(data) {
  try {
    console.log("1. Masuk addExpense");

    const client = await auth.getClient();
    console.log("2. Auth OK");

    const sheets = google.sheets({
      version: "v4",
      auth: client,
    });
    console.log("3. Sheets client OK");

    // const result = await sheets.spreadsheets.values.append({
    //   spreadsheetId: process.env.SPREADSHEET_ID,
    //   range: "Sheet1!A:E",
    //   valueInputOption: "USER_ENTERED",
    //   requestBody: {
    //     values: [data],
    //   },
    // });

    // console.log("4. Append OK", result.status);
    return { text: "TEST BERHASIL" };
  } catch (err) {
    console.error("GOOGLE API ERROR:");
    console.error(err.message);

    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Data:", JSON.stringify(err.response.data, null, 2));
    }

    throw err;
  }
}

module.exports = {
  addExpense,
};
