import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Франчайзингу (Комерційної Концесії) - Конструктор PDF 2027",
  description: "★ Безкоштовний конструктор договору франчайзингу / комерційної концесії для ФОП та бізнесу в Україні 2027 ★ Роялті, паушальний внесок, права на ТМ ★ Генерація PDF",
  keywords: "договір франчайзингу зразок 2027, договір комерційної концесії Україна, франшиза договір PDF ФОП",
  openGraph: {
    title: "Договір франчайзингу 2027 - Безкоштовний конструктор PDF",
    description: "Створіть шаблон договору комерційної концесії (франшизи) для бізнесу в Україні",
    url: "/documents/franchise",
  },
  alternates: getBilingualAlternates("/documents/franchise", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору франчайзингу"
        description="Безкоштовний онлайн-генератор договору франчайзингу (комерційної концесії) у PDF."
        url="/documents/franchise"
      />
      {children}
      <DocumentSeoFaq slug="franchise" />
    </>
  );
}
