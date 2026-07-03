const bot = require("../src/bot");

module.exports = async (req, res) => {
  // Set timeout untuk response (25 detik, sedikit di bawah 30 detik dari vercel.json)
  const timeout = setTimeout(() => {
    console.log("Webhook timeout, sending early response");
    if (!res.headersSent) {
      res.status(202).json({ 
        status: 'processing',
        message: 'Webhook received, processing in background'
      });
    }
  }, 25000);

  try {
    // Log request untuk debugging
    console.log("Webhook received at:", new Date().toISOString());
    console.log("Method:", req.method);
    console.log("Headers:", req.headers['x-telegram-bot-api-secret-token'] ? 'Has token' : 'No token');

    const update = req.body;

    // Validasi update
    if (!update || typeof update !== "object") {
      console.log("EMPTY UPDATE:", update);
      clearTimeout(timeout);
      return res.status(200).send("ignored");
    }

    if (!update.update_id) {
      console.log("INVALID UPDATE:", JSON.stringify(update).substring(0, 200));
      clearTimeout(timeout);
      return res.status(200).send("ignored");
    }

    // Log jenis update untuk debugging
    if (update.message) {
      console.log(`Message from ${update.message.from?.username || update.message.from?.id}: ${update.message.text || '[non-text]'}`);
    } else if (update.callback_query) {
      console.log(`Callback from ${update.callback_query.from?.username}: ${update.callback_query.data}`);
    } else {
      console.log(`Update type: ${Object.keys(update).join(', ')}`);
    }

    // Proses update dengan timeout handler
    const processPromise = bot.processUpdate(update);
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Process update timeout (20s)')), 20000);
    });

    await Promise.race([processPromise, timeoutPromise]);

    clearTimeout(timeout);
    return res.status(200).send("ok");

  } catch (err) {
    clearTimeout(timeout);
    
    // Log error detail
    console.error("WEBHOOK ERROR:", {
      message: err.message,
      stack: err.stack,
      timestamp: new Date().toISOString()
    });

    // Tetap response 200 ke Telegram (biar ga kirim ulang)
    if (!res.headersSent) {
      return res.status(200).json({ 
        status: 'error', 
        message: 'Error processing update, check logs' 
      });
    }
  }
};