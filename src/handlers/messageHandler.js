const { parseExpense } = require("../utils/parser");
const { validateExpense } = require("../utils/validator");
const { addExpense } = require("../services/sheetsService");
const { MESSAGES } = require("../constants/messages");
const { route } = require("../commands/index");

async function handleMessage(msg) {
  if (!msg.text) return { text: null };

  const cmdResult = await route(msg);
  if (cmdResult) return cmdResult;

  const parts = parseExpense(msg.text);

  if (parts.length < 2) {
    return { text: MESSAGES.HELP };
  }

  const [kategori, nominal, catatan] = parts;

  if (validateExpense(nominal)) {
    return { text: MESSAGES.INVALID_NOMINAL };
  }

  try {
    await addExpense([
      new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }),
      "Keluar",
      kategori,
      nominal,
      catatan,
    ]);

    return { text: MESSAGES.SUCCESS(kategori, nominal, catatan) };
  } catch (err) {
    console.error(err);
    return { text: MESSAGES.ERROR };
  }
}

module.exports = { handleMessage };
