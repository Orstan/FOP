import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, HelpCircle, Info } from "lucide-react";
import { BILINGUAL_DOCUMENT_SLUGS, getBilingualAlternates } from "@/lib/i18n-routes";
import { RU_DOCUMENTS_DATA } from "@/lib/ru-documents-data";
import { RuDocumentEmbed } from "@/components/ru/ru-document-embed";
import { ToolStructuredData, FAQStructuredData } from "@/components/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BILINGUAL_DOCUMENT_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = RU_DOCUMENTS_DATA[slug];
  if (!doc) return { title: "Документ не найден" };

  return {
    title: doc.metaTitle,
    description: doc.description,
    keywords: doc.keywords,
    openGraph: {
      title: doc.metaTitle,
      description: doc.description,
      url: `/ru/documents/${slug}`,
      locale: "ru_UA",
    },
    alternates: getBilingualAlternates(`/documents/${slug}`, "ru"),
  };
}

export default async function RuDocumentPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = RU_DOCUMENTS_DATA[slug];
  if (!doc) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ToolStructuredData
        name={doc.name}
        description={doc.description}
        url={`/ru/documents/${slug}`}
        inLanguage="ru-UA"
      />
      <FAQStructuredData questions={doc.faqs} />

      <div className="container mx-auto px-4 pt-10 pb-6 max-w-6xl">
        <Link
          href="/ru/documents"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mb-5"
        >
          <ArrowLeft className="h-4 w-4" />
          Все 14 шаблонов документов
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          {doc.name} (Украина 2027) — бесплатный конструктор PDF
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-5 max-w-4xl">
          {doc.summary}
        </p>

        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 flex items-start gap-3 mb-6">
          <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900 dark:text-blue-200">
            <strong>Обратите внимание:</strong> конструктор ниже формирует официальный PDF-документ на <strong>украинском языке</strong> — в соответствии с требованиями Налоговой службы (ГНС) и банков Украины. Все данные обрабатываются локально в вашем браузере.
          </p>
        </div>

        <RuDocumentEmbed slug={slug} />
      </div>

      <section className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 px-4 mt-8">
        <div className="container mx-auto max-w-6xl space-y-8">
          <div className="bg-white dark:bg-gray-950/60 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              На что обратить внимание при оформлении ({doc.name})
            </h2>
            <ul className="space-y-2.5">
              {doc.keyPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {doc.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-950/60 border border-gray-200 dark:border-gray-800 rounded-xl p-5"
              >
                <h3 className="flex items-start gap-2 text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
