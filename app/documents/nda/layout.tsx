import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Про Нерозголошення (NDA) для ФОП та IT - Конструктор PDF 2027",
  description: "★ Створіть договір NDA (про нерозголошення конфіденційної інформації) за 2 хвилини ★ Ідеально для IT, фрілансу та бізнесу ★ Безкоштовна генерація PDF 2027",
  keywords: "договір NDA зразок 2027, договір про нерозголошення Україна, шаблон NDA для ФОП, конфіденційність договір PDF",
  openGraph: {
    title: "Договір NDA (про нерозголошення) 2027 - Безкоштовний конструктор PDF",
    description: "Захистіть комерційну таємницю за допомогою юридично перевіреного шаблону NDA для України",
    url: "/documents/nda",
  },
  alternates: getBilingualAlternates("/documents/nda", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору NDA (про нерозголошення)"
        description="Безкоштовний онлайн-генератор договору про нерозголошення конфіденційної інформації (NDA) у PDF для ФОП та IT-компаній."
        url="/documents/nda"
      />
      {children}
      <DocumentSeoFaq slug="nda" />
    </>
  );
}
