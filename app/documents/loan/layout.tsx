import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Позики (Поворотної Фінансової Допомоги) - Конструктор PDF 2027",
  description: "★ Безкоштовний генератор договору безвідсоткової позики або поворотної фіндопомоги для ФОП та фізосіб ★ Актуальний зразок 2027 року ★ Завантаження PDF онлайн",
  keywords: "договір позики зразок 2027, поворотна фінансова допомога ФОП, договір безвідсоткової позики PDF Україна",
  openGraph: {
    title: "Договір позики 2027 - Безкоштовний конструктор PDF",
    description: "Створіть юридично коректний договір позики або поворотної фінансової допомоги за 2 хвилини",
    url: "/documents/loan",
  },
  alternates: getBilingualAlternates("/documents/loan", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору позики (поворотної фіндопомоги)"
        description="Безкоштовний онлайн-генератор договору позики та поворотної фінансової допомоги у форматі PDF."
        url="/documents/loan"
      />
      {children}
      <DocumentSeoFaq slug="loan" />
    </>
  );
}
