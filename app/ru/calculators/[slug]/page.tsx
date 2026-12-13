import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { BILINGUAL_CALCULATOR_SLUGS, getBilingualAlternates } from "@/lib/i18n-routes";
import { RU_CALCULATORS_DATA } from "@/lib/ru-calculators-data";
import { RuCalculatorWidget } from "@/components/ru/ru-calculator-widgets";
import { ToolStructuredData, FAQStructuredData } from "@/components/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BILINGUAL_CALCULATOR_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = RU_CALCULATORS_DATA[slug];
  if (!data) return { title: "Калькулятор не найден" };

  return {
    title: data.metaTitle,
    description: data.description,
    keywords: data.keywords,
    openGraph: {
      title: data.metaTitle,
      description: data.description,
      url: `/ru/calculators/${slug}`,
      locale: "ru_UA",
    },
    alternates: getBilingualAlternates(`/calculators/${slug}`, "ru"),
  };
}

export default async function RuCalculatorPage({ params }: PageProps) {
  const { slug } = await params;
  const data = RU_CALCULATORS_DATA[slug];
  if (!data) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ToolStructuredData
        name={data.title}
        description={data.description}
        url={`/ru/calculators/${slug}`}
        category="FinanceApplication"
        inLanguage="ru-UA"
      />
      {data.faqs.length > 0 && <FAQStructuredData questions={data.faqs} />}

      <main className="container mx-auto px-4 py-10 max-w-5xl">
        <Link
          href="/ru/calculators"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Все калькуляторы ФОП
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            {data.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">{data.subtitle}</p>
        </div>

        <RuCalculatorWidget slug={slug} />

        {data.faqs.length > 0 && (
          <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Частые вопросы ({data.title})
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5"
                >
                  <h3 className="flex items-start gap-2 font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
