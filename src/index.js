const bot = require("./config/telegram");
const { handleMessage } = require("./handlers/messageHandler");

bot.on("message", async (msg) => {
  const { text } = await handleMessage(msg);
  if (text) {
    bot.sendMessage(msg.chat.id, text);
  }
});

console.log("Bot berjalan...");
