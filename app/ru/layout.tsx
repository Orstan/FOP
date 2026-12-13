import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "ФОП Помощник — Бесплатные Документы и Калькуляторы для ФОП Украины 2027",
    template: "%s | ФОП Помощник",
  },
  description:
    "★ Бесплатный конструктор договоров, актов, счетов (PDF) для ФОП Украины ★ Калькуляторы налогов ФОП 2027, ЕСВ, зарплаты, пени ★ Актуальные ставки и лимиты 2027",
  keywords: [
    "ФОП Украина 2027",
    "калькулятор налогов ФОП 2027",
    "единый налог 2027",
    "ЕСВ 2027 Украина",
    "лимиты ФОП 2027",
    "военный сбор ФОП 2027",
    "договор оказания услуг ФОП",
    "акт выполненных работ PDF",
    "счет-фактура ФОП",
  ],
  openGraph: {
    type: "website",
    locale: "ru_UA",
    alternateLocale: ["uk_UA"],
    url: "https://www.fop-help.com/ru",
    siteName: "ФОП Помощник",
    title: "ФОП Помощник — Все для предпринимателя Украины 2027",
    description:
      "Бесплатные калькуляторы налогов ФОП 2027, конструктор договоров, актов и счетов в PDF без регистрации.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ФОП Помощник — Документы и калькуляторы для предпринимателей Украины",
      },
    ],
  },
};

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ru">{children}</div>;
}
