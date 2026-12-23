# Telegram Expenses Bot

A Telegram bot built with Node.js and Express that parses expense messages and logs them directly to a Google Sheet using the Google Sheets API. Supports local development via ngrok webhooks and is structured for serverless deployment on Vercel.

---

## 1. Tutorial: Getting Started (Local Setup)

Follow this step-by-step guide to run a local instance of the bot for testing and contribution.

### Prerequisites

- **Node.js** (v18 or higher) and **npm** installed.
- A **Telegram Bot Token** generated from [@BotFather](https://t.me/BotFather).
- A **Google Cloud Project** with the **Google Sheets API** enabled.
- A **Google Service Account JSON key** (save it as `credentials.json` in the project root directory).
- A **Google Spreadsheet** created and shared with the service account email (with **Editor** permissions).
- **ngrok** CLI installed for exposing the local webhook.

### Step 1: Clone and Install Dependencies

```bash
git clone https://github.com/MadeSatya5/expenses-bot.git
cd expenses-bot
npm install
```

### Step 2: Configure Google Sheet Integration

1. Create a new Google Spreadsheet.
2. Copy the spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`.
3. Share the spreadsheet with the `client_email` found in your `credentials.json` (grant **Editor** permissions).
4. Place your `credentials.json` file in the project root directory.

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
BOT_TOKEN=your_telegram_bot_token
SPREADSHEET_ID=your_google_spreadsheet_id
BASE_URL=
```

### Step 4: Expose Local Server with ngrok

```bash
ngrok http 3000
```

Copy the forwarding HTTPS URL (e.g., `https://xxxx-xxxx.ngrok-free.dev`). Update `BASE_URL` in `.env` with that URL.

### Step 5: Start the Dev Server

```bash
npm run dev
```

The server starts on port 3000 with hot reloading via nodemon.

### Step 6: Register the Webhook

In another terminal:

```bash
npm run webhook
```

You should see: `✅ Webhook berhasil di-update.`

### Step 7: Verify Bot Functionality

Open your Telegram Bot and send a message:

```
makan 25000 nasi goreng
```

The bot replies with a confirmation and appends the expense to your Google Sheet.

---

## 2. How-to Guides

### How to Check Webhook Status

```bash
npm run get-webhook
```

This queries the current Telegram webhook registration details.

### How to Remove the Active Webhook

```bash
node scripts/deleteWebHook.js
```

Use this to stop receiving updates or reset your bot setup.

### How to Test Google Sheets Credentials

1. Start the dev server: `npm run dev`
2. Open `http://localhost:3000/test-sheets` in your browser.
3. Check the terminal output to confirm spreadsheet access.

### How to Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Configure the following **Environment Variables** in the Vercel dashboard:

   | Variable | Value |
   |---|---|
   | `BOT_TOKEN` | Your Telegram bot token |
   | `SPREADSHEET_ID` | Your Google Spreadsheet ID |
   | `GOOGLE_CLIENT_EMAIL` | Service account client email |
   | `GOOGLE_PRIVATE_KEY_B64` | Base64-encoded service account JSON |
   | `ADMIN_CHAT_ID` | Your Telegram chat ID (for reminders) |
   | `ALLOWED_USER_IDS` | Comma-separated Telegram user IDs allowed to use the bot (defaults to `ADMIN_CHAT_ID`) |

4. Deploy. Vercel automatically detects the serverless functions in `api/`.

### How to Generate the Base64 Private Key for Vercel

On Windows (PowerShell):
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$pwd\credentials.json"))
```

On macOS/Linux:
```bash
base64 -i credentials.json
```

### How to Set Up Scheduled Reminders

Vercel Cron Jobs are configured in `vercel.json`. Two reminders are available out of the box:

| Schedule (UTC) | Endpoint | Description |
|---|---|---|
| Daily at 14:00 | `/reminder` | Sends "jangan lupa catat" notification |
| Weekly on Sunday 22:00 | `/weekly` | Sends categorized weekly expense summary |

No additional setup is needed after deployment — Vercel manages the cron schedule automatically.

### How to Use Shorthand Amounts

The parser supports shorthand notation for faster input:

| Input | Parsed As |
|---|---|
| `25k` | 25000 |
| `1.5jt` | 1500000 |
| `25.000` | 25000 |
| `1,500,000` | 1500000 |

### How to Record Income (Pemasukan)

Prefix your message with `+`:

```
+ gaji 5000k transfer
```

The bot records it as **Masuk** type instead of **Keluar**.

### How to Contribute

1. **Fork** this repository.
2. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -m "feat: add your feature"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a **Pull Request** detailing your changes.

---

## 3. Reference

### Bot Commands

| Command | Description | Example Response |
|---|---|---|
| `/today` | Show today's total expenses grouped by category | `🧾 Total Pengeluaran hari ini:\n\nmakan: Rp25.000 (nasi goreng)\n\n💰 Total: Rp25.000` |
| `/month` | Show this month's expenses grouped and sorted by amount | `📊 Pengeluaran Bulan Juli 2026:\n\n• makan: Rp750.000\n• transpor: Rp320.000\n\n💰 Total: Rp1.070.000` |
| `/budget` | Display monthly budget with visual progress bar | `🛡️ Budget Juli 2026: Rp3.000.000\n████░░░░░░ 40%\n\n• Terpakai: Rp1.200.000\n• Sisa: Rp1.800.000` |
| `/setbudget <amount>` | Set monthly budget limit | `✅ Budget Juli 2026 disimpan: Rp3.000.000` |
| `/undo` | Delete the most recent transaction | `↩️ Transaksi terakhir berhasil dihapus:\nmakan - Rp25.000 (nasi goreng)` |
| `/export` | Return a link to the Google Sheet | `📊 Buka Google Sheet:\nhttps://docs.google.com/spreadsheets/d/...` |
| `/tutorial` | Show usage instructions and all available commands | Lists every command with its description |
| `/avg [kategori...]` | Show daily average spending (overall or by category) | Without category: `📊 Rata-rata pengeluaran harian bulan Juli:\n\n💰 Total: Rp1.070.000\n📆 Hari: 6 hari\n📈 Rata-rata: Rp178.333/hari` |
| | | With categories: `📊 Rata-rata Pengeluaran per Kategori - Juli 2026:\n\nMakanan:\n💰 Total: Rp750.000\n📈 Rata-rata: Rp125.000/hari\n\nTransport:\n💰 Total: Rp320.000\n📈 Rata-rata: Rp53.333/hari\n\n━━━━━━━━━━━━━━━━━━━\n📊 Gabungan:\n💰 Total: Rp1.070.000\n📈 Rata-rata: Rp178.333/hari` |

### Expense Parsing Formats

| Format | Example | Result |
|---|---|---|
| `<kategori> <nominal> <catatan>` | `makan 25000 nasi goreng` | Keluar, kategori: makan, nominal: 25000 |
| `<nominal> <kategori> <catatan>` | `25000 makan nasi goreng` | Keluar, kategori: makan, nominal: 25000 |
| `+ <kategori> <nominal> <catatan>` | `+ gaji 5000k transfer` | Masuk, kategori: gaji, nominal: 5000000 |

### Environment Variables

| Variable | Required | Scope | Description |
|---|---|---|---|
| `BOT_TOKEN` | Yes | All | Telegram Bot API authorization token |
| `SPREADSHEET_ID` | Yes | All | Target Google Spreadsheet ID |
| `BASE_URL` | Yes | Local | ngrok URL for webhook registration |
| `GOOGLE_CLIENT_EMAIL` | Yes | Production | Service account email from Google Cloud |
| `GOOGLE_PRIVATE_KEY_B64` | Yes | Production | Base64-encoded service account JSON |
| `GOOGLE_PRIVATE_KEY` | No | Production | Raw private key (alternative to B64) |
| `ADMIN_CHAT_ID` | No | Production | Chat ID for cron reminder notifications |
| `ALLOWED_USER_IDS` | No | Production | Comma-separated user IDs allowed to use the bot. Falls back to `ADMIN_CHAT_ID`; if both are empty, all messages are ignored |

### NPM Scripts

| Command | Script | Description |
|---|---|---|
| `npm run dev` | `nodemon app.js` | Start dev server on port 3000 with hot reload |
| `npm run webhook` | `node scripts/setWebhook.js` | Register webhook with Telegram |
| `npm run get-webhook` | `node scripts/getWebhook.js` | Query current webhook status |

### File Structure

```
expenses-bot/
├── api/                        # Vercel serverless function entrypoints
│   ├── health.js               # Health check endpoint
│   ├── reminder.js             # Daily reminder cron handler
│   ├── test-sheets.js          # Sheets connectivity test
│   ├── webhook.js              # Production webhook handler
│   └── weekly.js               # Weekly summary cron handler
├── scripts/                    # Development utility scripts
│   ├── deleteWebHook.js        # Remove active webhook
│   ├── getWebHook.js           # Query webhook status
│   └── setWebHook.js           # Register webhook URL
├── src/                        # Bot core logic
│   ├── bot.js                  # Bot initialization and menu registration
│   ├── commands/               # Slash command handlers (auto-loaded)
│   │   ├── index.js            # Command auto-loader and router
│   │   ├── avg.js              # /avg command
│   │   ├── budget.js           # /budget command
│   │   ├── export.js           # /export command
│   │   ├── month.js            # /month command
│   │   ├── setbudget.js        # /setbudget command
│   │   ├── today.js            # /today command
│   │   ├── tutorial.js         # /tutorial command
│   │   └── undo.js             # /undo command
│   ├── config/
│   │   ├── google.js           # Google Sheets auth (local + production)
│   │   └── telegram.js         # Telegram bot client initialization
│   ├── constants/
│   │   └── messages.js         # Bot response message templates
│   ├── handlers/
│   │   └── messageHandler.js   # Incoming message router
│   ├── services/
│   │   └── sheetsService.js    # Google Sheets CRUD operations
│   └── utils/
│       ├── parser.js           # Expense text parser with shorthand support
│       └── validator.js        # Nominal amount validation
├── app.js                      # Local Express server entry point
├── vercel.json                 # Vercel deployment and cron config
├── package.json                # Dependencies and scripts
└── credentials.json            # Google Service Account key (git-ignored)
```

### Google Sheet Structure

The bot dynamically creates monthly sheets (e.g., `Juli 2026`) by duplicating a **Template** sheet. Each sheet stores data in columns B–F:

| B | C | D | E | F |
|---|---|---|---|---|
| Timestamp | Type (Keluar/Masuk) | Category | Nominal | Notes |
| H3: Budget limit (number) | | | | |

### Vercel Cron Schedule

| Path | Schedule (UTC) | Description |
|---|---|---|
| `/reminder` | `0 14 * * *` | Daily reminder at 14:00 UTC |
| `/weekly` | `0 22 * * 0` | Weekly summary every Sunday at 22:00 UTC |

---

## 4. Architecture & Design

### System Architecture

The bot operates on an event-driven webhook model. Messages flow through the system as follows:

```mermaid
sequenceDiagram
    actor User
    participant Telegram as Telegram Bot API
    participant Server as Express App (Local) / Vercel (Prod)
    participant Sheet as Google Sheets API

    User->>Telegram: Sends message: "Makan 50000 Nasi Goreng"
    Telegram->>Server: POST /webhook (JSON Update payload)
    Note over Server: Handles request in messageHandler.js
    Server->>Server: Parses message & validates nominal amount
    Server->>Sheet: Append row [Timestamp, "Keluar", Kategori, Nominal, Catatan]
    Sheet-->>Server: Append confirmation
    Server->>Telegram: Send text confirmation response
    Telegram-->>User: Bot response: "Makan sebesar 50000 berhasil dicatat"
```

### Key Design Decisions

#### Express vs Serverless

During local development, the application runs a standard Express server (`app.js`). In production, it deploys as Vercel serverless functions (`api/webhook.js`). This dual-mode design:

- Keeps local development simple with hot reloading and direct debugging.
- Eliminates server maintenance in production — Vercel auto-scales and charges only per invocation.
- Shares the same core logic (`src/`) between both modes.

#### Webhook Protocol

Instead of long-polling (the default Telegram Bot API approach), this project uses webhooks. Telegram pushes updates to the server endpoint as they happen, which:

- Eliminates the need for a persistent background process polling for updates.
- Reduces latency — responses are near-instant.
- Works naturally with serverless functions (no long-running process needed).

#### Google Sheets as a Database

The bot uses Google Sheets as its data store rather than a traditional SQL/NoSQL database. This choice:

- Makes expense data directly viewable and editable in a familiar spreadsheet UI.
- Eliminates the need to provision and maintain a separate database.
- Supports simple multi-user access via spreadsheet sharing.
- Creates monthly sheets automatically by cloning a **Template** sheet.
- Stores the monthly budget limit in cell **H3** of each sheet for simple read/write.

#### Smart Text Parsing

The parser (`src/utils/parser.js`) is designed for flexible natural input:

- **Position-independent**: The parser finds the numeric amount anywhere in the message, so `makan 25000 nasi`, `25000 makan nasi`, and `nasi makan 25000` all work.
- **Shorthand conversion**: `k` = thousands, `jt` = millions, and numeric separators (`.` and `,`) are automatically cleaned.
- **Income detection**: Messages starting with `+` are recorded as income (Masuk) instead of expenses (Keluar).

#### Modular Command System

Commands are auto-loaded from `src/commands/` — each file exports a `command`, `description`, and `handler`. Adding a new command only requires creating a new file; the index router discovers it automatically.

#### Scheduled Reminders

Vercel Cron Jobs trigger serverless functions on a schedule:

- The daily `/reminder` sends a push notification prompting the user to log expenses.
- The weekly `/weekly` fetches the last 7 days of data and sends a categorized summary.

This keeps the user engaged without requiring any client-side scheduled tasks.
