import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";
import { DocumentSeoFaq } from "@/components/document-seo-faq";

export const metadata: Metadata = {
  title: "Договір Перевезення Вантажів для ФОП - Безкоштовний Конструктор PDF 2027",
  description: "★ Актуальний зразок договору вантажоперевезення для ФОП-перевізників та експедиторів 2027 ★ Відповідальність сторін, маршрут, оплата ★ Завантаження в PDF безкоштовно",
  keywords: "договір перевезення вантажів зразок 2027, договір вантажоперевезення ФОП, транспортні послуги договір PDF",
  openGraph: {
    title: "Договір перевезення вантажів 2027 - Конструктор PDF для ФОП",
    description: "Безкоштовний генератор договору на вантажоперевезення в Україні",
    url: "/documents/transportation",
  },
  alternates: getBilingualAlternates("/documents/transportation", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Конструктор договору перевезення вантажів"
        description="Безкоштовний онлайн-генератор договору вантажоперевезення у PDF для ФОП та логістики."
        url="/documents/transportation"
      />
      {children}
      <DocumentSeoFaq slug="transportation" />
    </>
  );
}
