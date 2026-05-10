import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t, lang } = useI18n();

  return (
    <footer className="mt-24 border-t border-border bg-paper">
      <div className="container-page py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-md bg-primary text-primary-foreground grid place-items-center font-serif text-lg">A</div>
            <div className="font-serif text-lg font-semibold">Apnolog<span className="text-primary">.uz</span></div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            {lang === "uz"
              ? "O'zbekistonning birinchi uyqu apnoesi diagnostikasi va davolash markazi."
              : "Первый в Узбекистане центр диагностики и лечения апноэ сна."}
          </p>
        </div>

        <div>
          <h5 className="font-serif text-base mb-4">{lang === "uz" ? "Yo'naltirilgan" : "Разделы"}</h5>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/learn" className="hover:text-primary">{t("nav.learn")}</Link></li>
            <li><Link to="/symptoms" className="hover:text-primary">{t("nav.symptoms")}</Link></li>
            <li><Link to="/treatment" className="hover:text-primary">{t("nav.treatment")}</Link></li>
            <li><Link to="/clinic" className="hover:text-primary">{t("nav.clinic")}</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-serif text-base mb-4">{t("footer.find")}</h5>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {t("footer.address")}</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +998 71 200 00 00</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> info@apnolog.uz</li>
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
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.name")} />
            <input className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.email")} />
            <textarea rows={3} className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t("footer.message")} />
            <button className="btn-primary w-full !py-2.5 text-sm">{t("footer.send")}</button>
          </form>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Apnolog.uz · {t("footer.rights")}</span>
          <span className="opacity-70">{lang === "uz" ? "Tibbiy ma'lumot uchun. Mutaxassis bilan maslahatlashing." : "Информационно. Проконсультируйтесь со специалистом."}</span>
        </div>
      </div>
    </footer>
  );
}
