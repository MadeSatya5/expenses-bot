function getAllowedUserIds() {
  const raw = process.env.ALLOWED_USER_IDS || process.env.ADMIN_CHAT_ID || "";
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

function isAuthorized(msg) {
  const allowed = getAllowedUserIds();
  if (allowed.length === 0 || !msg?.from) return false;
  return allowed.includes(String(msg.from.id));
}

module.exports = { isAuthorized };
