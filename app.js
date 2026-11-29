const express = require("express");
const bot = require("./src/bot");
const { handleMessage } = require("./src/handlers/messageHandler");

const app = express();

app.use(express.json());

app.get("/reminder", async (req, res) => {
  const fn = require("./api/reminder");
  await fn(req, res);
});

app.get("/weekly", async (req, res) => {
  const fn = require("./api/weekly");
  await fn(req, res);
});

app.get("/monthly", async (req, res) => {
  const fn = require("./api/monthly");
  await fn(req, res);
});

app.post("/webhook", async (req, res) => {
  try {
    const update = req.body;

    if (update.message) {
      const { text } = await handleMessage(update.message);
      if (text) {
        await bot.sendMessage(update.message.chat.id, text);
      }
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("ERROR:", err);
    res.sendStatus(200);
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Running ${PORT}`);
});