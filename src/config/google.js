const { google } = require("googleapis");

let auth;

if (process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
  // Production
  const privateKey = Buffer.from(
    process.env.GOOGLE_PRIVATE_KEY_B64,
    "base64",
  ).toString("utf8");

  auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
} else {
  // Local
  auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

async function testSheetAccess() {
  try {
    const sheets = google.sheets({ version: "v4", auth });
    const result = await sheets.spreadsheets.get({
      spreadsheetId: process.env.SPREADSHEET_ID,
    });
    console.log("✅ Sheet access OK:", result.data.properties.title);
    return true;
  } catch (err) {
    console.error("❌ Sheet access FAILED:", err.message);
    if (err.response?.data) {
      console.error("Detail:", JSON.stringify(err.response.data, null, 2));
    }
    return false;
  }
}

module.exports = {
  auth,
  google,
  testSheetAccess,
};
