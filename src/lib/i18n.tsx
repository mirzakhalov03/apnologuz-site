import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "uz" | "ru";

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = {
  uz: {
    "nav.learn": "Bilish",
    "nav.symptoms": "Belgilari",
    "nav.treatment": "Davolash",
    "nav.clinic": "Klinikamiz",
    "nav.contact": "Aloqa",
    "nav.quiz": "Uyqu testi",

    "mega.learn.title": "Apnoe haqida bilib oling",
    "mega.learn.desc": "Asoslar, sabablari va xavf omillaridan boshlab.",
    "mega.symptoms.title": "Belgilarni taniing",
    "mega.symptoms.desc": "Hurrak, charchoq, kunduzgi uyquchanlik.",
    "mega.treatment.title": "Davolash variantlari",
    "mega.treatment.desc": "CPAP, BiPAP, jarrohlik va turmush tarzi.",
    "mega.clinic.title": "Bizning klinikamiz",
    "mega.clinic.desc": "Toshkentdagi ilg'or uyqu laboratoriyasi.",

    "hero.eyebrow": "Toshkentdagi uyqu apnoesi markazi",
    "hero.title": "Yaxshi uyqu — yaxshi hayot uchun.",
    "hero.sub": "Apnolog.uz — uyqu apnoesi diagnostikasi va davolanishi bo'yicha O'zbekistondagi ishonchli ma'lumot va shifo manbasi.",
    "hero.cta": "Boshlash",
    "hero.ctaAlt": "Uyqu testidan o'ting",

    "trust.title": "Kim bizga ishonadi",

    "edu.eyebrow": "Ta'lim markazi",
    "edu.title": "Apnoe haqida muhim bilimlar",
    "edu.sub": "Tasdiqlangan tibbiy manbalarga asoslangan, tushunarli tilda yozilgan maqolalar.",
    "edu.read": "Maqolani o'qish",

    "exp.eyebrow": "Bizning shifokorlarimiz",
    "exp.title": "Tajribali mutaxassislar jamoasi",
    "exp.sub": "Pulmonologiya, otolaringologiya va uyqu tibbiyoti bo'yicha sertifikatlangan shifokorlar.",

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
    "nav.learn": "Узнать",
    "nav.symptoms": "Симптомы",
    "nav.treatment": "Лечение",
    "nav.clinic": "Клиника",
    "nav.contact": "Контакты",
    "nav.quiz": "Тест на сон",

    "mega.learn.title": "Узнайте об апноэ",
    "mega.learn.desc": "Основы, причины и факторы риска.",
    "mega.symptoms.title": "Распознайте симптомы",
    "mega.symptoms.desc": "Храп, усталость, дневная сонливость.",
    "mega.treatment.title": "Варианты лечения",
    "mega.treatment.desc": "CPAP, BiPAP, хирургия и образ жизни.",
    "mega.clinic.title": "Наша клиника",
    "mega.clinic.desc": "Современная сомнологическая лаборатория в Ташкенте.",

    "hero.eyebrow": "Центр апноэ сна в Ташкенте",
    "hero.title": "Хороший сон — для лучшей жизни.",
    "hero.sub": "Apnolog.uz — авторитетный источник информации и помощи по диагностике и лечению апноэ сна в Узбекистане.",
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
