const INTRO = `📖 Cara Penggunaan Bot

Catat pengeluaran:
kategori nominal catatan
Contoh: makan 25000 nasi goreng

Catat pemasukan (prefix +):
+ kategori nominal catatan
Contoh: + gaji 5000k transfer

Support shorthand: 25k, 1.5jt, 25.000

Daftar perintah:\n`;

module.exports = {
  command: "tutorial",
  description: "Cara Penggunaan",
  handler: async () => {
    const { commands } = require("./index");

    const list = Array.from(commands.values())
      .sort((a, b) => a.command.localeCompare(b.command))
      .map((cmd) => `/${cmd.command} — ${cmd.description}`)
      .join("\n");

    return { text: INTRO + list };
  },
};
