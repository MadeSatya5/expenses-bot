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

module.exports = {
  auth,
  google,
};
