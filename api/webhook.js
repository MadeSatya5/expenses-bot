const bot = require("../src/bot");

module.exports = async (req, res) => {
  await bot.processUpdate(req.body);

  res.status(200).send("ok");
};
