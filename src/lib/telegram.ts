const BOT_TOKEN = "8744584453:AAHgPLrK5cc3xANeOY9PFVzlPynPsQ3gX2Q";
const ADMIN_IDS = [1997053096, 762049305];

export async function sendContactForm(data: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}) {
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

  await Promise.all(
    ADMIN_IDS.map((chatId) =>
      fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: lines, parse_mode: "HTML" }),
      }),
    ),
  );
}
