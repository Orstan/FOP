import Link from "next/link";
import type { Metadata } from "next";
import { Calculator, TrendingUp, AlertCircle, Calendar, Wallet, PieChart, DollarSign, Target, BarChart, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getBilingualAlternates } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  title: "Бесплатные Калькуляторы для ФОП Украины 2027 — Налоги, ЕСВ, Зарплата, Пеня, Растаможка",
  description:
    "★ 10 умных онлайн-калькуляторов для украинских предпринимателей на 2027 и 2026 годы ★ Налоги ФОП 1–3 групп ★ ЕСВ ★ Зарплата ★ Пеня ★ Отпускные ★ Маржа ★ ROI ★ Растаможка авто",
  keywords:
    "калькулятор налогов ФОП 2027 Украина, калькулятор ЕСВ 2027, калькулятор зарплаты Украина 2027, расчет пени НБУ, растаможка авто Украина 2027",
  alternates: getBilingualAlternates("/calculators", "ru"),
};

export default function RuCalculatorsPage() {
  const calculators = [
    {
      title: "Калькулятор налогов ФОП 2027",
      description: "Расчет Единого налога, Военного сбора и ЕСВ для 1, 2 и 3 групп ФОП (переключатель 2027/2026)",
      icon: Calculator,
      href: "/ru/calculators/fop-tax",
    },
    {
      title: "Калькулятор ЕСВ 2027",
      description: "Минимальный (2 100,12 грн) и максимальный ЕСВ (20 МЗП) для предпринимателей Украины",
      icon: TrendingUp,
      href: "/ru/calculators/esv",
    },
    {
      title: "Калькулятор зарплаты 2027",
      description: "Чистая зарплата на руки (НДФЛ 18% + ВС 5%) и полная стоимость для работодателя (ЕСВ 22%)",
      icon: Wallet,
      href: "/ru/calculators/salary",
    },
    {
      title: "Калькулятор пени и штрафов",
      description: "Расчет налоговой (120% учетной ставки НБУ 16,5%) и коммерческой пени",
      icon: AlertCircle,
      href: "/ru/calculators/penalty",
    },
    {
      title: "Калькулятор отпускных 2027",
      description: "Расчет среднедневной зарплаты, суммы отпускных и удержаний для сотрудников",
      icon: Calendar,
      href: "/ru/calculators/vacation",
    },
    {
      title: "Калькулятор маржи и наценки",
      description: "Быстрый расчет маржинальности, наценки и чистой прибыли с товара",
      icon: PieChart,
      href: "/ru/calculators/margin",
    },
    {
      title: "Калькулятор Cash Flow",
      description: "Денежный поток, рентабельность и типовые расходы ФОП",
      icon: DollarSign,
      href: "/ru/calculators/cash-flow",
    },
    {
      title: "ROI калькулятор",
      description: "Оценка окупаемости инвестиций и рекламных кампаний",
      icon: Target,
      href: "/ru/calculators/roi",
    },
    {
      title: "Break-Even калькулятор",
      description: "Расчет точки безубыточности и минимального объема продаж",
      icon: BarChart,
      href: "/ru/calculators/break-even",
    },
    {
      title: "Калькулятор растаможки авто 2027",
      description: "Пошлина, акцизный сбор и НДС 20% при ввозе авто в Украину",
      icon: Car,
      href: "/ru/calculators/customs",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            Калькуляторы для ФОП Украины 2027
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            10 бесплатных онлайн-калькуляторов для расчета налогов, ЕСВ, зарплаты, пени и финансов бизнеса по законодательству Украины
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {calculators.map((calc) => {
            const Icon = calc.icon;
            return (
              <Card
                key={calc.href}
                className="h-full flex flex-col justify-between border-2 hover:border-blue-500 dark:hover:border-blue-400 transition-all hover:shadow-lg dark:bg-gray-900"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl">{calc.title}</CardTitle>
                  <CardDescription>{calc.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={calc.href}>Открыть калькулятор</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-10 sm:mt-12 dark:bg-gray-900">
          <CardHeader className="text-center sm:text-left">
            <CardTitle>Почему наши калькуляторы?</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">100%</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Бесплатно и без регистрации</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">2027</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Актуальные ставки (МЗП 9 546 грн, ЕСВ 2 100,12 грн)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">24/7</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Все расчеты локально в браузере</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
