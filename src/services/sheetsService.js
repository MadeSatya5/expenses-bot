const { auth, google } = require("../config/google");

// addExpense.js - dengan log setiap step
async function addExpense(data) {
  console.log('🔹 STEP 1: addExpense called');
  console.log('🔹 Data:', JSON.stringify(data));
  
  try {
    console.log('🔹 STEP 2: Creating auth client...');
    const client = await auth.getClient();
    console.log('🔹 STEP 3: Auth client created');
    
    console.log('🔹 STEP 4: Creating sheets client...');
    const sheets = google.sheets({ version: "v4", auth: client });
    console.log('🔹 STEP 5: Sheets client created');
    
    console.log('🔹 STEP 6: Preparing append request...');
    const values = Array.isArray(data[0]) ? data : [data];
    
    console.log('🔹 STEP 7: Sending append request...');
    const result = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: "Sheet1!A:E",
      valueInputOption: "USER_ENTERED",
      requestBody: { values: values },
    });
    
    console.log('🔹 STEP 8: Append successful!');
    return result.data;
  } catch (err) {
    console.log('🔹 STEP ERROR:', err.message);
    throw err;
  }
}

module.exports = {
  addExpense,
};