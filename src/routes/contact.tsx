import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Mail, Phone, MapPin } from "lucide-react";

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
  return (
    <div className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <div className="eyebrow">{t("nav.contact")}</div>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">{lang === "uz" ? "Maslahatga yozilish" : "Запись на консультацию"}</h1>
        <p className="mt-5 prose-lead">{lang === "uz" ? "Formani to'ldiring — biz 24 soat ichida bog'lanamiz." : "Заполните форму — мы свяжемся в течение 24 часов."}</p>

        <ul className="mt-10 space-y-4 text-sm">
          <li className="flex gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /> {t("footer.address")}</li>
          <li className="flex gap-3"><Phone className="h-5 w-5 text-primary shrink-0" /> +998 71 200 00 00</li>
          <li className="flex gap-3"><Mail className="h-5 w-5 text-primary shrink-0" /> info@apnolog.uz</li>
        </ul>
      </div>

      <form className="lg:col-span-7 card-floating p-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid sm:grid-cols-2 gap-4">
          <input className="rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.name")} />
          <input className="rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={lang === "uz" ? "Telefon" : "Телефон"} />
        </div>
        <input className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.email")} />
        <textarea rows={5} className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.message")} />
        <button className="btn-primary">{t("footer.send")}</button>
      </form>
    </div>
  );
}
