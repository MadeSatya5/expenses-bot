const { getCurrentSheetName } = require("../services/sheetsService");
const { buildMonthReport } = require("../services/reportService");
const { parseMonthArg } = require("../utils/parser");

const USAGE =
  "Format: /month [nama bulan] [tahun]\nContoh: /month oktober atau /month okt 2025";

module.exports = {
  command: "month",
  description: "Lihat pengeluaran bulanan (/month [bulan] [tahun])",
  handler: async (msg) => {
    const args = msg.text.split(" ").slice(1).filter(Boolean);

    const sheetName = args.length === 0 ? getCurrentSheetName() : parseMonthArg(args);
    if (!sheetName) return { text: USAGE };

    return { text: await buildMonthReport(sheetName) };
  },
};
