const { getMonthTransactions } = require("./sheetsService");

const formatRupiah = (n) => `Rp${n.toLocaleString("id-ID")}`;

async function buildMonthReport(sheetName) {
  const transactions = await getMonthTransactions(sheetName);

  if (transactions === null) return `Belum ada data untuk ${sheetName}.`;
  if (transactions.length === 0) return `Belum ada transaksi di ${sheetName}.`;

  const keluar = transactions.filter((r) => r[1] === "Keluar");
  const masuk = transactions.filter((r) => r[1] === "Masuk");

  const groups = {};
  keluar.forEach((row) => {
    groups[row[2]] = (groups[row[2]] || 0) + Number(row[3]);
  });

  const totalKeluar = keluar.reduce((sum, r) => sum + Number(r[3]), 0);
  const totalMasuk = masuk.reduce((sum, r) => sum + Number(r[3]), 0);

  const list = Object.entries(groups)
    .sort((a, b) => b[1] - a[1])
    .map(([kat, sum]) => `• ${kat}: ${formatRupiah(sum)}`)
    .join("\n");

  let text = `📊 Pengeluaran Bulan ${sheetName}:\n\n${list || "Belum ada pengeluaran."}\n\n💰 Total Pengeluaran: ${formatRupiah(totalKeluar)}`;
  if (totalMasuk > 0) {
    text += `\n🟢 Pemasukan: ${formatRupiah(totalMasuk)}`;
  }

  return text;
}

module.exports = { buildMonthReport };
