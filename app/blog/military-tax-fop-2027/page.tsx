import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { Metadata } from "next";
import { Shield, ArrowLeft, ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Військовий збір для ФОП у 2027 році: ставки, суми, реквізити та штрафи | ФОП Помічник",
  description: "Скільки військового збору платять ФОП 1, 2 та 3 груп у 2027 році? Нова сума 954,60 грн/міс для 1–2 груп, 1% від доходу для 3 групи, 5% для працівників та загальної системи.",
  keywords: "військовий збір ФОП 2027, скільки військовий збір 2027, військовий збір 1 група 2027, військовий збір 2 група 2027, військовий збір 3 група 2027",
  openGraph: {
    title: "Військовий збір для ФОП у 2027 році — актуальні суми та правила",
    description: "Усе про військовий збір для ФОП 1, 2, 3 груп та найманих працівників у 2027 році.",
    type: "article",
    publishedTime: "2026-12-09",
  },
  alternates: getBilingualAlternates("/blog/military-tax-fop-2027", "uk"),
};

export default function MilitaryTaxFOP2027Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ArticleStructuredData
        title="Військовий збір для ФОП у 2027 році: ставки, суми, реквізити та штрафи"
        description="Актуальні ставки та суми військового збору для фізичних осіб-підприємців усіх груп у 2027 році."
        datePublished="2026-12-09"
      />

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-8 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад до блогу
        </Link>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-medium">
              Військовий збір 2027
            </span>
            <time dateTime="2026-12-09" className="text-sm text-gray-500 dark:text-gray-400">
              9 грудня 2026
            </time>
            <span className="text-sm text-gray-500 dark:text-gray-400">• 5 хв читання</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
            Військовий збір для ФОП у 2027 році: ставки, суми та терміни сплати
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Через підвищення мінімальної зарплати до 9 546 грн з 1 січня 2027 року фіксована сума військового збору для ФОП 1 та 2 груп зростає до 954,60 грн на місяць.
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2>Ставки військового збору у 2027 році</h2>
          <div className="overflow-x-auto my-6 not-prose">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Категорія платників</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Ставка ВЗ у 2027</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Термін сплати</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">ФОП 1 та 2 груп</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3"><strong>954,60 грн/міс</strong> (10% від МЗП 9 546 грн)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">Щомісяця до 20 числа авансом</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">ФОП 3 групи</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3"><strong>1% від доходу</strong></td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">Поквартально (протягом 10 днів після дедлайну декларації)</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">ФОП на загальній системі</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3"><strong>5% від чистого доходу</strong></td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">За підсумками року</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Наймані працівники</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3"><strong>5% від зарплати</strong> (мін. 477,30 грн)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">Під час виплати зарплати</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Особливості сплати для ФОП 1 та 2 груп</h2>
          <p>
            За рік підприємці 1 та 2 груп у 2027 році сплатять <strong>11 455,20 грн</strong> військового збору (954,60 × 12). Платіж перераховується на окремий бюджетний рахунок для військового збору (не на рахунок єдиного податку!).
          </p>
          <p>
            <strong>Штраф за несвоєчасну сплату для 1–2 груп:</strong> 50% від ставки військового збору (477,30 грн за кожен прострочений місяць).
          </p>

          <h2>Особливості сплати для ФОП 3 групи</h2>
          <p>
            Підприємці 3 групи сплачують 1% від того самого доходу, з якого рахується єдиний податок (5% або 3%). Якщо протягом кварталу доходу не було — сума військового збору становить 0 грн.
          </p>
          <p>
            <strong>Штраф за прострочення для 3 групи:</strong> 5% від суми боргу при затримці до 30 календарних днів та 10% — при затримці понад 30 днів.
          </p>

          <h2>Хто має право на звільнення від військового збору</h2>
          <ul>
            <li>Мобілізовані ФОП (на період військової служби за наявності підтвердних документів).</li>
            <li>ФОП 1–2 груп, податкова адреса яких зареєстрована на територіях бойових дій або тимчасово окупованих територіях (згідно з переліком Мінреінтеграції).</li>
            <li>ФОП 1–2 груп без найманих працівників — на 1 місяць щорічної відпустки або на період лікарняного тривалістю від 30 днів (за заявою до ДПС).</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calculator className="h-5 w-5 text-blue-600" />
                Калькулятор податків 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/calculators/fop-tax">
                  Порахувати ЄП + ВЗ + ЄСВ <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="h-5 w-5 text-indigo-600" />
                Податки ФОП 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/blog/fop-taxes-2027">
                  Повна таблиця податків <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
