const MESSAGES = {
  HELP: "Format:\nkategori nominal catatan (pengeluaran)\n+ kategori nominal catatan (pemasukan)\n\nContoh:\nmakan 25000 ayam geprek\n+ gaji 5000k transfer",
  INVALID_NOMINAL: "Nominal harus berupa angka.",
  SUCCESS: (kategori, nominal, catatan, tipe) =>
    `✅ Berhasil disimpan!\n\nTipe     : ${tipe}\nKategori : ${kategori}\nNominal  : Rp${nominal.toLocaleString("id-ID")}\nCatatan  : ${catatan || "-"}`,
  ERROR: "❌ Gagal menyimpan data.",
};

module.exports = { MESSAGES };
