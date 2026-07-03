const { parseExpense } = require("../utils/parser");
const { validateExpense } = require("../utils/validator");
const { addExpense } = require("../services/sheetsService");
const { MESSAGES } = require("../constants/messages");

async function handleMessage(msg) {
  if (!msg.text) return { text: null };

  const parts = parseExpense(msg.text);

  if (parts.length < 2) {
    return { text: MESSAGES.HELP };
  }

  const kategori = parts[0];
  const nominal = Number(parts[1]);
  const catatan = parts.slice(2).join(" ");

  if (validateExpense(nominal)) {
    return { text: MESSAGES.INVALID_NOMINAL };
  }

  try {
    await addExpense([
      new Date().toLocaleString("id-ID"),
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
