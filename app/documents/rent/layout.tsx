import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Оренди Квартири / Житла - Безкоштовний Конструктор PDF 2027",
  description: "★ Готовий шаблон договору оренди квартири чи житлового приміщення в Україні 2027 ★ Захист орендодавця та орендаря ★ Заповнення онлайн та завантаження PDF безкоштовно",
  keywords: "договір оренди квартири зразок 2027, договір оренди житла Україна, шаблон договору оренди PDF, конструктор договору оренди",
  openGraph: {
    title: "Договір оренди житла 2027 - Безкоштовний конструктор PDF",
    description: "Створіть юридично грамотний договір оренди квартири або будинку онлайн за 2 хвилини",
    url: "/documents/rent",
  },
  alternates: getBilingualAlternates("/documents/rent", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору оренди житла"
        description="Безкоштовний онлайн-генератор договору оренди квартири чи житлового приміщення у форматі PDF згідно із законодавством України."
        url="/documents/rent"
      />
      {children}
      <DocumentSeoFaq slug="rent" />
    </>
  );
}
