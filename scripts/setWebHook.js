require("dotenv").config();

const { TelegramBot } = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN);

const isProduction = process.env.NODE_ENV === "production";

const webhookPath = isProduction ? "/api/webhook" : "/webhook";

async function setWebhook() {
  try {
    const webhookUrl = `${process.env.BASE_URL}/${webhookPath}`;

    await bot.setWebhook(webhookUrl);

    console.log("✅ Webhook berhasil di-set!");
    console.log(`URL: ${webhookUrl}`);
  } catch (error) {
    console.error("❌ Gagal set webhook");
    console.error(error);
  }
}

setWebhook();
