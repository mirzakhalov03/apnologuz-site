import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Stethoscope, Wind, Activity, BookOpen, Download, Award, ShieldCheck, HeartPulse, MoonStar } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import hero from "@/assets/hero-consultation.jpg";
import cpap from "@/assets/cpap-machine.jpg";
import sleepStudy from "@/assets/sleep-study.jpg";
import symptomsImg from "@/assets/symptoms.jpg";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apnolog.uz — Uyqu apnoesi markazi · Toshkent" },
      { name: "description", content: "Uyqu apnoesi diagnostikasi, CPAP, BiPAP davolash va sertifikatlangan shifokorlar." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, lang } = useI18n();

  const articles = [
    { img: sleepStudy, tagUz: "Asoslar", tagRu: "Основы", titleUz: "Uyqu apnoesi nima?", titleRu: "Что такое апноэ сна?", descUz: "Kasallikning ta'rifi, turlari va tanaga ta'siri.", descRu: "Определение, типы и влияние на организм." },
    { img: cpap, tagUz: "Davolash", tagRu: "Лечение", titleUz: "CPAP va BiPAP: farqi nima?", titleRu: "CPAP против BiPAP: в чём разница?", descUz: "Qaysi qurilma sizga mos kelishini tushunib oling.", descRu: "Поймите, какой аппарат подходит именно вам." },
    { img: symptomsImg, tagUz: "Turmush", tagRu: "Образ жизни", titleUz: "Uyqu gigienasi: 7 qoida", titleRu: "Гигиена сна: 7 правил", descUz: "Har kechalik tinch uyqu uchun amaliy tavsiyalar.", descRu: "Практические советы для спокойного сна." },
  ];

  const doctors = [
    { img: doc1, name: "Dr. Akmal Karimov", roleUz: "Pulmonolog · Uyqu tibbiyoti", roleRu: "Пульмонолог · Медицина сна", credUz: "Tibbiyot fanlari nomzodi · 18 yillik tajriba", credRu: "К.м.н. · 18 лет опыта" },
    { img: doc2, name: "Dr. Nilufar Yusupova", roleUz: "Otolaringolog", roleRu: "Оториноларинголог", credUz: "Yuqori toifali shifokor · 14 yillik tajriba", credRu: "Высшая категория · 14 лет опыта" },
    { img: doc3, name: "Dr. Sherzod Tursunov", roleUz: "Kardiolog · Somnolog", roleRu: "Кардиолог · Сомнолог", credUz: "PhD · Yevropa Uyqu Jamiyati a'zosi", credRu: "PhD · Член Европейского общества сна" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-paper">
        <div className="container-page grid lg:grid-cols-12 gap-12 py-16 md:py-24 lg:py-32 items-center">
          <div className="lg:col-span-6">
            <div className="eyebrow">{t("hero.eyebrow")}</div>
            <h1 className="mt-5 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-foreground">
              {t("hero.title")}
            </h1>
            <p className="mt-6 prose-lead max-w-xl">{t("hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                {t("hero.cta")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/symptoms" className="btn-ghost">{t("hero.ctaAlt")}</Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg border-t border-border pt-8">
              {[
                { n: "12k+", l: lang === "uz" ? "Bemor qabul qilindi" : "Принято пациентов" },
                { n: "18", l: lang === "uz" ? "Yillik tajriba" : "Лет опыта" },
                { n: "97%", l: lang === "uz" ? "Bemor mamnuniyati" : "Удовлетворённость" },
              ].map((s) => (
                <div key={s.n}>
                  <dt className="font-serif text-3xl text-primary">{s.n}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground leading-snug">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[5/4] rounded-2xl overflow-hidden card-floating">
              <img src={hero} alt="Doctor with patient" width={1536} height={1024} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:flex absolute -bottom-6 -left-6 card-floating !p-4 items-center gap-3 bg-card max-w-[260px]">
              <div className="h-10 w-10 rounded-full bg-accent grid place-items-center">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">{lang === "uz" ? "Sertifikatlangan markaz" : "Сертифицированный центр"}</div>
                <div className="text-xs text-muted-foreground">ESRS · AASM standards</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST LOGOS */}
      <section className="border-y border-border bg-background">
        <div className="container-page py-10">
          <div className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">{t("trust.title")}</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-6 items-center justify-items-center opacity-70">
            {["AASM", "ESRS", "WHO", "Минздрав РУз", "ResMed", "Philips"].map((n) => (
              <div key={n} className="font-serif text-base text-ink/70">{n}</div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION HUB */}
      <section className="container-page py-20 md:py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="eyebrow">{t("edu.eyebrow")}</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">{t("edu.title")}</h2>
            <p className="mt-4 prose-lead">{t("edu.sub")}</p>
          </div>
          <Link to="/learn" className="link-underline">{lang === "uz" ? "Barcha maqolalar →" : "Все статьи →"}</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((a) => (
            <article key={a.titleUz} className="card-floating overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={a.img} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="eyebrow">{lang === "uz" ? a.tagUz : a.tagRu}</div>
                <h3 className="mt-3 font-serif text-xl text-foreground">{lang === "uz" ? a.titleUz : a.titleRu}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{lang === "uz" ? a.descUz : a.descRu}</p>
                <Link to="/learn" className="mt-5 link-underline text-sm">{t("edu.read")} →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES STRIP */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-20 grid md:grid-cols-3 gap-10">
          {[
            { Icon: MoonStar, t: lang === "uz" ? "Uyqu polisomnografiyasi" : "Полисомнография", d: lang === "uz" ? "Tunlik laboratoriya tekshiruvi" : "Ночное лабораторное исследование" },
            { Icon: Wind, t: lang === "uz" ? "CPAP/BiPAP titratsiya" : "Подбор CPAP/BiPAP", d: lang === "uz" ? "Individual sozlash va monitoring" : "Индивидуальная настройка" },
            { Icon: HeartPulse, t: lang === "uz" ? "Kardio-respirator monitoring" : "Кардио-респираторный мониторинг", d: lang === "uz" ? "Uyda tekshiruvni o'tkazish" : "Обследование на дому" },
          ].map(({ Icon, t: ttl, d }) => (
            <div key={ttl} className="flex gap-4">
              <Icon className="h-8 w-8 text-sky shrink-0" />
              <div>
                <h4 className="font-serif text-xl">{ttl}</h4>
                <p className="mt-2 text-sm text-primary-foreground/75">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS */}
      <section className="container-page py-20 md:py-28">
        <div className="max-w-2xl mb-12">
          <div className="eyebrow">{t("exp.eyebrow")}</div>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">{t("exp.title")}</h2>
          <p className="mt-4 prose-lead">{t("exp.sub")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((d) => (
            <div key={d.name} className="card-floating overflow-hidden">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={d.img} alt={d.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-foreground">{d.name}</h3>
                <div className="mt-1 text-sm text-primary font-medium">{lang === "uz" ? d.roleUz : d.roleRu}</div>
                <p className="mt-3 text-sm text-muted-foreground">{lang === "uz" ? d.credUz : d.credRu}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESOURCES */}
      <section className="bg-paper border-y border-border">
        <div className="container-page py-20 md:py-28 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">{t("res.eyebrow")}</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">{t("res.title")}</h2>
            <p className="mt-4 prose-lead">{t("res.sub")}</p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {[
              { Icon: BookOpen, t: lang === "uz" ? "Bemor qo'llanmasi (PDF)" : "Гид пациента (PDF)" },
              { Icon: Download, t: lang === "uz" ? "CPAP boshlovchi to'plami" : "Стартовый набор CPAP" },
              { Icon: Activity, t: lang === "uz" ? "Uyqu kundaligi shabloni" : "Дневник сна" },
              { Icon: Stethoscope, t: lang === "uz" ? "Tekshiruvga tayyorgarlik" : "Подготовка к обследованию" },
            ].map(({ Icon, t: ttl }) => (
              <div key={ttl} className="card-floating p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-md bg-accent grid place-items-center text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">{ttl}</div>
                  <button className="text-xs text-primary mt-0.5 link-underline">{t("res.download")}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20 md:py-28">
        <div className="card-floating !shadow-none border-2 border-primary/10 bg-gradient-to-br from-paper to-background p-10 md:p-16 text-center">
          <Award className="h-10 w-10 text-primary mx-auto" />
          <h2 className="mt-5 font-serif text-3xl md:text-4xl text-foreground max-w-2xl mx-auto">{t("cta.title")}</h2>
          <p className="mt-4 prose-lead max-w-xl mx-auto">{t("cta.sub")}</p>
          <Link to="/contact" className="btn-primary mt-8">{t("cta.btn")} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
