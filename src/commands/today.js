const { getExpenses } = require("../services/sheetsService");

module.exports = {
  command: "today",
  description: "Lihat total pengeluaran hari ini",
  handler: async () => {
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );
    const endOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );

    const expenses = await getExpenses(startOfDay, endOfDay);

    if (expenses.length === 0) {
      return { text: "Belum ada pengeluaran hari ini." };
    } else {
      const total = expenses.reduce(
        (sum, expense) => sum + Number(expense[3]),
        0,
      );
      const expenseList = expenses
        .map(
          (expense) =>
            `${expense[2]}: Rp${Number(expense[3]).toLocaleString("id-ID")} (${expense[4]})`,
        )
        .join("\n");
      return {
        text: `🧾 Total Pengeluaran hari ini:\n\n${expenseList}\n\n💰 Total: Rp${total.toLocaleString("id-ID")}`,
      };
    }
  },
};
