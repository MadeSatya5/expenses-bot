const bot = require("./config/telegram");
const { handleMessage } = require("./handlers/messageHandler");

require("./commands/help");

bot.on("message", async (msg) => {
  const { text } = await handleMessage(msg);

  if (text) {
    bot.sendMessage(msg.chat.id, text);
  }
});

bot.setMyCommands([
  {
    command: "help",
    description: "Cara Penggunaan",
  },
]);

module.exports = bot;
