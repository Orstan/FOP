import Link from "next/link";
import type { Metadata } from "next";
import { FileText, Calculator, BookOpen, ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OrganizationStructuredData, ToolStructuredData } from "@/components/structured-data";
import { DonationWidget } from "@/components/donation-widget";
import { AIHeroButton, AICardButton } from "@/components/ai/ai-hero-button";
import { getBilingualAlternates } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  title: "ФОП Помощник — Бесплатные Калькуляторы Налогов 2027 и Документы PDF для ФОП Украины",
  description:
    "★ Бесплатный конструктор договоров, актов, счетов для ФОП Украины ★ Калькуляторы налогов ФОП 2027, ЕСВ, зарплаты, пени ★ Актуальные лимиты и ставки 2027 года",
  alternates: getBilingualAlternates("/", "ru"),
};

export default function RuHomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <OrganizationStructuredData />
      <ToolStructuredData
        name="ФОП Помощник — калькуляторы и конструктор документов для ФОП Украины"
        description="Бесплатные онлайн-калькуляторы налогов ФОП 2027, ЕСВ, зарплаты и 14 шаблонов договоров и актов в PDF для предпринимателей Украины."
        url="/ru"
        inLanguage="ru-UA"
      />

      <main>
        <section className="py-12 sm:py-20 px-4">
          <div className="container mx-auto max-w-6xl text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6 leading-tight">
              Все для ФОП Украины:<br />
              <span className="text-blue-600 dark:text-blue-400">от калькулятора до договора</span><br />
              за 2 минуты
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
              Бесплатный конструктор документов (PDF), умные калькуляторы налогов 2027/2026 и экспертные гиды для украинских предпринимателей
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-sm sm:max-w-none mx-auto">
              <AIHeroButton />
              <Button size="lg" asChild className="text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto" variant="outline">
                <Link href="/ru/documents">
                  <Download className="mr-2 h-5 w-5" />
                  Создать документ
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto">
                <Link href="/ru/calculators">
                  <Calculator className="mr-2 h-5 w-5" />
                  Рассчитать налоги 2027
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-16 px-4 bg-white dark:bg-gray-950">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 dark:text-gray-100">
              Инструменты для вашего бизнеса в Украине
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {/* Карточка 1: AI-Помощник */}
              <Card className="h-full border-2 border-indigo-500/50 hover:border-indigo-600 dark:border-indigo-500/40 dark:hover:border-indigo-400 transition-all hover:shadow-xl dark:bg-gray-900 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-indigo-600 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-xs">
                  AI 2027
                </div>
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center mb-3 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                    <Sparkles className="h-6 w-6 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                  </div>
                  <CardTitle>AI-Помощник ФОП</CardTitle>
                  <CardDescription>Умный онлайн-консультант по налогам и законам</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Ставки налогов и ЕСВ 2027</li>
                    <li>• РРО, ПРРО и лимиты дохода</li>
                    <li>• Открытие и закрытие в Дие</li>
                    <li>• ВЭД, валюта и инвойсы для IT</li>
                    <li>• Голосовой ввод вопроса</li>
                  </ul>
                  <AICardButton />
                </CardContent>
              </Card>

              {/* Карточка 2: Конструктор документов */}
              <Card className="h-full border-2 hover:border-blue-600 dark:hover:border-blue-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
                    <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>Конструктор документов</CardTitle>
                  <CardDescription>Заполните форму — скачайте готовый PDF бесплатно</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Договор оказания услуг для ФОП</li>
                    <li>• Акт выполненных работ</li>
                    <li>• Счет-фактура (Invoice)</li>
                    <li>• Договор аренды и NDA</li>
                    <li>• Трудовой договор и еще 9 шаблонов</li>
                  </ul>
                  <Button asChild className="w-full">
                    <Link href="/ru/documents">
                      Выбрать документ <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Карточка 3: Умные калькуляторы */}
              <Card className="h-full border-2 hover:border-green-600 dark:hover:border-green-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-3">
                    <Calculator className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle>Умные калькуляторы 2027</CardTitle>
                  <CardDescription>Точные расчеты налогов и платежей ФОП (2027/2026)</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Налоги ФОП 1, 2, 3 групп (ЕН + ВС + ЕСВ)</li>
                    <li>• Калькулятор ЕСВ (2 100,12 грн/мес)</li>
                    <li>• Калькулятор зарплаты и отпускных</li>
                    <li>• Пеня и штрафы (ставка НБУ 16,5%)</li>
                    <li>• Маржа, ROI, Cash Flow, растаможка</li>
                  </ul>
                  <Button asChild className="w-full" variant="default">
                    <Link href="/ru/calculators">
                      Рассчитать <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Карточка 4: База знаний */}
              <Card className="h-full border-2 hover:border-purple-600 dark:hover:border-purple-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-3">
                    <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle>База знаний 2027</CardTitle>
                  <CardDescription>Актуальные гиды, лимиты и дедлайны для ФОП</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Налоги и лимиты ФОП в 2027 году</li>
                    <li>• Налоговый календарь ФОП 2027</li>
                    <li>• Военный сбор для 1–3 групп 2027</li>
                    <li>• Отчетность и декларации 2027</li>
                    <li>• Открытие ФОП через Дию за 10 минут</li>
                  </ul>
                  <Button asChild className="w-full" variant="default">
                    <Link href="/ru/blog">
                      Читать статьи <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <DonationWidget />
          </div>
        </section>

        <section className="py-12 sm:py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Почему выбирают ФОП Помощник?</h2>
            <p className="text-base sm:text-xl mb-8 text-blue-100 dark:text-blue-200">
              Простота, точность и конфиденциальность для вашего бизнеса
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-100">Бесплатно и без регистрации</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2 мин</div>
                <div className="text-blue-100">Создание готового PDF</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2027</div>
                <div className="text-blue-100">Актуальные ставки и лимиты</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
