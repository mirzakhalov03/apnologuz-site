import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [{ title: "Xizmatlar — O'zbekiston Apnologlari" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { lang } = useI18n();

  return (
    <section className="container-page py-20 md:py-28">
      <div className="eyebrow">{lang === "uz" ? "Xizmatlar" : "Услуги"}</div>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl text-foreground max-w-3xl">
        {lang === "uz" ? "Bizning xizmatlar" : "Наши услуги"}
      </h1>
      <p className="mt-6 prose-lead max-w-2xl">
        {lang === "uz"
          ? "CPAP, BiPAP titratsiya, polisomnografiya va boshqa uyqu tibbiyoti xizmatlari."
          : "CPAP, BiPAP-терапия, полисомнография и другие услуги в области медицины сна."}
      </p>
    </section>
  );
}
