import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import type { Metadata } from "next";
import { FileText, Calculator, BookOpen, ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OrganizationStructuredData, WebApplicationStructuredData, WebSiteStructuredData } from "@/components/structured-data";
import { DonationWidget } from "@/components/donation-widget";
import { AIHeroButton, AICardButton } from "@/components/ai/ai-hero-button";

export const metadata: Metadata = {
  alternates: getBilingualAlternates("/", "uk"),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <OrganizationStructuredData />
      <WebSiteStructuredData />
      <WebApplicationStructuredData />

      <main>
        <section className="py-12 sm:py-20 px-4">
          <div className="container mx-auto max-w-6xl text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6 leading-tight">
              Все для ФОП:<br />
              <span className="text-blue-600 dark:text-blue-400">від калькулятора до договору</span><br />
              за 2 хвилини
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
              Безкоштовний конструктор документів, розумні калькулятори податків та експертні статті для українських підприємців
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-sm sm:max-w-none mx-auto">
              <AIHeroButton />
              <Button size="lg" asChild className="text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto" variant="outline">
                <Link href="/documents">
                  <Download className="mr-2 h-5 w-5" />
                  Створити документ
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto">
                <Link href="/calculators">
                  <Calculator className="mr-2 h-5 w-5" />
                  Розрахувати податки
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-16 px-4 bg-white dark:bg-gray-950">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 dark:text-gray-100">Інструменти для вашого бізнесу</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {/* Картка 1: AI-Помічник */}
              <Card className="h-full border-2 border-indigo-500/50 hover:border-indigo-600 dark:border-indigo-500/40 dark:hover:border-indigo-400 transition-all hover:shadow-xl dark:bg-gray-900 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-indigo-600 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-xs">
                  AI 2027
                </div>
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center mb-3 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                    <Sparkles className="h-6 w-6 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                  </div>
                  <CardTitle>AI-Помічник ФОП</CardTitle>
                  <CardDescription>Розумний онлайн-консультант з податків та законів</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Ставки податків та ЄСВ 2027</li>
                    <li>• РРО, ПРРО та ліміти доходу</li>
                    <li>• Відкриття та закриття в Дії</li>
                    <li>• ЗЕД, валюта та інвойси для IT</li>
                    <li>• Голосовий ввід українською</li>
                  </ul>
                  <AICardButton />
                </CardContent>
              </Card>

              {/* Картка 2: Конструктор документів */}
              <Card className="h-full border-2 hover:border-blue-600 dark:hover:border-blue-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
                    <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>Конструктор документів</CardTitle>
                  <CardDescription>Заповніть форму — отримайте готовий PDF безкоштовно</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Договір надання послуг</li>
                    <li>• Акт виконаних робіт</li>
                    <li>• Рахунок-фактура (Invoice)</li>
                    <li>• Договір оренди житла/авто</li>
                    <li>• Трудовий договір</li>
                  </ul>
                  <Button asChild className="w-full">
                    <Link href="/documents">
                      Обрати документ <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Картка 3: Розумні калькулятори */}
              <Card className="h-full border-2 hover:border-green-600 dark:hover:border-green-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-3">
                    <Calculator className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle>Розумні калькулятори</CardTitle>
                  <CardDescription>Точні розрахунки податків та платежів для ФОП</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Єдиний податок за групами</li>
                    <li>• ЄСВ (Єдиний соціальний внесок)</li>
                    <li>• Калькулятор зарплати</li>
                    <li>• Маржа та ROI</li>
                    <li>• Cash Flow та Break-Even</li>
                  </ul>
                  <Button asChild className="w-full" variant="default">
                    <Link href="/calculators">
                      Розрахувати <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Картка 4: База знань */}
              <Card className="h-full border-2 hover:border-purple-600 dark:hover:border-purple-400 transition-all hover:shadow-lg dark:bg-gray-900 flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-3">
                    <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle>База знань</CardTitle>
                  <CardDescription>Експертні статті та інструкції для підприємців</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 justify-between">
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <li>• Податки та ліміти ФОП у 2027 році</li>
                    <li>• Зміни в податковому законодавстві</li>
                    <li>• Робота з іноземними клієнтами</li>
                    <li>• Юридичні поради</li>
                    <li>• Лайфхаки для бізнесу</li>
                  </ul>
                  <Button asChild className="w-full" variant="default">
                    <Link href="/blog">
                      Читати блог <ArrowRight className="ml-2 h-4 w-4" />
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
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Чому обирають ФОП Помічник?</h2>
            <p className="text-base sm:text-xl mb-8 text-blue-100 dark:text-blue-200">Простота, швидкість і надійність для вашого бізнесу</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-100">Безкоштовно назавжди</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2 хв</div>
                <div className="text-blue-100">Створення документа</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-100">Доступ до всіх інструментів</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
