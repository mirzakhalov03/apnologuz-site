import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { sendContactForm } from "@/lib/telegram";

export function SiteFooter() {
  const { t, lang } = useI18n();
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) return;
    setStatus("sending");
    try {
      await sendContactForm(fields);
      setStatus("done");
      setFields({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="mt-24 border-t border-border bg-paper">
      <div className="container-page py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-md bg-primary text-primary-foreground grid place-items-center font-serif text-lg">
              A
            </div>
            <div className="font-serif text-lg font-semibold">
              Apnolog<span className="text-primary">.uz</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            {lang === "uz"
              ? "O'zbekistonning birinchi uyqu apnoesi diagnostikasi va davolash markazi."
              : "Первый в Узбекистане центр диагностики и лечения апноэ сна."}
          </p>
        </div>

        <div>
          <h5 className="font-serif text-base mb-4">{t("footer.find")}</h5>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {t("footer.address")}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" /> +998 71 200 00 00
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" /> info@apnolog.uz
            </li>
          </ul>
          <div className="mt-4 aspect-[4/3] rounded-lg overflow-hidden border border-border">
            <iframe
              title="map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=69.27%2C41.30%2C69.32%2C41.34&layer=mapnik"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <h5 className="font-serif text-base mb-4">{t("footer.contact")}</h5>
          {status === "done" ? (
            <p className="text-sm text-primary font-medium">
              {lang === "uz"
                ? "Xabar yuborildi! Tez orada bog'lanamiz."
                : "Сообщение отправлено! Скоро свяжемся."}
            </p>
          ) : (
            <form className="space-y-3" onSubmit={handleSubmit}>
              <input
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={t("footer.name")}
                value={fields.name}
                onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
              />
              <input
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={t("footer.email")}
                value={fields.email}
                onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
              />
              <textarea
                rows={3}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={t("footer.message")}
                value={fields.message}
                onChange={(e) => setFields((f) => ({ ...f, message: e.target.value }))}
              />
              {status === "error" && (
                <p className="text-xs text-destructive">
                  {lang === "uz"
                    ? "Xatolik yuz berdi. Qayta urinib ko'ring."
                    : "Ошибка. Попробуйте ещё раз."}
                </p>
              )}
              <button
                className="btn-primary w-full !py-2.5 text-sm"
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? lang === "uz"
                    ? "Yuborilmoqda..."
                    : "Отправка..."
                  : t("footer.send")}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Apnolog.uz · {t("footer.rights")}
          </span>
          <span className="opacity-70">
            {lang === "uz"
              ? "Tibbiy ma'lumot uchun. Mutaxassis bilan maslahatlashing."
              : "Информационно. Проконсультируйтесь со специалистом."}
          </span>
        </div>
      </div>
    </footer>
  );
}
