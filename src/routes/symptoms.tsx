import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import symptoms from "@/assets/symptoms.jpg";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/symptoms")({
  head: () => ({
    meta: [
      { title: "Belgilari · Apnolog.uz" },
      { name: "description", content: "Uyqu apnoesining belgilari va o'z-o'zini tekshirish." },
    ],
  }),
  component: SymptomsPage,
});

function SymptomsPage() {
  const { lang } = useI18n();
  const items =
    lang === "uz"
      ? [
          "Baland va doimiy hurrak",
          "Uyqu paytida nafas to'xtashi",
          "Tunda tez-tez uyg'onish",
          "Ertalab bosh og'rig'i",
          "Kunduzgi uyquchanlik va charchoq",
          "Diqqat va xotira muammolari",
          "Asabiylik, kayfiyatning o'zgarishi",
          "Ertalab og'iz qurishi yoki tomoq og'rig'i",
        ]
      : [
          "Громкий и постоянный храп",
          "Остановки дыхания во сне",
          "Частые ночные пробуждения",
          "Утренние головные боли",
          "Дневная сонливость и усталость",
          "Проблемы с концентрацией и памятью",
          "Раздражительность, перепады настроения",
          "Сухость во рту утром или боль в горле",
        ];

  return (
    <div className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7">
        <div className="eyebrow">
          {lang === "uz" ? "Belgilarni taning" : "Распознайте симптомы"}
        </div>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          {lang === "uz" ? "Sizda ushbu belgilar bormi?" : "Есть ли у вас эти симптомы?"}
        </h1>
        <p className="mt-5 prose-lead">
          {lang === "uz"
            ? "Quyidagi belgilardan uchtasi yoki ko'prog'i bo'lsa — uyqu mutaxassisiga murojaat qiling."
            : "Если у вас три и более из этих симптомов — обратитесь к специалисту по сну."}
        </p>

        <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {items.map((s) => (
            <li key={s} className="flex gap-3 text-sm">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span>{s}</span>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="btn-primary mt-10">
          {lang === "uz" ? "Maslahatga yozilish" : "Записаться на консультацию"}
        </Link>
      </div>

      <div className="lg:col-span-5">
        <div className="aspect-[4/5] rounded-2xl overflow-hidden card-floating">
          <img src={symptoms} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
