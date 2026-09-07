const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
const ADMIN_IDS = ((import.meta.env.VITE_TELEGRAM_ADMIN_IDS as string | undefined) ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
  .map(Number)
  .filter((n) => Number.isFinite(n));

export async function sendContactForm(data: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}) {
  if (!BOT_TOKEN) {
    throw new Error("Missing VITE_TELEGRAM_BOT_TOKEN env var");
  }
  if (ADMIN_IDS.length === 0) {
    throw new Error("Missing VITE_TELEGRAM_ADMIN_IDS env var");
  }
  const lines = [
    "📬 <b>Yangi xabar (Apnolog.uz)</b>",
    "",
    `👤 <b>Ism:</b> ${data.name}`,
    data.phone ? `📞 <b>Telefon:</b> ${data.phone}` : null,
    `✉️ <b>Email:</b> ${data.email}`,
    "",
    `💬 <b>Xabar:</b>\n${data.message}`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const results = await Promise.all(
    ADMIN_IDS.map((chatId) =>
      fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: lines, parse_mode: "HTML" }),
      }),
    ),
  );

  if (results.some((r) => !r.ok)) {
    throw new Error("Failed to send Telegram message");
  }
}
