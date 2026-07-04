# Telegram Expenses Bot

A Telegram bot built with Node.js and Express that parses expense messages and logs them directly to a Google Sheet using the Google Sheets API. It supports local development via ngrok webhooks and is structured for serverless deployment on Vercel.

---

## 1. Explanation: Project Architecture

This bot operates on an event-driven webhook model. The architecture ensures that your server remains lightweight and only processes requests when a user interacts with the bot.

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

### Key Architectural Design Decisions
- **Express vs Serverless**: During local development, the application runs a standard Express server (`app.js`). In production, it deploys as Vercel serverless functions (`api/webhook.js`) to optimize costs and resources.
- **Webhook Protocol**: Instead of long-polling, this project uses webhooks. Telegram pushes updates to the server endpoint, making the response loop fast and reliable.

---

## 2. Tutorial: Getting Started (Local Setup)

Follow this step-by-step guide to run a local instance of the bot for testing and contribution.

### Prerequisites
- **Node.js** (v18 or higher) and **npm** installed.
- A **Telegram Bot Token** generated from [@BotFather](https://t.me/BotFather).
- A **Google Cloud Project** with the **Google Sheets API** enabled.
- A **Google Service Account JSON key** (save it as `credentials.json` in the project root directory).
- A **Google Spreadsheet** created and shared with the service account email (with **Editor** permissions).
- **ngrok** CLI installed for exposing the local webhook.

### Steps to Run Locally

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/MadeSatya5/expenses-bot.git
   cd expenses-bot
   npm install
   ```

2. **Configure Google Sheet Integration:**
   * Create a new Google Spreadsheet.
   * Look at the URL to find the spreadsheet ID: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`.
   * Share the spreadsheet with the `client_email` found in your `credentials.json` (grant **Editor** permissions).
   * Ensure your `credentials.json` file is in the root directory.

3. **Configure Environment Variables:**
   * Create a `.env` file in the root directory and add the following keys:
     ```env
     BOT_TOKEN=your_telegram_bot_token
     SPREADSHEET_ID=your_google_spreadsheet_id
     BASE_URL=
     ```

4. **Expose Local Server using ngrok:**
   * Open a new terminal and run ngrok on port `3000`:
     ```bash
     ngrok http 3000
     ```
   * Copy the forwarding HTTPS URL generated (e.g., `https://xxxx-xxxx.ngrok-free.dev`).
   * Update the `BASE_URL` value inside your `.env` file with that URL.

5. **Start the Dev Server:**
   ```bash
   npm run dev
   ```

6. **Register the Webhook:**
   * In another terminal window, run the script to register your local ngrok URL with the Telegram Bot API:
     ```bash
     npm run webhook
     ```
   * You should see `✅ Webhook berhasil di-update.` in the terminal.

7. **Verify Bot Functionality:**
   * Open your Telegram Bot and send a message with the format:
     `<Category> <Nominal> <Notes>` (e.g., `Transportasi 15000 Ojek Online`)
   * Check your Google Sheet to verify that the entry has been recorded.

---

## 3. Reference: Project Blueprint

### Available Scripts

These npm scripts are defined in `package.json` to manage development workflows:

| Command | Script / Target | Description |
| :--- | :--- | :--- |
| `npm run dev` | `nodemon app.js` | Starts the Express server locally on port 3000 with hot reloading. |
| `npm run webhook` | `node scripts/setWebhook.js` | Sets the Telegram webhook to `BASE_URL/webhook` using the current `.env` value. |
| `npm run get-webhook` | `node scripts/getWebhook.js` | Queries the current Telegram webhook registration details. |

### Environment Variables

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `BOT_TOKEN` | All | Telegram Bot API authorization token. |
| `SPREADSHEET_ID` | All | The ID of the target Google Spreadsheet where expenses are written. |
| `BASE_URL` | All | The endpoint domain where Telegram should send webhook updates. |
| `GOOGLE_CLIENT_EMAIL` | Production | Google Service Account email used for Sheets authorization on Vercel. |
| `GOOGLE_PRIVATE_KEY` | Production | Decoded Google Service Account private key. |
| `GOOGLE_PRIVATE_KEY_B64` | Production | Base64 encoded Google Service Account private key (used to bypass multiline key issues). |

### File Directory Layout

* `api/`: Vercel serverless function entrypoints.
* `scripts/`: Dev scripts to configure and query webhooks.
* `src/`: Bot core logic files.
  * `src/config/`: Service instantiations (Google Sheets Auth, Telegram Bot client).
  * `src/constants/`: Shared static assets and bot response messages.
  * `src/handlers/`: Logic mapping incoming messages to action functions.
  * `src/services/`: Interfaces for external systems (Google Sheets append operations).
  * `src/utils/`: Input parsers and sanitization functions.

---

## 4. How-to Guides

### How to Check Webhook Status
If the bot isn't responding, verify that Telegram is forwarding events to the correct URL:
```bash
npm run get-webhook
```

### How to Remove/Clean Up the Active Webhook
To stop receiving webhook updates or reset your bot setup to default, run:
```bash
node scripts/deleteWebHook.js
```

### How to Test Google Sheets Credentials and Connection
Before running the bot, you can test if your service account key file (`credentials.json`) can access your spreadsheet:
1. Start the dev server: `npm run dev`
2. Open `http://localhost:3000/test-sheets` in your browser.
3. Review the terminal output to confirm whether spreadsheet access succeeded.

### How to Contribute
We welcome community contributions! Please follow this workflow to suggest changes:
1. **Fork** this repository.
2. Create a new branch for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -m "feat: add user-friendly command help"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a **Pull Request** detailing your changes.
