import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "Biz haqimizda — O'zbekiston Apnologlari" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { lang } = useI18n();

  return (
    <section className="container-page py-20 md:py-28">
      <div className="eyebrow">{lang === "uz" ? "Biz haqimizda" : "О нас"}</div>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl text-foreground max-w-3xl">
        {lang === "uz" ? "O'zbekiston Apnologlari jamiyati" : "Общество апнологов Узбекистана"}
      </h1>
      <p className="mt-6 prose-lead max-w-2xl">
        {lang === "uz"
          ? "Biz uyqu apnoesi diagnostikasi va davolash sohasida O'zbekistondagi yetakchi tibbiy tashkilotmiz."
          : "Мы ведущая медицинская организация Узбекистана в области диагностики и лечения апноэ сна."}
      </p>
    </section>
  );
}
