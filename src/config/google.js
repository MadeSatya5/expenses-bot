const { google } = require("googleapis");

let auth;

if (process.env.GOOGLE_SERVICE_ACCOUNT) {
  // Production
  const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT);

  credentials.private_key = credentials.private_key.replace(/\\n/g, "\n");

  auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
} else {
  // Local
  auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

module.exports = {
  auth,
  google,
};
