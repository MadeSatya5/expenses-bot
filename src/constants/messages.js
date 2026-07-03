const MESSAGES = {
  HELP: "Format:\nkategori nominal catatan\n\nContoh:\nmakan 25000 ayam geprek",
  INVALID_NOMINAL: "Nominal harus berupa angka.",
  SUCCESS: (kategori, nominal, catatan) =>
    `✅ Berhasil disimpan!\n\nKategori : ${kategori}\nNominal  : Rp${nominal.toLocaleString("id-ID")}\nCatatan  : ${catatan || "-"}`,
  ERROR: "❌ Gagal menyimpan data.",
};

module.exports = { MESSAGES };
