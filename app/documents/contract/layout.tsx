import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Надання Послуг для ФОП - Безкоштовний Конструктор 2027",
  description: "★ Створіть професійний договір надання послуг за 2 хвилини ★ Юридично перевірений шаблон ★ Попередній перегляд ★ Генерація PDF ★ Для ФОП 1–3 груп ★ Актуальний зразок 2027 року",
  keywords: "договір надання послуг зразок 2027, договір для ФОП, шаблон договору, конструктор договорів онлайн, договір підряду PDF",
  openGraph: {
    title: "Договір надання послуг 2027 - Безкоштовний конструктор PDF для ФОП",
    description: "Безкоштовне створення професійного договору надання послуг для ФОП у форматі PDF за 2 хвилини",
    url: "/documents/contract",
  },
  alternates: getBilingualAlternates("/documents/contract", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору надання послуг для ФОП"
        description="Безкоштовний онлайн-генератор договору надання послуг у форматі PDF для фізичних осіб-підприємців України (актуальний на 2027 рік)."
        url="/documents/contract"
      />
      {children}
      <DocumentSeoFaq slug="contract" />
    </>
  );
}
