import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Відповідального Зберігання для ФОП - Конструктор PDF 2027",
  description: "★ Безкоштовний конструктор договору відповідального зберігання товару на складі 2027 ★ Для ФОП, фулфілменту та інтернет-магазинів ★ Генерація PDF онлайн",
  keywords: "договір відповідального зберігання зразок 2027, договір зберігання товару ФОП, складське зберігання договір PDF",
  openGraph: {
    title: "Договір відповідального зберігання 2027 - Конструктор PDF",
    description: "Створіть договір складського або відповідального зберігання товару онлайн безкоштовно",
    url: "/documents/storage",
  },
  alternates: getBilingualAlternates("/documents/storage", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору відповідального зберігання"
        description="Безкоштовний онлайн-генератор договору відповідального зберігання товарів у PDF."
        url="/documents/storage"
      />
      {children}
      <DocumentSeoFaq slug="storage" />
    </>
  );
}
