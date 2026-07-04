const { getExpenses } = require("../services/sheetsService");

module.exports = {
  command: "avg",
  description: "Rata-rata pengeluaran harian",
  handler: async () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const expenses = await getExpenses(startOfMonth, endOfMonth);
    const total = expenses.reduce((sum, row) => sum + Number(row[3]), 0);
    const daysPassed = now.getDate();
    const avg = total / daysPassed;

    return {
      text: `📊 Rata-rata pengeluaran harian bulan ${now.toLocaleString("id-ID", { timeZone: "Asia/Jakarta", month: "long" })}:\n\n💰 Total: Rp${total.toLocaleString("id-ID")}\n📆 Hari: ${daysPassed} hari\n📈 Rata-rata: Rp${Math.round(avg).toLocaleString("id-ID")}/hari`,
    };
  },
};
