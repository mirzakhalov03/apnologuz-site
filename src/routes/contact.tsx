import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Mail, Phone, MapPin } from "lucide-react";
import { sendContactForm } from "@/lib/telegram";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Aloqa · Apnolog.uz" },
      { name: "description", content: "Maslahatga yozilish va aloqa ma'lumotlari." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, lang } = useI18n();
  const [fields, setFields] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) return;
    setStatus("sending");
    try {
      await sendContactForm(fields);
      setStatus("done");
      setFields({ name: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <div className="eyebrow">{t("nav.contact")}</div>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          {lang === "uz" ? "Maslahatga yozilish" : "Запись на консультацию"}
        </h1>
        <p className="mt-5 prose-lead">
          {lang === "uz"
            ? "Formani to'ldiring — biz 24 soat ichida bog'lanamiz."
            : "Заполните форму — мы свяжемся в течение 24 часов."}
        </p>

        <ul className="mt-10 space-y-4 text-sm">
          <li className="flex gap-3">
            <MapPin className="h-5 w-5 text-primary shrink-0" /> {t("footer.address")}
          </li>
          <li className="flex gap-3">
            <Phone className="h-5 w-5 text-primary shrink-0" /> +998 71 200 00 00
          </li>
          <li className="flex gap-3">
            <Mail className="h-5 w-5 text-primary shrink-0" /> info@apnolog.uz
          </li>
        </ul>
      </div>

      {status === "done" ? (
        <div className="lg:col-span-7 card-floating p-8 flex items-center justify-center">
          <p className="text-lg font-serif text-primary text-center">
            {lang === "uz"
              ? "Xabaringiz yuborildi! 24 soat ichida bog'lanamiz."
              : "Ваше сообщение отправлено! Свяжемся в течение 24 часов."}
          </p>
        </div>
      ) : (
        <form className="lg:col-span-7 card-floating p-8 space-y-4" onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              className="rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder={t("footer.name")}
              value={fields.name}
              onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
            />
            <input
              className="rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder={lang === "uz" ? "Telefon" : "Телефон"}
              value={fields.phone}
              onChange={(e) => setFields((f) => ({ ...f, phone: e.target.value }))}
            />
          </div>
          <input
            className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder={t("footer.email")}
            value={fields.email}
            onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
          />
          <textarea
            rows={5}
            className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder={t("footer.message")}
            value={fields.message}
            onChange={(e) => setFields((f) => ({ ...f, message: e.target.value }))}
          />
          {status === "error" && (
            <p className="text-sm text-destructive">
              {lang === "uz"
                ? "Xatolik yuz berdi. Qayta urinib ko'ring."
                : "Ошибка. Попробуйте ещё раз."}
            </p>
          )}
          <button className="btn-primary" disabled={status === "sending"}>
            {status === "sending"
              ? lang === "uz"
                ? "Yuborilmoqda..."
                : "Отправка..."
              : t("footer.send")}
          </button>
        </form>
      )}
    </div>
  );
}
