const { getExpenses } = require("../services/sheetsService");

module.exports = {
  command: "avg",
  description: "Rata-rata pengeluaran per kategori",
  handler: async (msg) => {
    const args = msg.text.split(" ").slice(1).filter(Boolean);
    if (args.length === 0) {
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
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const daysPassed = now.getDate();
    const monthName = now.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      month: "long",
      year: "numeric",
    });

    const expenses = await getExpenses(startOfMonth, endOfMonth);

    const matched = [];
    const notFound = [];

    for (const arg of args) {
      const lowerArg = arg.toLowerCase();
      const filtered = expenses.filter(
        (row) => row[2] && row[2].toLowerCase() === lowerArg,
      );
      if (filtered.length === 0) {
        notFound.push(arg);
      } else {
        const total = filtered.reduce((sum, row) => sum + Number(row[3]), 0);
        matched.push({ kategori: filtered[0][2], total, count: filtered.length });
      }
    }

    const lines = [];
    lines.push(`📊 Rata-rata Pengeluaran per Kategori - ${monthName}:\n`);

    for (const m of matched) {
      const avg = m.total / daysPassed;
      lines.push(
        `${m.kategori}:\n💰 Total: Rp${m.total.toLocaleString("id-ID")}\n📈 Rata-rata: Rp${Math.round(avg).toLocaleString("id-ID")}/hari\n`,
      );
    }

    if (matched.length >= 2) {
      const combinedTotal = matched.reduce((sum, m) => sum + m.total, 0);
      const combinedAvg = combinedTotal / daysPassed;
      lines.push(
        `━━━━━━━━━━━━━━━━━━━\n📊 Gabungan:\n💰 Total: Rp${combinedTotal.toLocaleString("id-ID")}\n📈 Rata-rata: Rp${Math.round(combinedAvg).toLocaleString("id-ID")}/hari`,
      );
    }

    if (notFound.length > 0) {
      const list = notFound.map((k) => `"${k}"`).join(", ");
      lines.push(`\n⚠️ Kategori ${list} tidak ditemukan.`);
    }

    return { text: lines.join("\n") };
  },
};
