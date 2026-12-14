import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { Calculator, TrendingUp, AlertCircle, Calendar, Wallet, PieChart, DollarSign, Target, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Безкоштовні Калькулятори для ФОП - Податки, ЄСВ, Зарплата, ROI, Розмитнення 2027",
  description: "★ 10 розумних калькуляторів для українських підприємців ★ Розрахунок податків ФОП ★ Зарплата ★ Маржа ★ Cash Flow ★ ROI ★ Break-Even ★ Розмитнення авто ★ Точні розрахунки згідно з законодавством 2027",
  keywords: "калькулятор податків ФОП 2027, розрахунок ЄСВ 2027, калькулятор зарплати, маржа, ROI, break-even, cash flow, розмитнення авто, податки підприємця 2027",
  openGraph: {
    title: "10 Калькуляторів для ФОП - Розрахунок податків, фінансів та розмитнення авто онлайн",
    description: "Безкоштовні калькулятори податків, зарплати, маржі, ROI, cash flow, розмитнення авто для українських підприємців",
    url: "/calculators",
  },
  alternates: getBilingualAlternates("/calculators", "uk"),
};

const COLOR_STYLES: Record<string, { border: string; bg: string; text: string }> = {
  green: {
    border: "hover:border-green-600 dark:hover:border-green-400",
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-600 dark:text-green-400",
  },
  blue: {
    border: "hover:border-blue-600 dark:hover:border-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
    text: "text-blue-600 dark:text-blue-400",
  },
  indigo: {
    border: "hover:border-indigo-600 dark:hover:border-indigo-400",
    bg: "bg-indigo-100 dark:bg-indigo-900/30",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  purple: {
    border: "hover:border-purple-600 dark:hover:border-purple-400",
    bg: "bg-purple-100 dark:bg-purple-900/30",
    text: "text-purple-600 dark:text-purple-400",
  },
  emerald: {
    border: "hover:border-emerald-600 dark:hover:border-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  cyan: {
    border: "hover:border-cyan-600 dark:hover:border-cyan-400",
    bg: "bg-cyan-100 dark:bg-cyan-900/30",
    text: "text-cyan-600 dark:text-cyan-400",
  },
  orange: {
    border: "hover:border-orange-600 dark:hover:border-orange-400",
    bg: "bg-orange-100 dark:bg-orange-900/30",
    text: "text-orange-600 dark:text-orange-400",
  },
  red: {
    border: "hover:border-red-600 dark:hover:border-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
    text: "text-red-600 dark:text-red-400",
  },
  pink: {
    border: "hover:border-pink-600 dark:hover:border-pink-400",
    bg: "bg-pink-100 dark:bg-pink-900/30",
    text: "text-pink-600 dark:text-pink-400",
  },
  slate: {
    border: "hover:border-slate-600 dark:hover:border-slate-400",
    bg: "bg-slate-100 dark:bg-slate-800",
    text: "text-slate-700 dark:text-slate-300",
  },
};

export default function CalculatorsPage() {
  const calculators = [
    {
      title: "Калькулятор податків ФОП",
      description: "Розрахунок Єдиного податку, ВЗ та ЄСВ для всіх груп ФОП 2027/2026",
      icon: Calculator,
      href: "/calculators/fop-tax",
      color: "green",
    },
    {
      title: "Калькулятор ЄСВ",
      description: "Окремий розрахунок Єдиного соціального внеску 2027",
      icon: TrendingUp,
      href: "/calculators/esv",
      color: "blue",
    },
    {
      title: "Калькулятор зарплати",
      description: "ПДФО, військовий збір, ЄСВ — чиста зарплата на руки",
      icon: Wallet,
      href: "/calculators/salary",
      color: "indigo",
    },
    {
      title: "Калькулятор маржі",
      description: "Розрахунок прибутку, маржі та націнки для бізнесу",
      icon: PieChart,
      href: "/calculators/margin",
      color: "purple",
    },
    {
      title: "Cash Flow калькулятор",
      description: "Грошовий потік та чистий прибуток бізнесу",
      icon: DollarSign,
      href: "/calculators/cash-flow",
      color: "emerald",
    },
    {
      title: "ROI калькулятор",
      description: "Повернення інвестицій (Return on Investment)",
      icon: TrendingUp,
      href: "/calculators/roi",
      color: "cyan",
    },
    {
      title: "Break-Even калькулятор",
      description: "Точка беззбитковості вашого бізнесу",
      icon: Target,
      href: "/calculators/break-even",
      color: "orange",
    },
    {
      title: "Калькулятор пені та штрафів",
      description: "Розрахунок пені за прострочені платежі (НБУ 16,5%)",
      icon: AlertCircle,
      href: "/calculators/penalty",
      color: "red",
    },
    {
      title: "Калькулятор відпускних",
      description: "Розрахунок відпускних для найманих працівників",
      icon: Calendar,
      href: "/calculators/vacation",
      color: "pink",
    },
    {
      title: "Калькулятор розмитнення авто",
      description: "Розрахунок вартості розмитнення автомобіля в Україні",
      icon: Car,
      href: "/calculators/customs",
      color: "slate",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl">
        <div className="mb-8 sm:mb-12 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            Розумні калькулятори
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300">
            Точні розрахунки податків та платежів для українських підприємців
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {calculators.map((calc) => {
            const style = COLOR_STYLES[calc.color] || COLOR_STYLES.blue;
            return (
              <Card
                key={calc.href}
                className={`h-full flex flex-col justify-between dark:bg-gray-900 border-2 ${style.border} transition-all hover:shadow-lg`}
              >
                <CardHeader>
                  <div className={`w-12 h-12 ${style.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <calc.icon className={`h-6 w-6 ${style.text}`} />
                  </div>
                  <CardTitle className="text-lg sm:text-xl">{calc.title}</CardTitle>
                  <CardDescription>{calc.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={calc.href}>Розрахувати</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-10 sm:mt-12 dark:bg-gray-900">
          <CardHeader className="text-center sm:text-left">
            <CardTitle>Чому наші калькулятори?</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1.5">100%</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Безкоштовно та без реєстрації</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1.5">2027</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Актуальні дані та ставки</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1.5">24/7</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Доступ у будь-який час</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
