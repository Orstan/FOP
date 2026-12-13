import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Комерційної Оренди (Офіс, Склад, Магазин) - Конструктор PDF 2027",
  description: "★ Безкоштовний конструктор договору оренди нежитлового приміщення для ФОП та ТОВ ★ Офіс, склад, торгова точка ★ Актуальний зразок 2027 у форматі PDF",
  keywords: "договір оренди нежитлового приміщення 2027, договір оренди офісу зразок, комерційна оренда ФОП, шаблон договору оренди складу PDF",
  openGraph: {
    title: "Договір комерційної оренди 2027 - Конструктор PDF для бізнесу",
    description: "Створіть договір оренди офісу, складу чи магазину для ФОП онлайн безкоштовно",
    url: "/documents/commercial-rent",
  },
  alternates: getBilingualAlternates("/documents/commercial-rent", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору комерційної оренди"
        description="Безкоштовний онлайн-генератор договору оренди нежитлового приміщення (офісу, складу, магазину) у PDF для ФОП та бізнесу."
        url="/documents/commercial-rent"
      />
      {children}
      <DocumentSeoFaq slug="commercial-rent" />
    </>
  );
}
