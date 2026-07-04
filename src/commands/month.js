const { getExpenses } = require("../services/sheetsService");

module.exports = {
  command: "month",
  description: "Lihat pengeluaran bulan ini",
  handler: async () => {
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    const startOfMonth = new Date(thisYear, thisMonth, 1);
    const endOfMonth = new Date(thisYear, thisMonth + 1, 0);

    const expenses = await getExpenses(startOfMonth, endOfMonth);

    if (expenses.length === 0) {
      return { text: "Belum ada pengeluaran bulan ini." };
    }

    const groups = {};
    expenses.forEach((row) => {
      const kategori = row[2];
      const nominal = Number(row[3]);
      groups[kategori] = (groups[kategori] || 0) + nominal;
    });

    const total = Object.values(groups).reduce((a, b) => a + b, 0);

    const list = Object.entries(groups)
      .sort((a, b) => b[1] - a[1])
      .map(([kat, sum]) => `• ${kat}: Rp${sum.toLocaleString("id-ID")}`)
      .join("\n");

    return {
      text: `📊 Pengeluaran Bulan ${new Date().toLocaleString("id-ID", { month: "long", year: "numeric" })}:\n\n${list}\n\n💰 Total: Rp${total.toLocaleString("id-ID")}`,
    };
  },
};
