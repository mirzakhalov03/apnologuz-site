import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import logo from "@/assets/logo.png";

const megaItems = [
  { to: "/about", titleKey: "mega.about.title", descKey: "mega.about.desc", labelKey: "nav.about" },
  {
    to: "/services",
    titleKey: "mega.services.title",
    descKey: "mega.services.desc",
    labelKey: "nav.services",
  },
  {
    to: "/clinic",
    titleKey: "mega.clinic.title",
    descKey: "mega.clinic.desc",
    labelKey: "nav.clinic",
  },
] as const;

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cycleLang = () => setLang((["uz", "ru"] as Lang[]).find((l) => l !== lang)!);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-border">
      {/* Top utility bar */}
      <div className="hidden md:block bg-primary text-primary-foreground/90 text-xs">
        <div className="container-page flex h-9 items-center justify-between">
          <span className="tracking-wide">
            Apnolog.uz · {lang === "uz" ? "Uyqu apnoesi markazi" : "Центр апноэ сна"}
          </span>
          <button
            onClick={cycleLang}
            className="inline-flex items-center gap-1.5 hover:text-primary-foreground transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="font-medium uppercase">{lang}</span>
            <span className="opacity-50">/</span>
            <span className="opacity-60 uppercase">{lang === "uz" ? "ru" : "uz"}</span>
          </button>
        </div>
      </div>

      <div className="container-page flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logo} alt="O'zbekiston Apnologlari" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <div className="font-serif text-lg font-semibold text-foreground">
              O'zbekiston<span className="text-primary"> Apnologlari</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Sleep Health Foundation
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setOpenMega(null)}>
          {megaItems.map((item) => (
            <div key={item.to} className="relative" onMouseEnter={() => setOpenMega(item.to)}>
              <Link
                to={item.to}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary inline-flex items-center gap-1"
                activeProps={{
                  className:
                    "px-4 py-2 text-sm font-medium text-primary inline-flex items-center gap-1",
                }}
              >
                {t(item.labelKey)}
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </Link>
              {openMega === item.to && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[420px]">
                  <div className="card-floating p-5">
                    <div className="eyebrow mb-2">{t(item.labelKey)}</div>
                    <h4 className="font-serif text-lg text-foreground">{t(item.titleKey)}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{t(item.descKey)}</p>
                    <Link to={item.to} className="link-underline mt-4 inline-block text-sm">
                      {lang === "uz" ? "Ko'proq o'qish →" : "Узнать больше →"}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
          <a
            href="https://apnoe-conference.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
          >
            Konferensiya
          </a>
        </nav>

        <button
          className="lg:hidden p-2 -mr-2 text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-page py-4 flex flex-col gap-1">
            {megaItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="py-3 border-b border-border text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                <div className="font-medium">{t(item.labelKey)}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t(item.descKey)}</div>
              </Link>
            ))}
            <a
              href="https://apnoe-conference.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 border-b border-border font-medium text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Konferensiya
            </a>
            <div className="flex items-center justify-between mt-3">
              <button
                onClick={cycleLang}
                className="inline-flex items-center gap-2 text-sm text-foreground"
              >
                <Globe className="h-4 w-4" /> {lang === "uz" ? "Русский" : "O'zbekcha"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
