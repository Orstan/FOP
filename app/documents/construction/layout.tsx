import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Будівельного Підряду для ФОП - Безкоштовний Конструктор PDF 2027",
  description: "★ Готовий шаблон договору будівельного підряду та ремонтних робіт для ФОП 2027 ★ Кошторис, строки, гарантії ★ Миттєве збереження в PDF безкоштовно",
  keywords: "договір будівельного підряду зразок 2027, договір на ремонтні роботи ФОП, шаблон підряду PDF Україна",
  openGraph: {
    title: "Договір будівельного підряду 2027 - Конструктор PDF для ФОП",
    description: "Створіть договір на будівельні чи ремонтні роботи онлайн за 2 хвилини",
    url: "/documents/construction",
  },
  alternates: getBilingualAlternates("/documents/construction", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору будівельного підряду"
        description="Безкоштовний онлайн-генератор договору будівельного підряду та ремонтних робіт у PDF."
        url="/documents/construction"
      />
      {children}
      <DocumentSeoFaq slug="construction" />
    </>
  );
}
