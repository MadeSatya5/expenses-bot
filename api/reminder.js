const bot = require("../src/bot");

module.exports = async (req, res) => {
  try {
    await bot.sendMessage(
      process.env.ADMIN_CHAT_ID,
      "⏰ Jangan lupa catat pengeluaran hari ini!",
    );
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
