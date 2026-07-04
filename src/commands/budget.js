const { getBudget, getExpenses } = require("../services/sheetsService");

module.exports = {
  command: "budget",
  description: "Lihat status anggaran",
  handler: async () => {
    const now = new Date();
    const monthYear = now.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      month: "long",
      year: "numeric",
    });
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const limit = await getBudget();
    if (!limit) {
      return {
        text: `Budget untuk ${monthYear} belum di-set.\nGunakan /setbudget <nominal>`,
      };
    }

    const expenses = await getExpenses(startOfMonth, endOfMonth);

    const totalKeluar = expenses
      .filter((r) => r[1] === "Keluar")
      .reduce((sum, r) => sum + Number(r[3]), 0);

    const sisa = limit - totalKeluar;
    const percentage = Math.min((totalKeluar / limit) * 100, 100);
    const filled = Math.round(percentage / 10);
    const bar = "█".repeat(filled) + "░".repeat(10 - filled);

    return {
      text: `🛡️ Budget ${monthYear}: Rp${limit.toLocaleString("id-ID")}\n${bar} ${Math.round(percentage)}%\n\n• Terpakai: Rp${totalKeluar.toLocaleString("id-ID")}\n• Sisa: Rp${sisa.toLocaleString("id-ID")}`,
    };
  },
};
