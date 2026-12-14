import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BILINGUAL_BLOG_SLUGS, getBilingualAlternates } from "@/lib/i18n-routes";
import { RU_BLOG_ARTICLES } from "@/lib/ru-blog-data";

export const metadata: Metadata = {
  title: "Блог для ФОП Украины 2027 — Налоги, Лимиты, Календарь, Отчетность и Инструкции",
  description:
    "★ Экспертные статьи для ФОП Украины на русском языке ★ Налоги и лимиты 2027 ★ Налоговый календарь ★ Военный сбор ★ Как открыть ФОП через Дию",
  keywords: "блог ФОП Украина 2027, налоги ФОП 2027, лимиты ФОП 2027, календарь ФОП 2027, отчетность ФОП",
  alternates: getBilingualAlternates("/blog", "ru"),
};

export default function RuBlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-5xl">
        <div className="mb-8 sm:mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            База знаний для ФОП Украины 2027
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Актуальные налоговые ставки 2027, календарь дедлайнов, отчетность и пошаговые инструкции для украинских предпринимателей
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {BILINGUAL_BLOG_SLUGS.map((slug) => {
            const post = RU_BLOG_ARTICLES[slug];
            return (
              <Card
                key={slug}
                className="h-full flex flex-col justify-between border-2 hover:border-blue-500 dark:hover:border-blue-400 transition-all hover:shadow-lg dark:bg-gray-900"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-xl leading-snug">{post.title}</CardTitle>
                  <CardDescription className="pt-1">{post.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/ru/blog/${slug}`}>
                      Читать статью <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 p-6 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400 shrink-0" />
            <p className="text-sm text-blue-900 dark:text-blue-200">
              Больше 80+ узкопрофильных статей (РРО, ВЭД, банки, проверки, мобилизация) доступно в украинской версии блога.
            </p>
          </div>
          <Button asChild size="sm" variant="outline" className="shrink-0">
            <Link href="/blog">Перейти в UA блог →</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
