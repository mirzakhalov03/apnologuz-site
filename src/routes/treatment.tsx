import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import cpap from "@/assets/cpap-machine.jpg";

export const Route = createFileRoute("/treatment")({
  head: () => ({
    meta: [
      { title: "Davolash · Apnolog.uz" },
      { name: "description", content: "CPAP, BiPAP, jarrohlik va turmush tarzi orqali davolash." },
    ],
  }),
  component: TreatmentPage,
});

function TreatmentPage() {
  const { lang } = useI18n();
  const treatments =
    lang === "uz"
      ? [
          { t: "CPAP terapiya", d: "Doimiy ijobiy bosim — eng samarali standart davolash usuli." },
          {
            t: "BiPAP terapiya",
            d: "Ikki darajali bosim, og'ir holatlarda yoki CPAP qabul qilolmaydiganlar uchun.",
          },
          {
            t: "Og'iz uskunalari",
            d: "Yengil va o'rta darajali apnoe uchun maxsus stomatologik moslamalar.",
          },
          { t: "Jarrohlik usullari", d: "UPPP, septoplastika va boshqa tanlangan operatsiyalar." },
          {
            t: "Turmush tarzi terapiyasi",
            d: "Vazn, pozitsion terapiya, alkogolni cheklash va uyqu gigienasi.",
          },
          { t: "Pozitsion terapiya", d: "Faqat orqada uxlaganda paydo bo'ladigan apnoe uchun." },
        ]
      : [
          { t: "CPAP-терапия", d: "Постоянное положительное давление — золотой стандарт лечения." },
          {
            t: "BiPAP-терапия",
            d: "Двухуровневое давление при тяжёлых формах или непереносимости CPAP.",
          },
          {
            t: "Внутриротовые аппараты",
            d: "Специальные стоматологические устройства для лёгких форм.",
          },
          { t: "Хирургические методы", d: "УПФП, септопластика и другие отобранные операции." },
          {
            t: "Изменение образа жизни",
            d: "Вес, позиционная терапия, ограничение алкоголя, гигиена сна.",
          },
          { t: "Позиционная терапия", d: "При апноэ, возникающем только в положении на спине." },
        ];

  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7">
          <div className="eyebrow">
            {lang === "uz" ? "Davolash variantlari" : "Варианты лечения"}
          </div>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            {lang === "uz"
              ? "Har bir bemorga — moslashtirilgan reja"
              : "Индивидуальный план для каждого пациента"}
          </h1>
          <p className="mt-5 prose-lead">
            {lang === "uz"
              ? "Davolash apnoening og'irligiga, anatomiyaga va turmush tarziga qarab tanlanadi."
              : "Лечение подбирается с учётом тяжести, анатомии и образа жизни."}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden card-floating">
            <img src={cpap} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {treatments.map((t, i) => (
          <div key={t.t} className="card-floating p-6">
            <div className="font-serif text-3xl text-primary/30">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-3 font-serif text-xl">{t.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
