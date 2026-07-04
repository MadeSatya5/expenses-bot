const bot = require("../config/telegram");

bot.onText(/^\/help$/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `📖 Cara penggunaan

Kirim pengeluaran dengan format:

kategori nominal catatan

Contoh:
makan 25000 ayam geprek`,
  );
});
