import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Трудовий Договір ФОП із Працівником - Безкоштовний Конструктор PDF 2027",
  description: "★ Актуальний шаблон трудового договору між ФОП та найманим працівником у 2027 році ★ Відповідність КЗпП України ★ Швидке заповнення та генерація PDF безкоштовно",
  keywords: "трудовий договір ФОП з працівником 2027, зразок трудового договору Україна, найм працівника ФОП PDF",
  openGraph: {
    title: "Трудовий договір ФОП із працівником 2027 - Конструктор PDF",
    description: "Безкоштовний онлайн-конструктор трудового договору для ФОП згідно з КЗпП України",
    url: "/documents/employment",
  },
  alternates: getBilingualAlternates("/documents/employment", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор трудового договору для ФОП"
        description="Безкоштовний онлайн-генератор трудового договору між ФОП та працівником у PDF."
        url="/documents/employment"
      />
      {children}
      <DocumentSeoFaq slug="employment" />
    </>
  );
}
