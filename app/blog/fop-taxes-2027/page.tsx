import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { Metadata } from "next";
import { Calculator, ArrowLeft, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Податки ФОП у 2027 році: ставки ЄП, ЄСВ, Військовий збір та ліміти | ФОП Помічник",
  description: "Повний гід по податках ФОП 1, 2 та 3 груп у 2027 році. Нова мінімальна зарплата 9 546 грн, прожитковий мінімум 3 691 грн, ЄСВ 2 100,12 грн, військовий збір 954,60 грн та нові ліміти доходів.",
  keywords: "податки ФОП 2027, ліміти ФОП 2027, ЄСВ 2027, військовий збір ФОП 2027, єдиний податок 2027, мінімальна зарплата 2027",
  openGraph: {
    title: "Податки ФОП у 2027 році: повна таблиця ставок та лімітів",
    description: "Усі суми податків, ЄСВ, військового збору та лімітів доходу для ФОП 1–3 груп на 2027 рік.",
    type: "article",
    publishedTime: "2026-12-09",
  },
  alternates: getBilingualAlternates("/blog/fop-taxes-2027", "uk"),
};

export default function FOPTaxes2027Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ArticleStructuredData
        title="Податки ФОП у 2027 році: ставки ЄП, ЄСВ, Військовий збір та ліміти"
        description="Повний гід по оподаткуванню ФОП 1, 2 та 3 груп у 2027 році згідно з показниками Держбюджету-2027."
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
            <span className="text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full font-medium">
              Податки 2027
            </span>
            <time dateTime="2026-12-09" className="text-sm text-gray-500 dark:text-gray-400">
              9 грудня 2026
            </time>
            <span className="text-sm text-gray-500 dark:text-gray-400">• 7 хв читання</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
            Податки ФОП у 2027 році: повний гід по ставках, лімітах та ЄСВ
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            З 1 січня 2027 року зростають мінімальна зарплата та прожитковий мінімум, що автоматично змінює фіксовані податки, військовий збір, ЄСВ та річні ліміти доходів для ФОП усіх груп.
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg not-prose">
            <div className="flex gap-3">
              <AlertCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-200 space-y-1">
                <p className="font-bold text-base">Базові показники Держбюджету-2027 (законопроєкт №16000):</p>
                <p>• <strong>Мінімальна заробітна плата (МЗП):</strong> 9 546 грн/міс (57,50 грн/год) — зростання з 8 647 грн.</p>
                <p>• <strong>Прожитковий мінімум для працездатних осіб (ПМПО):</strong> 3 691 грн — зростання з 3 328 грн.</p>
                <p className="text-xs opacity-80 pt-1">Примітка: показники закладено до другого читання законопроєкту №16000 і застосовуються з 01.01.2027.</p>
              </div>
            </div>
          </div>

          <h2>Зведена таблиця податків ФОП на 2027 рік</h2>
          <div className="overflow-x-auto my-6 not-prose">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Показник</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">1 група</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">2 група</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">3 група</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Ліміт доходу за рік</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">1 594 182 грн (167 МЗП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">7 961 364 грн (834 МЗП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">11 140 182 грн (1167 МЗП)</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Єдиний податок (ЄП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 369,10 грн/міс (10% ПМПО)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 1 909,20 грн/міс (20% МЗП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">5% від доходу (або 3% + ПДВ)</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Військовий збір (ВЗ)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">954,60 грн/міс (10% МЗП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">954,60 грн/міс (10% МЗП)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">1% від доходу</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Мінімальний ЄСВ (22%)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">2 100,12 грн/міс</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">2 100,12 грн/міс</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">2 100,12 грн/міс</td>
                </tr>
                <tr className="bg-green-50/70 dark:bg-green-950/30 font-semibold">
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">Разом на місяць (макс.)</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">3 423,82 грн</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">4 963,92 грн</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">6% (або 4%+ПДВ) + 2 100,12 грн</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>1 група ФОП у 2027 році</h2>
          <p>
            Підходить для підприємців без найманих працівників, які займаються роздрібною торгівлею на ринках або надають побутові послуги населенню.
          </p>
          <ul>
            <li><strong>Єдиний податок:</strong> до 369,10 грн/міс (10% від прожиткового мінімуму 3 691 грн; конкретну ставку визначає місцева рада).</li>
            <li><strong>Військовий збір:</strong> 954,60 грн/міс (10% від мінімальної зарплати).</li>
            <li><strong>ЄСВ за себе:</strong> 2 100,12 грн/міс (6 300,36 грн за квартал).</li>
            <li><strong>Максимальний річний дохід:</strong> 1 594 182 грн.</li>
          </ul>

          <h2>2 група ФОП у 2027 році</h2>
          <p>
            Найпопулярніша група для сфери послуг населенню та іншим платникам єдиного податку, торгівлі та закладів харчування (до 10 найманих працівників).
          </p>
          <ul>
            <li><strong>Єдиний податок:</strong> до 1 909,20 грн/міс (20% від мінімальної зарплати 9 546 грн).</li>
            <li><strong>Військовий збір:</strong> 954,60 грн/міс.</li>
            <li><strong>ЄСВ за себе:</strong> 2 100,12 грн/міс (6 300,36 грн за квартал).</li>
            <li><strong>Максимальний річний дохід:</strong> 7 961 364 грн.</li>
          </ul>

          <h2>3 група ФОП у 2027 році</h2>
          <p>
            Оптимальний вибір для IT-фахівців, фрілансерів, експортерів послуг (Upwork, іноземні замовники) та компаній, що працюють з юридичними особами на загальній системі.
          </p>
          <ul>
            <li><strong>Єдиний податок:</strong> 5% від доходу (без ПДВ) або 3% від доходу + ПДВ.</li>
            <li><strong>Військовий збір:</strong> 1% від доходу (разом із ЄП неплатники ПДВ сплачують 6% від доходу).</li>
            <li><strong>ЄСВ за себе:</strong> 2 100,12 грн/міс (6 300,36 грн за квартал, 25 201,44 грн за рік).</li>
            <li><strong>Максимальний річний дохід:</strong> 11 140 182 грн.</li>
          </ul>

          <h2>ЄСВ у 2027 році: мінімум, максимум та пільги</h2>
          <p>
            Мінімальний страховий внесок складає 22% від мінімальної зарплати — <strong>2 100,12 грн/міс</strong>. Максимальна база нарахування ЄСВ у 2027 році становить 20 мінімальних зарплат (<strong>190 920 грн</strong>), а максимальна сума внеску — <strong>42 002,40 грн/міс</strong>.
          </p>
          <p>
            Не сплачувати ЄСВ «за себе» мають право ФОП-пенсіонери, особи з інвалідністю, а також підприємці, за яких роботодавець за основним місцем роботи вже сплатив ЄСВ не менше мінімального внеску (2 100,12 грн).
          </p>

          <h2>Податки за найманих працівників у 2027 році</h2>
          <p>
            Із мінімальної зарплати працівника <strong>9 546 грн</strong> утримується:
          </p>
          <ul>
            <li><strong>ПДФО (18%):</strong> 1 718,28 грн;</li>
            <li><strong>Військовий збір (5%):</strong> 477,30 грн;</li>
            <li><strong>На руки працівнику:</strong> 7 350,42 грн;</li>
            <li><strong>ЄСВ зверху (платить ФОП-роботодавець, 22%):</strong> 2 100,12 грн (загальні витрати роботодавця — 11 646,12 грн).</li>
          </ul>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6 my-8 not-prose">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Порахуйте ваші податки на 2027 рік за 10 секунд
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Використайте наш оновлений онлайн-калькулятор з перемикачем 2027 / 2026 років.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/calculators/fop-tax">
                      <Calculator className="mr-2 h-4 w-4" />
                      Калькулятор податків ФОП 2027
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/blog/fop-tax-calendar-2027">
                      Податковий календар 2027
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Військовий збір ФОП 2027</CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/blog/military-tax-fop-2027">
                  Детальніше про ВЗ 2027 <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Звітність ФОП 2027</CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/blog/fop-reporting-2027">
                  Усі дедлайни декларацій <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
