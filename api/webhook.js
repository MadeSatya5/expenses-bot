const bot = require("../src/bot");

module.exports = async (req, res) => {
  try {
    await bot.processUpdate(req.body);

    return res.status(200).send("ok");
  } catch (err) {
    console.error(err);

    return res.status(500).send("Internal Server Error");
  }
};