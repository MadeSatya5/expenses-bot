require("dotenv").config();

const { TelegramBot } = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN);

async function setWebhook() {
  try {
    const webhookUrl = `${process.env.BASE_URL}/webhook`;

    const info = await bot.getWebhookInfo();

    if (info.url === webhookUrl) {
      console.log("✅ Webhook sudah benar.");
      return;
    }

    await bot.setWebhook(webhookUrl);

    console.log("✅ Webhook berhasil di-update.");
    console.log(`URL: ${webhookUrl}`);
  } catch (error) {
    console.error("❌ Gagal set webhook");
    console.error(error);
  }
}

setWebhook();
