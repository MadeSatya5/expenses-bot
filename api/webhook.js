const bot = require("../src/bot");

module.exports = async (req, res) => {
  try {
    const update = req.body;

    if (!update || typeof update !== "object") {
      console.log("EMPTY UPDATE:", update);
      return res.status(200).send("ignored");
    }

    if (!update.update_id) {
      console.log("INVALID UPDATE:", update);
      return res.status(200).send("ignored");
    }

    await bot.processUpdate(update);

    return res.status(200).send("ok");
  } catch (err) {
    console.error("WEBHOOK ERROR:", err);

    return res.status(200).send("ok");
  }
};