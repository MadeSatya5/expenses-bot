
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const TelegramBot = require("node-telegram-bot-api").default;

const bot = new TelegramBot(process.env.BOT_TOKEN);

async function setWebhook() {
  try {
    const webhookUrl = `${process.env.BASE_URL}/webhook`;

    console.log("Target webhook:", webhookUrl);

    const info = await bot.getWebhookInfo();
    console.log("Current webhook:", info.url);

    if (info.url === webhookUrl) {
      console.log("✅ Webhook sudah benar.");
      return;
    }

    const result = await bot.setWebhook(webhookUrl);

    console.log("Telegram response:", result);

    const updated = await bot.getWebhookInfo();
    console.log("Updated webhook:", updated.url);

    console.log("✅ Webhook berhasil di-update.");
  } catch (error) {
    console.error("❌ Gagal set webhook");
    console.error(error.response?.body || error);
  }
}

setWebhook();