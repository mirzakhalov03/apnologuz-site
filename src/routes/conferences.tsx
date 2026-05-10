import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/conferences")({
  head: () => ({
    meta: [{ title: "Konferensiyalar — O'zbekiston Apnologlari" }],
  }),
  component: ConferencesPage,
});

function ConferencesPage() {
  const { lang } = useI18n();

  return (
    <section className="container-page py-20 md:py-28">
      <div className="eyebrow">{lang === "uz" ? "Konferensiyalar" : "Конференции"}</div>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl text-foreground max-w-3xl">
        {lang === "uz" ? "Ilmiy anjumanlar va tadbirlar" : "Научные конференции и мероприятия"}
      </h1>
      <p className="mt-6 prose-lead max-w-2xl">
        {lang === "uz"
          ? "Uyqu tibbiyoti sohasidagi xalqaro va mahalliy konferensiyalar haqida ma'lumot."
          : "Информация о международных и местных конференциях в области медицины сна."}
      </p>
    </section>
  );
}
