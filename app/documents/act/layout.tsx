import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Акт Виконаних Робіт (Наданих Послуг) для ФОП - Генератор PDF Онлайн 2027",
  description: "★ Безкоштовний конструктор акту виконаних робіт та наданих послуг для ФОП ★ Актуальний бланк 2027 року ★ Миттєве збереження в PDF ★ Без реєстрації",
  keywords: "акт виконаних робіт зразок 2027, акт наданих послуг ФОП, бланк акту PDF, генератор акту виконаних робіт онлайн",
  openGraph: {
    title: "Акт виконаних робіт 2027 - Безкоштовний генератор PDF для ФОП",
    description: "Створіть та завантажте юридично коректний акт приймання-передачі виконаних робіт або наданих послуг за 1 хвилину",
    url: "/documents/act",
  },
  alternates: getBilingualAlternates("/documents/act", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Генератор акту виконаних робіт для ФОП"
        description="Безкоштовний онлайн-конструктор акту виконаних робіт / наданих послуг у форматі PDF для українських підприємців."
        url="/documents/act"
      />
      {children}
      <DocumentSeoFaq slug="act" />
    </>
  );
}
