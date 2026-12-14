import Link from "next/link";
import type { Metadata } from "next";
import { FileText, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BILINGUAL_DOCUMENT_SLUGS, getBilingualAlternates } from "@/lib/i18n-routes";
import { RU_DOCUMENTS_DATA } from "@/lib/ru-documents-data";

export const metadata: Metadata = {
  title: "Бесплатный Конструктор Документов для ФОП Украины 2027 — Договоры, Акты, Счета PDF",
  description:
    "★ 14 бесплатных онлайн-конструкторов юридических документов для ФОП Украины ★ Договор услуг ★ Акт выполненных работ ★ Счет-фактура ★ Аренда ★ NDA ★ Скачать PDF за 2 минуты",
  keywords:
    "конструктор договоров ФОП Украина 2027, акт выполненных работ PDF, счет-фактура ФОП, договор аренды квартиры Украина, договор NDA образец",
  alternates: getBilingualAlternates("/documents", "ru"),
};

export default function RuDocumentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl">
        <div className="mb-8 sm:mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            Конструктор документов для ФОП Украины (PDF)
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            14 актуальных шаблонов договоров, актов и счетов на 2027 год. Заполните форму онлайн и мгновенно скачайте готовый PDF бесплатно.
          </p>
        </div>

        <div className="mb-6 sm:mb-8 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 flex items-start gap-3 max-w-4xl mx-auto">
          <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-blue-900 dark:text-blue-200">
            <strong>Важно для ФОП Украины:</strong> итоговые PDF-документы формируются на государственном украинском языке — это обязательное требование Налоговой службы (ГНС) и банков Украины для первичных документов.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {BILINGUAL_DOCUMENT_SLUGS.map((slug) => {
            const doc = RU_DOCUMENTS_DATA[slug];
            return (
              <Card
                key={slug}
                className="h-full flex flex-col justify-between border-2 hover:border-blue-500 dark:hover:border-blue-400 transition-all hover:shadow-lg dark:bg-gray-900"
              >
                <CardHeader>
                  <div className="w-11 h-11 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl">{doc.name}</CardTitle>
                  <CardDescription>{doc.shortDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={`/ru/documents/${slug}`}>
                      Создать PDF <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
