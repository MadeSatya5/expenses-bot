if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const { TelegramBot } = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN);

async function deleteWebhook() {
  try {
    const result = await bot.deleteWebhook();

    console.log("🗑️ Webhook berhasil dihapus!");
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}

deleteWebhook();