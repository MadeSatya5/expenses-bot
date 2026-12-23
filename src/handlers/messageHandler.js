const { parseExpense } = require("../utils/parser");
const { validateExpense } = require("../utils/validator");
const { addExpense, updateTotalBudget } = require("../services/sheetsService");
const { MESSAGES } = require("../constants/messages");
const { route } = require("../commands/index");
const { isAuthorized } = require("../utils/auth");

async function handleMessage(msg) {
  if (!isAuthorized(msg)) return { text: null };
  if (!msg.text) return { text: null };

  const cmdResult = await route(msg);
  if (cmdResult) return cmdResult;

  const result = parseExpense(msg.text);

  if (!result.isValid) {
    return { text: MESSAGES.HELP };
  }

  if (validateExpense(result.nominal)) {
    return { text: MESSAGES.INVALID_NOMINAL };
  }

  try {
    await addExpense([
      new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }),
      result.tipe,
      result.kategori,
      result.nominal,
      result.catatan,
    ]);

    if (result.tipe === "Masuk") {
      await updateTotalBudget(result.nominal);
    }

    return { text: MESSAGES.SUCCESS(result.kategori, result.nominal, result.catatan, result.tipe) };
  } catch (err) {
    console.error(err);
    return { text: MESSAGES.ERROR };
  }
}

module.exports = { handleMessage };
