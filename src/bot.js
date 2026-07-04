const bot = require("./config/telegram");
const { handleMessage } = require("./handlers/messageHandler");
const { getMenu } = require("./commands/index");

bot.setMyCommands(getMenu());

module.exports = bot;
