import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Рахунок-Фактура (Invoice) для ФОП - Безкоштовний Генератор PDF 2027",
  description: "★ Створіть рахунок-фактуру (рахунок на оплату / Invoice) для ФОП за 1 хвилину ★ Підтримка IBAN та реквізитів ★ Автоматичний підрахунок суми ★ Завантаження PDF безкоштовно",
  keywords: "рахунок-фактура ФОП 2027, рахунок на оплату зразок, генератор інвойсу онлайн, invoice ФОП PDF, бланк рахунку Україна",
  openGraph: {
    title: "Рахунок-фактура (Invoice) 2027 - Генератор PDF для ФОП",
    description: "Безкоштовний онлайн-конструктор рахунків на оплату та інвойсів для українських підприємців",
    url: "/documents/invoice",
  },
  alternates: getBilingualAlternates("/documents/invoice", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Генератор рахунку-фактури (Invoice) для ФОП"
        description="Безкоштовний онлайн-інструмент для створення рахунків на оплату та інвойсів у PDF для ФОП України."
        url="/documents/invoice"
      />
      {children}
      <DocumentSeoFaq slug="invoice" />
    </>
  );
}
