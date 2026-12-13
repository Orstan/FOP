import { Metadata } from "next";
import Link from "next/link";
import { Target, Heart, Users, Zap, Shield, TrendingUp } from "lucide-react";
import { getBilingualAlternates } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  title: "О проекте — ФОП Помощник",
  description:
    "ФОП Помощник — бесплатный онлайн-сервис для украинских предпринимателей. Создавайте документы в PDF, рассчитывайте налоги 2027, читайте экспертные статьи.",
  openGraph: {
    title: "О проекте ФОП Помощник — миссия и ценности",
    description: "Наша цель — сделать ведение бизнеса в Украине простым и доступным для каждого ФОП",
    url: "/ru/about",
    locale: "ru_UA",
  },
  alternates: getBilingualAlternates("/about", "ru"),
};

export default function RuAboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            О проекте ФОП Помощник
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Ваш надежный партнер в ведении бизнеса в Украине
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2 className="flex items-center gap-3 text-3xl font-bold mb-6">
              <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              Наша миссия
            </h2>
            <p className="text-lg leading-relaxed">
              <strong>ФОП Помощник</strong> создан для того, чтобы сделать ведение бизнеса в Украине
              простым, доступным и понятным каждому предпринимателю. Мы верим, что каждый имеет право на
              легкий старт без лишней бюрократии и затрат на базовые шаблоны.
            </p>

            <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-6 my-8 rounded-r-lg">
              <p className="text-blue-900 dark:text-blue-200 font-semibold mb-2">
                💡 Почему мы это делаем?
              </p>
              <p className="text-blue-800 dark:text-blue-300 mb-0">
                Мы сами прошли путь предпринимателя и знаем, как сложно разбираться с налогами,
                первичными документами и отчетностью. Поэтому собрали все нужные инструменты в одном бесплатном сервисе.
              </p>
            </div>

            <h2 className="flex items-center gap-3 text-3xl font-bold mb-6 mt-12">
              <Zap className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
              Что мы предлагаем
            </h2>

            <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-3">
                  📄 Конструктор документов
                </h3>
                <p className="text-blue-800 dark:text-blue-300">
                  14 шаблонов договоров, актов и счетов за 2 минуты. Просто заполните форму и скачайте готовый PDF.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 p-6 rounded-xl border border-green-200 dark:border-green-800">
                <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-3">
                  🧮 Умные калькуляторы
                </h3>
                <p className="text-green-800 dark:text-green-300">
                  Точный расчет налогов ФОП, ЕСВ, зарплаты и пени по актуальному законодательству 2027 года.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 p-6 rounded-xl border border-purple-200 dark:border-purple-800">
                <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-3">
                  📚 База знаний и AI
                </h3>
                <p className="text-purple-800 dark:text-purple-300">
                  Актуальные гиды по налогам 2027 и встроенный AI-консультант для мгновенных ответов 24/7.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 p-6 rounded-xl border border-orange-200 dark:border-orange-800">
                <h3 className="text-xl font-bold text-orange-900 dark:text-orange-100 mb-3">
                  🔒 Безопасность данных
                </h3>
                <p className="text-orange-800 dark:text-orange-300">
                  Ваши реквизиты и суммы не сохраняются на сервере — все обрабатывается локально в браузере.
                </p>
              </div>
            </div>

            <h2 className="flex items-center gap-3 text-3xl font-bold mb-6 mt-12">
              <Heart className="w-8 h-8 text-red-600 dark:text-red-400" />
              Наши ценности
            </h2>

            <div className="space-y-6 not-prose">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Бесплатность</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Все основные функции бесплатны, без регистрации, подписок и скрытых платежей.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Удобство</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Понятный интерфейс на украинском и русском языках, отлично работающий на смартфонах и ПК.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Актуальность</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Мы оперативно обновляем ставки, лимиты и учетную ставку НБУ при каждом изменении законов.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8 rounded-2xl my-12 not-prose">
              <h2 className="text-3xl font-bold mb-4 text-white">Присоединяйтесь к сообществу!</h2>
              <p className="text-lg mb-6 text-indigo-100">
                Ежемесячно нашими инструментами пользуются тысячи украинских предпринимателей.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/ru"
                  className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
                >
                  Попробовать бесплатно
                </Link>
                <Link
                  href="/ru/contact"
                  className="bg-white/10 backdrop-blur text-white border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  Связаться с нами
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
