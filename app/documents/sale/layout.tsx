import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Купівлі-Продажу / Поставки Товарів для ФОП - Генератор PDF 2027",
  description: "★ Створіть договір купівлі-продажу або поставки товару для ФОП онлайн ★ Актуальний юридичний шаблон 2027 року ★ Миттєва генерація PDF без реєстрації",
  keywords: "договір купівлі-продажу зразок 2027, договір поставки товару ФОП, шаблон договору купівлі-продажу PDF Україна",
  openGraph: {
    title: "Договір купівлі-продажу 2027 - Конструктор PDF для ФОП",
    description: "Безкоштовний онлайн-конструктор договору купівлі-продажу та поставки товарів в Україні",
    url: "/documents/sale",
  },
  alternates: getBilingualAlternates("/documents/sale", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору купівлі-продажу для ФОП"
        description="Безкоштовний онлайн-генератор договору купівлі-продажу та поставки товарів у форматі PDF."
        url="/documents/sale"
      />
      {children}
      <DocumentSeoFaq slug="sale" />
    </>
  );
}
