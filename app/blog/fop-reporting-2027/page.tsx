import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { Metadata } from "next";
import { FileText, ArrowLeft, ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Звітність ФОП у 2027 році: декларації, форми, терміни та штрафи | ФОП Помічник",
  description: "Як подавати звітність ФОП 1, 2 та 3 груп у 2027 році через Дію та Електронний кабінет ДПС. Дедлайни річної та квартальної звітності, додаток ЄСВ, штрафи за неподання.",
  keywords: "звітність ФОП 2027, декларація ФОП 2027, коли здавати звіт ФОП 2027, додаток ЄСВ 2027, декларація через Дію 2027",
  openGraph: {
    title: "Звітність ФОП у 2027 році — покрокова інструкція та дедлайни",
    description: "Усі форми, строки подання декларацій для 1, 2, 3 груп та загальної системи у 2027 році.",
    type: "article",
    publishedTime: "2026-12-09",
  },
  alternates: getBilingualAlternates("/blog/fop-reporting-2027", "uk"),
};

export default function FOPReporting2027Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <ArticleStructuredData
        title="Звітність ФОП у 2027 році: декларації, форми, терміни та штрафи"
        description="Актуальний гід по звітності для ФОП усіх груп в Україні у 2027 році."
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
            <span className="text-sm bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full font-medium">
              Звітність 2027
            </span>
            <time dateTime="2026-12-09" className="text-sm text-gray-500 dark:text-gray-400">
              9 грудня 2026
            </time>
            <span className="text-sm text-gray-500 dark:text-gray-400">• 6 хв читання</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
            Звітність ФОП у 2027 році: коли і які декларації подавати
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Розбираємо всі види декларацій для ФОП 1, 2, 3 груп та підприємців на загальній системі у 2027 році: де подавати, як відображати військовий збір і ЄСВ та які штрафи загрожують за прострочення.
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2>Які звіти подають ФОП без найманих працівників</h2>
          <ul>
            <li><strong>ФОП 1 та 2 групи:</strong> 1 раз на рік — річна податкова декларація платника єдиного податку (форма F0103407) разом із Додатком 1 по ЄСВ та розділом про нарахований військовий збір. Строк подання за 2026 рік — <strong>до 1 березня 2027 року</strong>.</li>
            <li><strong>ФОП 3 групи:</strong> 4 рази на рік (щокварталу, наростаючим підсумком, форма F0103309) протягом 40 днів після завершення кварталу. Додаток 1 по ЄСВ подається лише 1 раз — у складі декларації за рік.</li>
            <li><strong>ФОП на загальній системі:</strong> 1 раз на рік — декларація про майновий стан і доходи (форма F0100214) до <strong>1 травня 2027 року</strong> за 2026 рік.</li>
          </ul>

          <h2>Де найзручніше подати звітність у 2027 році</h2>
          <ol>
            <li><strong>Застосунок або портал Дія</strong> — найпростіший варіант для ФОП 1–3 груп без ПДВ і найманих працівників (система сама підтягує суми та реквізити).</li>
            <li><strong>Електронний кабінет платника податків (cabinet.tax.gov.ua)</strong> — повний функціонал для будь-якої групи, перевірки квитанцій №1 та №2, а також стану розрахунків із бюджетом.</li>
            <li><strong>Спеціалізовані сервіси (Таксер, Вчасно.Звіт, СОТА)</strong> — зручні для ФОП з працівниками або великою кількістю звітів.</li>
          </ol>

          <h2>Звітність за найманих працівників у 2027 році</h2>
          <p>
            ФОП-роботодавці подають Об’єднану звітність з ПДФО, Військового збору та ЄСВ (Податковий розрахунок) <strong>щомісяця</strong> — протягом 20 календарних днів після закінчення звітного місяця.
          </p>

          <h2>Штрафи за неподання або несвоєчасне подання звітності</h2>
          <ul>
            <li><strong>Перше порушення протягом року:</strong> 340 грн за кожну неподану або прострочену декларацію.</li>
            <li><strong>Повторне порушення протягом 365 днів:</strong> 1 020 грн за кожну декларацію.</li>
            <li><strong>Адміністративний штраф</strong> (за окремі порушення ведення обліку): від 51 до 136 грн.</li>
          </ul>

          <div className="bg-yellow-50 dark:bg-yellow-950/30 border-l-4 border-yellow-500 p-6 my-8 rounded-r-lg">
            <p className="font-semibold mb-1">Важливо про квитанцію №2:</p>
            <p className="mb-0">
              Декларація вважається прийнятою лише після отримання <strong>квитанції №2 зеленого кольору</strong> («Пакет прийнято»). Завжди перевіряйте її наявність в Електронному кабінеті через 10–30 хвилин після відправки.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-green-600" />
                Податковий календар 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/blog/fop-tax-calendar-2027">
                  Усі дедлайни 2027 <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calculator className="h-5 w-5 text-blue-600" />
                Калькулятор пені 2027
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/calculators/penalty">
                  Розрахувати пеню <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
