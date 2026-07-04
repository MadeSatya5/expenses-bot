module.exports = {
  command: "export",
  description: "Buka Google Sheet",
  handler: async () => {
    const url = `https://docs.google.com/spreadsheets/d/${process.env.SPREADSHEET_ID}`;
    return { text: `📊 Buka Google Sheet:\n${url}` };
  },
};
