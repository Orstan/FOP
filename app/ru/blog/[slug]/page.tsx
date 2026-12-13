import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calculator, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BILINGUAL_BLOG_SLUGS, getBilingualAlternates } from "@/lib/i18n-routes";
import { RU_BLOG_ARTICLES } from "@/lib/ru-blog-data";
import { ArticleStructuredData, FAQStructuredData } from "@/components/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BILINGUAL_BLOG_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = RU_BLOG_ARTICLES[slug];
  if (!article) return { title: "Статья не найдена" };

  return {
    title: article.metaTitle,
    description: article.description,
    keywords: article.keywords,
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      type: "article",
      url: `/ru/blog/${slug}`,
      locale: "ru_UA",
      publishedTime: article.datePublished,
    },
    alternates: getBilingualAlternates(`/blog/${slug}`, "ru"),
  };
}

export default async function RuBlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = RU_BLOG_ARTICLES[slug];
  if (!article) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ArticleStructuredData
        title={article.title}
        description={article.description}
        datePublished={article.datePublished}
        inLanguage="ru-UA"
      />
      {article.faqs.length > 0 && <FAQStructuredData questions={article.faqs} />}

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Link
          href="/ru/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад в блог
        </Link>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full font-medium">
              {article.category}
            </span>
            <time dateTime={article.datePublished} className="text-sm text-gray-500 dark:text-gray-400">
              Обновлено: декабрь 2026
            </time>
            <span className="text-sm text-gray-500 dark:text-gray-400">• {article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
            {article.title}
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">{article.lead}</p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          {article.sections.map((sec, i) => (
            <section key={i}>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {sec.heading}
              </h2>
              {sec.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 mb-4">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx} className="text-gray-700 dark:text-gray-300">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="overflow-x-auto my-6 not-prose">
                  <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                      <tr>
                        {sec.table.headers.map((h, idx) => (
                          <th key={idx} className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx === sec.table!.rows.length - 1 ? "bg-green-50/60 dark:bg-green-950/30 font-semibold" : ""}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="border border-gray-300 dark:border-gray-700 px-4 py-3">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {article.faqs.length > 0 && (
          <section className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Частые вопросы</h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
                  <h3 className="flex items-start gap-2 font-semibold text-gray-900 dark:text-gray-100 mb-1.5">
                    <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 pl-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calculator className="h-5 w-5 text-blue-600" />
                Калькулятор налогов ФОП 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/ru/calculators/fop-tax">
                  Рассчитать налоги онлайн <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Конструктор документов (PDF)</CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/ru/documents">
                  Создать договор или акт <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
