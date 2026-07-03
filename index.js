require("dotenv").config();

const { TelegramBot } = require("node-telegram-bot-api");
const { google } = require("googleapis");

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true,
});

// Auth Google
const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json",
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

async function appendRow(data) {
  const client = await auth.getClient();

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Sheet1!A:E",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [data],
    },
  });
}

bot.on("message", async (msg) => {
  if (!msg.text) return;

  const chatId = msg.chat.id;

  // Format:
  // makan 25000 ayam geprek

  const parts = msg.text.split(" ");

  if (parts.length < 2) {
    return bot.sendMessage(
      chatId,
      "Format:\nkategori nominal catatan\n\nContoh:\nmakan 25000 ayam geprek",
    );
  }

  const kategori = parts[0];
  const nominal = Number(parts[1]);
  const catatan = parts.slice(2).join(" ");

  if (isNaN(nominal)) {
    return bot.sendMessage(chatId, "Nominal harus berupa angka.");
  }

  try {
    await appendRow([
      new Date().toLocaleString("id-ID"),
      "Keluar",
      kategori,
      nominal,
      catatan,
    ]);

    bot.sendMessage(
      chatId,
      `✅ Berhasil disimpan!

Kategori : ${kategori}
Nominal  : Rp${nominal.toLocaleString("id-ID")}
Catatan  : ${catatan || "-"}`,
    );
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, "❌ Gagal menyimpan data.");
  }
});

console.log("Bot berjalan...");
