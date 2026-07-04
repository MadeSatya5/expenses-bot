const fs = require("fs");
const path = require("path");

const commands = new Map();

fs.readdirSync(__dirname).forEach((file) => {
  if (file === "index.js" || !file.endsWith(".js")) return;
  const cmd = require(path.join(__dirname, file));
  commands.set(cmd.command, cmd);
});

function getMenu() {
  return Array.from(commands.values()).map((c) => ({
    command: c.command,
    description: c.description,
  }));
}

async function route(msg) {
  const text = msg.text;
  if (!text || !text.startsWith("/")) return null;

  const cmdName = text.slice(1).split(" ")[0];
  const cmd = commands.get(cmdName);
  if (!cmd) return null;

  return cmd.handler(msg);
}

module.exports = { commands, getMenu, route };
