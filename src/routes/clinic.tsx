import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import sleep from "@/assets/sleep-study.jpg";
import hero from "@/assets/hero-consultation.jpg";

export const Route = createFileRoute("/clinic")({
  head: () => ({
    meta: [
      { title: "Klinikamiz · Apnolog.uz" },
      {
        name: "description",
        content: "Toshkentdagi zamonaviy uyqu laboratoriyasi va shifokorlar jamoasi.",
      },
    ],
  }),
  component: ClinicPage,
});

function ClinicPage() {
  const { lang } = useI18n();
  return (
    <div>
      <section className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="eyebrow">{lang === "uz" ? "Bizning klinikamiz" : "Наша клиника"}</div>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            {lang === "uz"
              ? "Toshkentda zamonaviy uyqu markazi"
              : "Современный сомнологический центр в Ташкенте"}
          </h1>
          <p className="mt-5 prose-lead">
            {lang === "uz"
              ? "Xalqaro standartlarga muvofiq jihozlangan polisomnografiya laboratoriyasi va malakali shifokorlar."
              : "Лаборатория полисомнографии по международным стандартам и квалифицированные врачи."}
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden card-floating col-span-1">
            <img src={hero} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden card-floating col-span-1 mt-10">
            <img src={sleep} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-paper border-y border-border">
        <div className="container-page py-20 grid md:grid-cols-3 gap-10">
          {(lang === "uz"
            ? [
                {
                  t: "Polisomnografiya laboratoriyasi",
                  d: "Tunlik tekshiruv uchun bemorga qulay xonalar.",
                },
                {
                  t: "Uy sharoitida diagnostika",
                  d: "Portativ qurilmalar bilan o'z uyingizda tekshirilish.",
                },
                {
                  t: "CPAP markazi",
                  d: "Qurilmani tanlash, sozlash va davomiy qo'llab-quvvatlash.",
                },
              ]
            : [
                { t: "Лаборатория полисомнографии", d: "Уютные палаты для ночного исследования." },
                {
                  t: "Диагностика на дому",
                  d: "Портативные аппараты для обследования у себя дома.",
                },
                { t: "CPAP-центр", d: "Подбор аппарата, настройка и сопровождение." },
              ]
          ).map((s) => (
            <div key={s.t}>
              <h3 className="font-serif text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
