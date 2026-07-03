if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const { TelegramBot } = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN);

async function getWebhook() {
  try {
    const info = await bot.getWebhookInfo();

    console.log("===== WEBHOOK INFO =====");
    console.log(info);
  } catch (error) {
    console.error(error);
  }
}

getWebhook();