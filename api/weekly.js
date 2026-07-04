const bot = require("../src/bot");
const { getExpenses } = require("../src/services/sheetsService");

module.exports = async (req, res) => {
  try {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(startOfWeek.getDate() - 7);

    const fmt = (d) =>
      d.toLocaleString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short" });
    const header = `📊 Ringkasan ${fmt(startOfWeek)} - ${fmt(now)}`;

    const expenses = await getExpenses(startOfWeek, now);

    const keluar = expenses.filter((r) => r[1] === "Keluar");
    const masuk = expenses.filter((r) => r[1] === "Masuk");

    const totalKeluar = keluar.reduce((sum, r) => sum + Number(r[3]), 0);
    const totalMasuk = masuk.reduce((sum, r) => sum + Number(r[3]), 0);

    const groups = {};
    keluar.forEach((row) => {
      const kategori = row[2];
      const nominal = Number(row[3]);
      groups[kategori] = (groups[kategori] || 0) + nominal;
    });

    const list = Object.entries(groups)
      .sort((a, b) => b[1] - a[1])
      .map(([kat, sum]) => `• ${kat}: Rp${sum.toLocaleString("id-ID")}`)
      .join("\n");

    let text = `${header}\n\n${list}\n\n💰 Total Pengeluaran: Rp${totalKeluar.toLocaleString("id-ID")}`;
    if (totalMasuk > 0) {
      text += `\n🟢 Pemasukan: Rp${totalMasuk.toLocaleString("id-ID")}`;
    }

    await bot.sendMessage(process.env.ADMIN_CHAT_ID, text);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
