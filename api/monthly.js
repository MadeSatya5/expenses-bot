const bot = require("../src/bot");
const { getCurrentSheetName } = require("../src/services/sheetsService");
const { buildMonthReport } = require("../src/services/reportService");

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// Vercel cron has no "last day of month" syntax, so the cron fires on days 28-31 and this check filters it.
function isLastDayOfMonthInJakarta() {
  const tomorrowInJakarta = new Date(Date.now() + WIB_OFFSET_MS + DAY_MS);
  return tomorrowInJakarta.getUTCDate() === 1;
}

module.exports = async (req, res) => {
  try {
    if (!isLastDayOfMonthInJakarta()) {
      return res.status(200).json({ skipped: true });
    }

    const report = await buildMonthReport(getCurrentSheetName());
    await bot.sendMessage(
      process.env.ADMIN_CHAT_ID,
      `📅 Laporan akhir bulan\n\n${report}`,
    );
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
