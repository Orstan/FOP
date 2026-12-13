import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, ArrowLeft, ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Податковий календар ФОП на 2027 рік: всі терміни сплати та звітності | ФОП Помічник",
  description: "Повний податковий календар для ФОП 1, 2 та 3 груп на 2027 рік. Точні дати сплати ЄП, Військового збору, ЄСВ та подання декларацій по кварталах і місяцях.",
  keywords: "податковий календар ФОП 2027, коли платити податки ФОП 2027, терміни сплати ЄСВ 2027, звітність ФОП 2027 календар",
  openGraph: {
    title: "Податковий календар ФОП 2027 — усі дедлайни в одній таблиці",
    description: "Коли сплачувати єдиний податок, військовий збір, ЄСВ та подавати декларації у 2027 році.",
    type: "article",
    publishedTime: "2026-12-09",
  },
  alternates: getBilingualAlternates("/blog/fop-tax-calendar-2027", "uk"),
};

export default function FOPTaxCalendar2027Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ArticleStructuredData
        title="Податковий календар ФОП на 2027 рік: всі терміни сплати та звітності"
        description="Актуальні дати сплати єдиного податку, військового збору, ЄСВ та подання звітності для ФОП 1–3 груп у 2027 році."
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
            <span className="text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-medium">
              Календар 2027
            </span>
            <time dateTime="2026-12-09" className="text-sm text-gray-500 dark:text-gray-400">
              9 грудня 2026
            </time>
            <span className="text-sm text-gray-500 dark:text-gray-400">• 6 хв читання</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
            Податковий календар ФОП на 2027 рік: усі терміни сплати та звітності
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Збережіть цей календар, щоб вчасно сплачувати Єдиний податок, Військовий збір, ЄСВ та подавати декларації протягом усього 2027 року без штрафів і пені.
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2>ФОП 1 та 2 групи: щомісячні платежі у 2027 році</h2>
          <p>
            Підприємці 1 та 2 груп сплачують <strong>Єдиний податок</strong> (до 369,10 грн / до 1 909,20 грн) та <strong>Військовий збір</strong> (954,60 грн) <strong>авансом щомісяця — не пізніше 20 числа поточного місяця</strong>. Якщо 20 число припадає на вихідний, граничний строк переноситься на наступний робочий день (але рекомендуємо платити заздалегідь).
          </p>
          <ul>
            <li><strong>Січень 2027:</strong> до 20 січня 2027</li>
            <li><strong>Лютий 2027:</strong> до 19 лютого 2027 (20.02 — субота)</li>
            <li><strong>Березень 2027:</strong> до 19 березня 2027 (20.03 — субота)</li>
            <li><strong>Квітень 2027:</strong> до 20 квітня 2027</li>
            <li><strong>Травень 2027:</strong> до 20 травня 2027</li>
            <li><strong>Червень 2027:</strong> до 18 червня 2027 (20.06 — неділя)</li>
            <li><strong>Липень 2027:</strong> до 20 липня 2027</li>
            <li><strong>Серпень 2027:</strong> до 20 серпня 2027</li>
            <li><strong>Вересень 2027:</strong> до 20 вересня 2027</li>
            <li><strong>Жовтень 2027:</strong> до 20 жовтня 2027</li>
            <li><strong>Листопад 2027:</strong> до 19 листопада 2027 (20.11 — субота)</li>
            <li><strong>Грудень 2027:</strong> до 20 грудня 2027</li>
          </ul>
          <p>
            <strong>Річна декларація за 2026 рік (для 1–2 груп):</strong> подається до <strong>1 березня 2027 року</strong> (протягом 60 календарних днів після завершення року).
          </p>

          <h2>ФОП 3 групи: квартальні декларації та сплата у 2027 році</h2>
          <p>
            ФОП 3 групи подають декларацію протягом 40 календарних днів після закінчення кварталу та сплачують <strong>5% ЄП + 1% Військового збору</strong> протягом 10 календарних днів після граничного строку подання декларації.
          </p>

          <div className="overflow-x-auto my-6 not-prose">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Звітний період</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Подання декларації</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left">Сплата ЄП (5%) + ВЗ (1%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">IV квартал / Рік 2026</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 9 лютого 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 19 лютого 2027</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">I квартал 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 10 травня 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 20 травня 2027</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">Півріччя (II кв.) 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 9 серпня 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 19 серпня 2027</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">9 місяців (III кв.) 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 9 листопада 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 19 листопада 2027</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">IV квартал / Рік 2027</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 9 лютого 2028</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">до 19 лютого 2028</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Сплата ЄСВ «за себе» у 2027 році (для всіх груп)</h2>
          <p>
            ЄСВ сплачується поквартально — до <strong>20 числа місяця, що настає за звітним кварталом</strong>. Мінімальна сума за квартал у 2027 році — <strong>6 300,36 грн</strong> (2 100,12 грн × 3 місяці):
          </p>
          <ul>
            <li><strong>За IV квартал 2026 (за ставками 2026 — 5 707,02 грн):</strong> до 19 січня 2027</li>
            <li><strong>За I квартал 2027 (6 300,36 грн):</strong> до 19 квітня 2027</li>
            <li><strong>За II квартал 2027 (6 300,36 грн):</strong> до 19 липня 2027</li>
            <li><strong>За III квартал 2027 (6 300,36 грн):</strong> до 19 жовтня 2027</li>
            <li><strong>За IV квартал 2027 (6 300,36 грн):</strong> до 19 січня 2028</li>
          </ul>

          <h2>Поради, як не пропустити жоден дедлайн</h2>
          <ul>
            <li>Налаштуйте регулярні нагадування в календарі за 3–5 днів до граничної дати.</li>
            <li>Сплачуйте податки за 1–2 робочі дні до дедлайну, щоб платіж гарантовано зарахувався на бюджетний рахунок.</li>
            <li>Перевіряйте актуальні реквізити бюджетних рахунків у Електронному кабінеті платника податків на початку січня 2027 року.</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calculator className="h-5 w-5 text-blue-600" />
                Розрахувати податки 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/calculators/fop-tax">
                  Відкрити калькулятор <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-purple-600" />
                Ставки податків ФОП 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/blog/fop-taxes-2027">
                  Дивитись повний гід <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
