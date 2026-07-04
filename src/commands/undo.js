const { undoLastExpense } = require("../services/sheetsService");

module.exports = {
  command: "undo",
  description: "Hapus transaksi terakhir",
  handler: async () => {
    const lastRow = await undoLastExpense();

    if (!lastRow) return { text: "Tidak ada transaksi untuk di-undo." };

    const kategori = lastRow[2];
    const nominal = Number(lastRow[3]);
    const catatan = lastRow[4] || "-";

    return {
      text: `↩️ Transaksi terakhir berhasil dihapus:\n${kategori} - Rp${nominal.toLocaleString("id-ID")} (${catatan})`,
    };
  },
};
