import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Bilish · Apnolog.uz" },
      { name: "description", content: "Uyqu apnoesi haqida tibbiy maqolalar va qo'llanmalar." },
    ],
  }),
  component: LearnPage,
});

function LearnPage() {
  const { lang } = useI18n();
  const articles = [
    {
      tUz: "Uyqu apnoesi nima?",
      tRu: "Что такое апноэ сна?",
      dUz: "Kasallikning ta'rifi, turlari, sabablari va xavf omillari.",
      dRu: "Определение, типы, причины и факторы риска.",
    },
    {
      tUz: "Apnoening turlari: OSA, CSA, aralash",
      tRu: "Типы апноэ: ОАС, ЦАС, смешанное",
      dUz: "Har bir turning xususiyatlari va davolash farqlari.",
      dRu: "Особенности каждого типа и различия в лечении.",
    },
    {
      tUz: "Apnoe va yurak-qon tomir tizimi",
      tRu: "Апноэ и сердечно-сосудистая система",
      dUz: "Davolanmagan apnoening yurakka ta'siri.",
      dRu: "Влияние нелечённого апноэ на сердце.",
    },
    {
      tUz: "Bolalardagi uyqu apnoesi",
      tRu: "Апноэ сна у детей",
      dUz: "Belgilari, tashxisi va davolash usullari.",
      dRu: "Симптомы, диагностика и лечение.",
    },
    {
      tUz: "Apnoe va vazn",
      tRu: "Апноэ и вес",
      dUz: "Vazn yo'qotish va simptomlarning kamayishi orasidagi bog'liqlik.",
      dRu: "Связь снижения веса и симптомов.",
    },
    {
      tUz: "Uyqu gigienasi: amaliy qo'llanma",
      tRu: "Гигиена сна: практическое руководство",
      dUz: "Yaxshi uyqu uchun har kungi odatlar.",
      dRu: "Ежедневные привычки для хорошего сна.",
    },
  ];

  return (
    <div className="container-page py-16 md:py-24">
      <div className="max-w-2xl">
        <div className="eyebrow">{lang === "uz" ? "Ta'lim markazi" : "Образовательный центр"}</div>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-foreground">
          {lang === "uz" ? "Uyqu apnoesi haqida bilish" : "Узнайте об апноэ сна"}
        </h1>
        <p className="mt-5 prose-lead">
          {lang === "uz"
            ? "Tibbiy ma'lumotnomalar va eng so'nggi tadqiqotlarga asoslangan maqolalar."
            : "Статьи на основе медицинских справочников и последних исследований."}
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((a) => (
          <article key={a.tUz} className="card-floating p-6">
            <h3 className="font-serif text-xl">{lang === "uz" ? a.tUz : a.tRu}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{lang === "uz" ? a.dUz : a.dRu}</p>
            <Link to="/learn" className="mt-5 inline-block link-underline text-sm">
              {lang === "uz" ? "O'qish →" : "Читать →"}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
