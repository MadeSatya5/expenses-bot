const { setBudget } = require("../services/sheetsService");
const { convertShorthand } = require("../utils/parser");

module.exports = {
  command: "setbudget",
  description: "Set limit anggaran bulan ini",
  handler: async (msg) => {
    const args = msg.text.split(" ");
    if (args.length < 2) {
      return {
        text: "Format: /setbudget <nominal>\nContoh: /setbudget 3000000",
      };
    }

    const limit = convertShorthand(args[1]);
    if (isNaN(limit) || limit <= 0) {
      return { text: "Nominal tidak valid." };
    }

    await setBudget(limit);

    const monthYear = new Date().toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      month: "long",
      year: "numeric",
    });

    return {
      text: `✅ Budget ${monthYear} disimpan: Rp${limit.toLocaleString("id-ID")}`,
    };
  },
};
