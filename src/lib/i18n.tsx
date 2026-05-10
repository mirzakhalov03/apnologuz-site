import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "uz" | "ru";

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = {
  uz: {
    "nav.about": "Biz haqimizda",
    "nav.services": "Xizmatlar",
    "nav.clinic": "Klinikamiz",
    "nav.conferences": "Konferensiyalar",
    "nav.contact": "Aloqa",
    "nav.quiz": "Uyqu testi",

    "mega.about.title": "Biz haqimizda",
    "mega.about.desc": "O'zbekiston Apnologlari jamiyati va uning missiyasi.",
    "mega.services.title": "Bizning xizmatlar",
    "mega.services.desc": "CPAP, BiPAP, jarrohlik va turmush tarzi bo'yicha xizmatlar.",
    "mega.clinic.title": "Bizning klinikamiz",
    "mega.clinic.desc": "Toshkentdagi ilg'or uyqu laboratoriyasi.",
    "mega.conferences.title": "Konferensiyalar",
    "mega.conferences.desc": "Uyqu tibbiyoti bo'yicha ilmiy anjumanlar va tadbirlar.",

    "hero.eyebrow": "Uyqu apnoesi markazi",
    "hero.title": "Sifatli uyqu — yaxshi hayot uchun.",
    "hero.sub":
      "Apnolog.uz — uyqu apnoesi diagnostikasi va davolanishi bo'yicha O'zbekistondagi ishonchli ma'lumot va shifo manbasi.",
    "hero.cta": "Boshlash",
    "hero.ctaAlt": "Uyqu testidan o'ting",

    "trust.title": "Kim bizga ishonadi",

    "edu.eyebrow": "Ta'lim markazi",
    "edu.title": "Apnoe haqida muhim bilimlar",
    "edu.sub": "Tasdiqlangan tibbiy manbalarga asoslangan, tushunarli tilda yozilgan maqolalar.",
    "edu.read": "Maqolani o'qish",

    "exp.eyebrow": "Bizning shifokorlarimiz",
    "exp.title": "Tajribali mutaxassislar jamoasi",
    "exp.sub":
      "Pulmonologiya, otolaringologiya va uyqu tibbiyoti bo'yicha sertifikatlangan shifokorlar.",

    "res.eyebrow": "Resurslar",
    "res.title": "Yuklab olinadigan qo'llanmalar va FAQ",
    "res.sub": "Bemorlar va oilalar uchun materiallar.",
    "res.download": "PDF yuklab olish",

    "cta.title": "Uyqu sifatingiz haqida tashvishingiz bormi?",
    "cta.sub": "Bizning shifokorlar bilan bepul dastlabki maslahatdan o'ting.",
    "cta.btn": "Maslahatga yozilish",

    "footer.find": "Klinikani toping",
    "footer.address": "Toshkent shahar, Mirzo Ulug'bek tumani",
    "footer.rights": "Barcha huquqlar himoyalangan.",
    "footer.contact": "Aloqa",
    "footer.name": "Ismingiz",
    "footer.email": "Email",
    "footer.message": "Xabar",
    "footer.send": "Yuborish",
  },
  ru: {
    "nav.about": "О нас",
    "nav.services": "Услуги",
    "nav.clinic": "Клиника",
    "nav.conferences": "Конференции",
    "nav.contact": "Контакты",
    "nav.quiz": "Тест на сон",

    "mega.about.title": "О нас",
    "mega.about.desc": "Общество апнологов Узбекистана и его миссия.",
    "mega.services.title": "Наши услуги",
    "mega.services.desc": "CPAP, BiPAP, хирургия и услуги по образу жизни.",
    "mega.clinic.title": "Наша клиника",
    "mega.clinic.desc": "Современная сомнологическая лаборатория в Ташкенте.",
    "mega.conferences.title": "Конференции",
    "mega.conferences.desc": "Научные конференции и мероприятия по медицине сна.",

    "hero.eyebrow": "Центр апноэ сна в Ташкенте",
    "hero.title": "Хороший сон — для лучшей жизни.",
    "hero.sub":
      "Apnolog.uz — авторитетный источник информации и помощи по диагностике и лечению апноэ сна в Узбекистане.",
    "hero.cta": "Начать",
    "hero.ctaAlt": "Пройти тест на сон",

    "trust.title": "Нам доверяют",

    "edu.eyebrow": "Образовательный центр",
    "edu.title": "Ключевые знания об апноэ",
    "edu.sub": "Статьи на проверенных медицинских источниках, написанные доступным языком.",
    "edu.read": "Читать статью",

    "exp.eyebrow": "Наши врачи",
    "exp.title": "Команда опытных специалистов",
    "exp.sub": "Сертифицированные врачи в области пульмонологии, ЛОР и медицины сна.",

    "res.eyebrow": "Ресурсы",
    "res.title": "Скачиваемые гиды и FAQ",
    "res.sub": "Материалы для пациентов и их семей.",
    "res.download": "Скачать PDF",

    "cta.title": "Беспокоит качество вашего сна?",
    "cta.sub": "Запишитесь на бесплатную первичную консультацию с нашими врачами.",
    "cta.btn": "Записаться на консультацию",

    "footer.find": "Найти клинику",
    "footer.address": "г. Ташкент, Мирзо-Улугбекский район",
    "footer.rights": "Все права защищены.",
    "footer.contact": "Связаться",
    "footer.name": "Ваше имя",
    "footer.email": "Email",
    "footer.message": "Сообщение",
    "footer.send": "Отправить",
  },
};

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
}>({ lang: "uz", setLang: () => {}, t: (k) => k });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("uz");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved === "uz" || saved === "ru") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (k: string) => dictionaries[lang][k] ?? k;

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
