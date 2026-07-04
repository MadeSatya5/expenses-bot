const TUTORIAL = `📖 Cara penggunaan

Kirim pengeluaran dengan format:

kategori nominal catatan

Contoh:
makan 25000 ayam geprek`;

module.exports = {
  command: "tutorial",
  description: "Cara Penggunaan",
  handler: async () => {
    return { text: TUTORIAL };
  },
};
