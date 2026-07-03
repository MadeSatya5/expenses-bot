const { auth, google } = require("../config/google");

async function addExpense(data) {
  const startTime = Date.now();
  
  try {
    console.log("SPREADSHEET_ID exists:", !!process.env.SPREADSHEET_ID);
    console.log("GOOGLE_CLIENT_EMAIL exists:", !!process.env.GOOGLE_CLIENT_EMAIL);
    console.log("GOOGLE_PRIVATE_KEY exists:", !!process.env.GOOGLE_PRIVATE_KEY);
    console.log("1. Masuk addExpense -", new Date().toISOString());

    const client = await auth.getClient();
    console.log("2. Auth OK -", Date.now() - startTime, "ms");

    const sheets = google.sheets({
      version: "v4",
      auth: client,
    });
    console.log("3. Sheets client OK -", Date.now() - startTime, "ms");

    // HAPUS Promise.race, atau perpanjang jadi 25 detik
    const result = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: "Sheet1!A:E",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [data],
      },
    });

    console.log("4. Append OK -", result.status, "-", Date.now() - startTime, "ms");
    return result.data; // Tambahkan return
  } catch (err) {
    console.error("ERROR at", Date.now() - startTime, "ms:");
    console.error("Error name:", err.name);
    console.error("Error message:", err.message);
    console.error("Error code:", err.code);
    
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Status text:", err.response.statusText);
      console.error("Data:", JSON.stringify(err.response.data, null, 2));
    }
    
    if (err.config) {
      console.error("Config URL:", err.config.url);
      console.error("Config method:", err.config.method);
    }
    
    throw err;
  }
}

module.exports = {
  addExpense,
};