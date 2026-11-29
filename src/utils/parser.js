function parseExpense(text) {
  const isIncome = text.startsWith("+");
  const cleanText = isIncome ? text.slice(1).trim() : text;

  const parts = cleanText.split(" ");
  const converted = parts.map((p) => {
    const num = convertShorthand(p);
    return isNaN(num) ? p : num;
  });

  const nominalIdx = converted.findIndex((p) => typeof p === "number");

  if (nominalIdx === -1) return { isValid: false };

  const kategori = converted.slice(0, nominalIdx).join(" ");
  const nominal = converted[nominalIdx];
  const catatan = converted.slice(nominalIdx + 1).join(" ");

  return {
    kategori,
    nominal,
    catatan,
    tipe: isIncome ? "Masuk" : "Keluar",
    isValid: true,
  };
}

/* 
  This function converts shorthand notations for numbers into their full numeric values. For example:
  - "1.5jt" becomes 1500000
  - "25k" becomes 25000
  - "25.000" or "1,500,000" are cleaned of separators and converted to numbers
*/
function convertShorthand(str) {
  // "1.5jt" → 1500000, "25k" → 25000
  if (/^(\d+(?:[.,]\d+)?)\s*(k|jt)$/i.test(str)) {
    const num = parseFloat(str.replace(/,/g, "."));
    return str.toLowerCase().includes("jt") ? num * 1000000 : num * 1000;
  }
  // "25.000" atau "1,500,000" → clean separator
  if (/^[\d.,]+$/.test(str)) {
    return Number(str.replace(/\./g, "").replace(/,/g, ""));
  }
  return Number(str);
}
/*
  This function parses a date string in the format "dd/mm/yyyy hh:mm:ss" or "dd/mm/yyyy" and returns a Date object.
  It handles various separators and formats, including:
  - "25/12/2023 14:30:00"
  - "25/12/2023"
  - "25/12/2023, 14.30.00"
*/
function parseDate(str) {
  if (!str) return null;

  const cleaned = str.replace(",", "").replaceAll(".", ":");
  const [date, time] = cleaned.split(" ");
  const [d, m, y] = date.split("/");

  if (!time) return new Date(y, m - 1, d);

  const [h, min, s] = time.split(":");
  return new Date(y, m - 1, d, h, min, s);
}

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function parseMonthArg(args) {
  const [monthArg, yearArg] = args;
  if (!monthArg) return null;

  const input = monthArg.toLowerCase();
  const month = MONTHS.find((m) => {
    const name = m.toLowerCase();
    return name === input || (input.length >= 3 && name.startsWith(input));
  });
  if (!month) return null;

  if (yearArg !== undefined && !/^\d{4}$/.test(yearArg)) return null;

  const year =
    yearArg ||
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
    });

  return `${month} ${year}`;
}

module.exports = {
  parseExpense,
  parseDate,
  convertShorthand,
  parseMonthArg,
};
