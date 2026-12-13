import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Комісії для ФОП (Продаж Товарів) - Конструктор PDF 2027",
  description: "★ Безкоштовний конструктор договору комісії для ФОП, дропшипінгу та посередництва ★ Актуальний зразок 2027 року згідно з ЦКУ ★ Генерація PDF за 2 хвилини",
  keywords: "договір комісії зразок 2027, договір комісії ФОП дропшипінг, шаблон договору комісії PDF Україна",
  openGraph: {
    title: "Договір комісії 2027 - Безкоштовний конструктор PDF для ФОП",
    description: "Створіть договір комісії для посередницької торгівлі та дропшипінгу онлайн безкоштовно",
    url: "/documents/commission",
  },
  alternates: getBilingualAlternates("/documents/commission", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору комісії для ФОП"
        description="Безкоштовний онлайн-генератор договору комісії у PDF для підприємців та дропшиперів України."
        url="/documents/commission"
      />
      {children}
      <DocumentSeoFaq slug="commission" />
    </>
  );
}
