# Proposed Features and Command List: Telegram Expenses Bot

This document outlines a concrete list of commands and features designed to enhance the bot's capabilities. 

---

## 📋 Bot Commands & Interactions

Below is the list of proposed Telegram commands and how they will function.

| Command | Format | Expected Output / Action |
| :--- | :--- | :--- |
| **`/today`** | `/today` | Retreives all expenses logged today from the Google Sheet and displays the total daily sum.<br><br>**Example Response:**<br>📅 *Pengeluaran Hari Ini:*<br>• makan: Rp25.000 (ayam geprek)<br>• transpor: Rp15.000 (gojek)<br><br>💰 *Total Hari Ini:* **Rp40.000** |
| **`/total`** | `/total` | Returns total expenses and income recorded in the current calendar month, broken down by category.<br><br>**Example Response:**<br>📊 *Ringkasan Bulan Ini (Juli 2026):*<br>• 🍔 makan: Rp750.000<br>• 🚗 transpor: Rp320.000<br>• 🛍️ belanja: Rp450.000<br><br>🔴 *Total Pengeluaran:* **Rp1.520.000**<br>🟢 *Total Pemasukan:* **Rp5.000.000** |
| **`/undo`** | `/undo` | Removes the most recently added entry from the Google Sheet spreadsheet.<br><br>**Example Response:**<br>↩️ *Transaksi terakhir berhasil dihapus:*<br>`makan - Rp25.000 (ayam geprek)` |
| **`/budget`** | `/budget` | Displays the monthly budget limit, total spent, and remaining allowance with a visual progress bar.<br><br>**Example Response:**<br>🛡️ *Limit Anggaran Bulan Ini:*<br>`[████░░░░░░] 40% terpakai`<br>• Terpakai: Rp1.200.000<br>• Sisa: Rp1.800.000 dari Rp3.000.000 |
| **`/setbudget`** | `/setbudget <nominal>` | Sets or updates the monthly budget limit.<br><br>**Example:** `/setbudget 3000000`<br>**Example Response:**<br>✅ *Limit anggaran bulan ini di-set ke:* **Rp3.000.000** |
| **`/categories`** | `/categories` | Lists all active categories used in your spreadsheet to help users remember valid category inputs. |
| **`/help`** | `/help` | Explains syntax rules, lists all active slash commands, and provides usage examples. |

---

## 🧠 Smart Input & Parsing Enhancements

These improvements run implicitly on regular text messages (without slash commands) sent to the bot:

### 1. Robust Position-Independent Parsing
* **Behavior**: Currently, the syntax is strictly `<Category> <Nominal> <Catatan>`. The parser will be updated using regex to recognize the nominal value regardless of its position.
* **Examples**:
  * `makan 25000 nasi goreng` (Valid)
  * `25000 makan nasi goreng` (Valid)
  * `nasi goreng makan 25000` (Valid, where `makan` is recognized as the category, `25000` as the nominal, and `nasi goreng` as the description).

### 2. Shorthand Number Converter
* **Behavior**: Automatically parse abbreviations and formatting separators to clean integers.
* **Rules**:
  * `k`/`K` $\rightarrow$ Thousands (e.g., `25k` $\rightarrow$ `25000`)
  * `jt`/`JT` $\rightarrow$ Millions (e.g., `1.5jt` $\rightarrow$ `1500000`)
  * Dots/Commas removal (e.g., `25.000` or `1,500,000` $\rightarrow$ cleaned automatically)

### 3. Pemasukan (Income) Detection
* **Behavior**: Allow users to record positive cash inflows using a prefix or keyword.
* **Formats**:
  * Prefixing with `+`: `+ gaji 5000k transfer` $\rightarrow$ Type: `Masuk`, Category: `gaji`, Amount: `5000000`
  * Using keyword: `gaji masuk 5000000` $\rightarrow$ Type: `Masuk`
