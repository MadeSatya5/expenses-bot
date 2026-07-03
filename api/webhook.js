// webhook handler
const bot = require("../src/bot");
const { handleMessage } = require("../src/handlers/messageHandler");

module.exports = async (req, res) => {
  try {
    const update = req.body;

    if (!update?.update_id) {
      return res.status(200).send("ignored");
    }

    if (update.message) {
      const { text } = await handleMessage(update.message); // di-await LANGSUNG di sini
      if (text) {
        await bot.sendMessage(update.message.chat.id, text);
      }
    }

    return res.status(200).send("ok");
  } catch (err) {
    console.error("WEBHOOK ERROR:", err);
    return res.status(200).send("ok");
  }
};