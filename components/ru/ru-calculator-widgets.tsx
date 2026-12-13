"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, TrendingUp, Wallet, AlertCircle, Calendar, PieChart, DollarSign, Target, BarChart, Car, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TAX_CONFIG, CURRENT_TAX_YEAR, type TaxYear } from "@/lib/tax-constants";

function YearSwitcher({ year, onChange }: { year: TaxYear; onChange: (y: TaxYear) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1 bg-white dark:bg-gray-900">
      {(["2027", "2026"] as TaxYear[]).map((yr) => (
        <button
          key={yr}
          type="button"
          onClick={() => onChange(yr)}
          className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
            year === yr
              ? "bg-blue-600 text-white shadow-xs"
              : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          {yr} год
        </button>
      ))}
    </div>
  );
}

function RuFopTaxCalc() {
  const [taxYear, setTaxYear] = useState<TaxYear>(CURRENT_TAX_YEAR);
  const [group, setGroup] = useState("3");
  const [income, setIncome] = useState("");
  const [res, setRes] = useState<{ singleTax: number; militaryTax: number; esv: number; total: number; net: number } | null>(null);
  const config = TAX_CONFIG[taxYear];

  const calculate = () => {
    const inc = parseFloat(income);
    if (isNaN(inc) || inc <= 0) {
      alert("Введите корректную сумму дохода");
      return;
    }
    let singleTax = 0;
    let militaryTax = 0;
    const esv = config.esvMin;
    if (group === "1") {
      singleTax = config.singleTaxGroup1Max;
      militaryTax = config.militaryTaxGroup12;
    } else if (group === "2") {
      singleTax = config.singleTaxGroup2Max;
      militaryTax = config.militaryTaxGroup12;
    } else {
      singleTax = inc * config.singleTaxGroup3NoVatRate;
      militaryTax = inc * config.militaryTaxGroup3Rate;
    }
    const total = singleTax + militaryTax + esv;
    setRes({
      singleTax: Math.round(singleTax * 100) / 100,
      militaryTax: Math.round(militaryTax * 100) / 100,
      esv: Math.round(esv * 100) / 100,
      total: Math.round(total * 100) / 100,
      net: Math.round((inc - total) * 100) / 100,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">Выберите налоговый год:</span>
        <YearSwitcher
          year={taxYear}
          onChange={(y) => {
            setTaxYear(y);
            setRes(null);
          }}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="dark:bg-gray-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-green-600 dark:text-green-400" />
              Введите данные ({taxYear})
            </CardTitle>
            <CardDescription>Выберите группу ФОП и укажите месячный доход в гривнах</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="ru-group">Группа ФОП</Label>
              <Select value={group} onValueChange={setGroup}>
                <SelectTrigger id="ru-group">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Группа 1 (лимит до {config.limits.group1.toLocaleString("ru-RU")} грн/год)</SelectItem>
                  <SelectItem value="2">Группа 2 (лимит до {config.limits.group2.toLocaleString("ru-RU")} грн/год)</SelectItem>
                  <SelectItem value="3">Группа 3 (лимит до {config.limits.group3.toLocaleString("ru-RU")} грн/год)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ru-income">Ожидаемый месячный доход (грн)</Label>
              <Input
                id="ru-income"
                type="number"
                placeholder="Например: 80000"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="text-lg"
              />
            </div>
            <Button onClick={calculate} className="w-full" size="lg">
              <Calculator className="mr-2 h-5 w-5" />
              Рассчитать налоги {taxYear}
            </Button>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-sm text-blue-900 dark:text-blue-200 flex gap-2">
              <Info className="h-5 w-5 shrink-0 mt-0.5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="font-semibold mb-1">Показатели {taxYear} года (Украина):</p>
                <p>МЗП: {config.minWage.toLocaleString("ru-RU")} грн | Прожиточный минимум: {config.livingWageAbleBodied.toLocaleString("ru-RU")} грн</p>
                <p className="mt-1">ЕСВ: {config.esvMin.toLocaleString("ru-RU")} грн | ВЗ: {config.militaryTaxGroup12.toLocaleString("ru-RU")} грн (1–2 гр.) / 1% (3 гр.)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="dark:bg-gray-900">
          <CardHeader>
            <CardTitle>Результат расчета ({taxYear})</CardTitle>
            <CardDescription>Детализация платежей в бюджет Украины</CardDescription>
          </CardHeader>
          <CardContent>
            {res ? (
              <div className="space-y-4">
                <div className="flex justify-between pb-3 border-b dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Единый налог:</span>
                  <span className="text-xl font-semibold">{res.singleTax.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="flex justify-between pb-3 border-b dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Военный сбор:</span>
                  <span className="text-xl font-semibold">{res.militaryTax.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="flex justify-between pb-3 border-b dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">ЕСВ (22% от МЗП):</span>
                  <span className="text-xl font-semibold">{res.esv.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="flex justify-between pb-3 border-b-2 border-gray-300 dark:border-gray-600">
                  <span className="font-semibold">Итого налогов:</span>
                  <span className="text-2xl font-bold text-green-600 dark:text-green-400">{res.total.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 flex justify-between items-center">
                  <span className="font-medium">Чистый доход:</span>
                  <span className="text-2xl font-bold text-green-700 dark:text-green-300">{res.net.toLocaleString("ru-RU")} грн</span>
                </div>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/ru/blog/fop-taxes-2027">Подробнее о налогах ФОП 2027 →</Link>
                </Button>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400">
                <Calculator className="h-14 w-14 mx-auto mb-3 opacity-50" />
                <p>Введите доход и нажмите «Рассчитать налоги»</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RuEsvCalc() {
  const [taxYear, setTaxYear] = useState<TaxYear>(CURRENT_TAX_YEAR);
  const [income, setIncome] = useState("");
  const [res, setRes] = useState<{ calc: number; min: number; max: number; rec: number } | null>(null);
  const config = TAX_CONFIG[taxYear];

  const calculate = () => {
    const inc = parseFloat(income);
    if (isNaN(inc) || inc <= 0) {
      alert("Введите корректную сумму дохода");
      return;
    }
    const calc = inc * config.esvRate;
    const rec = Math.min(Math.max(calc, config.esvMin), config.esvMax);
    setRes({
      calc: Math.round(calc * 100) / 100,
      min: config.esvMin,
      max: config.esvMax,
      rec: Math.round(rec * 100) / 100,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">Выберите год:</span>
        <YearSwitcher
          year={taxYear}
          onChange={(y) => {
            setTaxYear(y);
            setRes(null);
          }}
        />
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="dark:bg-gray-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Расчет ЕСВ ({taxYear})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="ru-esv-income">Месячный доход / база начисления (грн)</Label>
              <Input id="ru-esv-income" type="number" placeholder="50000" value={income} onChange={(e) => setIncome(e.target.value)} className="text-lg" />
            </div>
            <Button onClick={calculate} className="w-full" size="lg">
              Рассчитать ЕСВ
            </Button>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1.5 pt-2">
              <li>• <strong>Минимум ({taxYear}):</strong> {config.esvMin.toLocaleString("ru-RU")} грн/мес (22% от {config.minWage.toLocaleString("ru-RU")} грн)</li>
              <li>• <strong>За квартал:</strong> {(Math.round(config.esvMin * 3 * 100) / 100).toLocaleString("ru-RU")} грн</li>
              <li>• <strong>Максимум ({config.esvMaxBaseMultiplier} МЗП):</strong> {config.esvMax.toLocaleString("ru-RU")} грн/мес</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="dark:bg-gray-900">
          <CardHeader>
            <CardTitle>Результат</CardTitle>
          </CardHeader>
          <CardContent>
            {res ? (
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-2 border-green-500">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Сумма ЕСВ к уплате (в пределах лимитов):</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">{res.rec.toLocaleString("ru-RU")} грн</p>
                </div>
                <div className="flex justify-between pb-2 border-b dark:border-gray-700">
                  <span>Минимальный ЕСВ (обязательный):</span>
                  <span className="font-semibold">{res.min.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="flex justify-between pb-2 border-b dark:border-gray-700">
                  <span>Максимальный ЕСВ:</span>
                  <span className="font-semibold">{res.max.toLocaleString("ru-RU")} грн</span>
                </div>
                <div className="flex justify-between">
                  <span>22% от введенного дохода:</span>
                  <span className="font-semibold">{res.calc.toLocaleString("ru-RU")} грн</span>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400">Введите сумму и нажмите «Рассчитать ЕСВ»</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RuSalaryCalc() {
  const [gross, setGross] = useState("");
  const [res, setRes] = useState<{ pdfo: number; wz: number; esv: number; net: number; cost: number } | null>(null);

  const calculate = () => {
    const g = parseFloat(gross);
    if (isNaN(g) || g <= 0) {
      alert("Введите корректную сумму зарплаты");
      return;
    }
    const pdfo = g * 0.18;
    const wz = g * 0.05;
    const esv = g * 0.22;
    setRes({
      pdfo: Math.round(pdfo * 100) / 100,
      wz: Math.round(wz * 100) / 100,
      esv: Math.round(esv * 100) / 100,
      net: Math.round((g - pdfo - wz) * 100) / 100,
      cost: Math.round((g + esv) * 100) / 100,
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-blue-600" />
            Зарплата Gross (Украина 2027)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="ru-gross">Оклад до вычета налогов (грн)</Label>
            <Input id="ru-gross" type="number" placeholder="9546" value={gross} onChange={(e) => setGross(e.target.value)} className="text-lg" />
          </div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать</Button>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-sm space-y-1">
            <p className="font-semibold">Ставки 2027 года:</p>
            <p>• Минимальная зарплата: 9 546 грн (на руки: 7 350,42 грн)</p>
            <p>• НДФЛ: 18% | Военный сбор: 5%</p>
            <p>• ЕСВ (платит работодатель): 22%</p>
          </div>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Результат</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>НДФЛ (18%):</span><span className="text-red-600">-{res.pdfo.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Военный сбор (5%):</span><span className="text-red-600">-{res.wz.toLocaleString("ru-RU")} грн</span></div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 flex justify-between items-center">
                <span className="font-semibold">На руки (чистыми):</span>
                <span className="text-2xl font-bold text-green-600">{res.net.toLocaleString("ru-RU")} грн</span>
              </div>
              <div className="flex justify-between pt-2"><span>ЕСВ работодателя (22%):</span><span className="font-semibold">{res.esv.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between">
                <span className="font-semibold">Полная стоимость для работодателя:</span>
                <span className="text-xl font-bold">{res.cost.toLocaleString("ru-RU")} грн</span>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите оклад и нажмите «Рассчитать»</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuPenaltyCalc() {
  const [amount, setAmount] = useState("");
  const [days, setDays] = useState("");
  const [ratePct, setRatePct] = useState("120");
  const [res, setRes] = useState<{ penalty: number; daily: number; total: number } | null>(null);

  const calculate = () => {
    const a = parseFloat(amount);
    const d = parseInt(days, 10);
    const r = parseFloat(ratePct);
    if (isNaN(a) || isNaN(d) || a <= 0 || d <= 0) {
      alert("Введите корректную сумму и количество дней");
      return;
    }
    const nbuRate = TAX_CONFIG[CURRENT_TAX_YEAR].nbuRate; // 16.5%
    const daily = (a * nbuRate * (r / 100)) / 365;
    const penalty = daily * d;
    setRes({
      daily: Math.round(daily * 100) / 100,
      penalty: Math.round(penalty * 100) / 100,
      total: Math.round((a + penalty) * 100) / 100,
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><AlertCircle className="h-5 w-5 text-red-600" />Параметры просрочки</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Сумма задолженности (грн)</Label><Input type="number" placeholder="10000" value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
          <div className="space-y-2"><Label>Количество дней просрочки</Label><Input type="number" placeholder="30" value={days} onChange={(e) => setDays(e.target.value)} /></div>
          <div className="space-y-2"><Label>Ставка (% от учетной ставки НБУ 16,5%)</Label><Input type="number" value={ratePct} onChange={(e) => setRatePct(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать пеню</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Результат расчета</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-300 dark:border-red-800">
                <p className="text-sm">Сумма пени:</p>
                <p className="text-3xl font-bold text-red-600">{res.penalty.toLocaleString("ru-RU")} грн</p>
              </div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Пеня за 1 день:</span><span className="font-semibold">{res.daily.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between"><span className="font-semibold">Всего к оплате с долгом:</span><span className="text-xl font-bold">{res.total.toLocaleString("ru-RU")} грн</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите сумму и дни просрочки</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuVacationCalc() {
  const [salary, setSalary] = useState("");
  const [days, setDays] = useState("14");
  const [workDays, setWorkDays] = useState("261");
  const [res, setRes] = useState<{ daily: number; gross: number; tax: number; net: number } | null>(null);

  const calculate = () => {
    const s = parseFloat(salary);
    const d = parseInt(days, 10);
    const w = parseInt(workDays, 10);
    if (isNaN(s) || isNaN(d) || s <= 0 || d <= 0) {
      alert("Введите корректные данные");
      return;
    }
    const daily = (s * 12) / w;
    const gross = daily * d;
    const tax = gross * 0.23;
    setRes({
      daily: Math.round(daily * 100) / 100,
      gross: Math.round(gross * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      net: Math.round((gross - tax) * 100) / 100,
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5 text-purple-600" />Данные для отпускных</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Средняя месячная зарплата (грн)</Label><Input type="number" placeholder="25000" value={salary} onChange={(e) => setSalary(e.target.value)} /></div>
          <div className="space-y-2"><Label>Дней отпуска</Label><Input type="number" value={days} onChange={(e) => setDays(e.target.value)} /></div>
          <div className="space-y-2"><Label>Рабочих дней в 2027 году (261 без праздников / 250 с праздниками)</Label><Input type="number" value={workDays} onChange={(e) => setWorkDays(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать отпускные</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Результат</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Среднедневная зарплата:</span><span className="font-semibold">{res.daily.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Начислено (Gross):</span><span className="font-semibold">{res.gross.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Налоги (НДФЛ 18% + ВС 5%):</span><span className="text-red-600">-{res.tax.toLocaleString("ru-RU")} грн</span></div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 flex justify-between items-center">
                <span className="font-semibold">На руки:</span>
                <span className="text-2xl font-bold text-purple-600">{res.net.toLocaleString("ru-RU")} грн</span>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите данные для расчета</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuMarginCalc() {
  const [cost, setCost] = useState("");
  const [price, setPrice] = useState("");
  const [res, setRes] = useState<{ profit: number; margin: number; markup: number } | null>(null);

  const calculate = () => {
    const c = parseFloat(cost);
    const p = parseFloat(price);
    if (isNaN(c) || isNaN(p) || c <= 0 || p <= 0) {
      alert("Введите корректные суммы");
      return;
    }
    const profit = p - c;
    setRes({
      profit: Math.round(profit * 100) / 100,
      margin: Math.round(((profit / p) * 100) * 100) / 100,
      markup: Math.round(((profit / c) * 100) * 100) / 100,
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><PieChart className="h-5 w-5 text-blue-600" />Себестоимость и цена</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Себестоимость (грн)</Label><Input type="number" placeholder="1000" value={cost} onChange={(e) => setCost(e.target.value)} /></div>
          <div className="space-y-2"><Label>Цена продажи (грн)</Label><Input type="number" placeholder="1500" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Результат</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Прибыль с единицы:</span><span className="text-xl font-bold text-green-600">{res.profit.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Маржа:</span><span className="text-xl font-semibold">{res.margin}%</span></div>
              <div className="flex justify-between"><span>Наценка:</span><span className="text-xl font-semibold">{res.markup}%</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите себестоимость и цену продажи</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuCashFlowCalc() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [res, setRes] = useState<{ net: number; ratio: number } | null>(null);

  const calculate = () => {
    const inc = parseFloat(income);
    const exp = parseFloat(expenses);
    if (isNaN(inc) || isNaN(exp) || inc <= 0) {
      alert("Введите корректные суммы");
      return;
    }
    const net = inc - exp;
    setRes({ net: Math.round(net * 100) / 100, ratio: Math.round(((net / inc) * 100) * 100) / 100 });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5 text-green-600" />Доходы и расходы</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Доходы за период (грн)</Label><Input type="number" placeholder="120000" value={income} onChange={(e) => setIncome(e.target.value)} /></div>
          <div className="space-y-2"><Label>Все расходы, включая налоги и ЕСВ (грн)</Label><Input type="number" placeholder="45000" value={expenses} onChange={(e) => setExpenses(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать Cash Flow</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Денежный поток</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Чистый Cash Flow:</span><span className={`text-2xl font-bold ${res.net >= 0 ? "text-green-600" : "text-red-600"}`}>{res.net.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between"><span>Рентабельность:</span><span className="text-xl font-semibold">{res.ratio}%</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите доходы и расходы</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuRoiCalc() {
  const [invested, setInvested] = useState("");
  const [revenue, setRevenue] = useState("");
  const [res, setRes] = useState<{ profit: number; roi: number } | null>(null);

  const calculate = () => {
    const inv = parseFloat(invested);
    const rev = parseFloat(revenue);
    if (isNaN(inv) || isNaN(rev) || inv <= 0) {
      alert("Введите корректные суммы");
      return;
    }
    const profit = rev - inv;
    setRes({ profit: Math.round(profit * 100) / 100, roi: Math.round(((profit / inv) * 100) * 100) / 100 });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><Target className="h-5 w-5 text-blue-600" />Параметры инвестиций</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Сумма вложений (грн)</Label><Input type="number" placeholder="50000" value={invested} onChange={(e) => setInvested(e.target.value)} /></div>
          <div className="space-y-2"><Label>Полученный доход (грн)</Label><Input type="number" placeholder="85000" value={revenue} onChange={(e) => setRevenue(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать ROI</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Результат</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>ROI:</span><span className={`text-3xl font-bold ${res.roi >= 0 ? "text-green-600" : "text-red-600"}`}>{res.roi}%</span></div>
              <div className="flex justify-between"><span>Чистая прибыль:</span><span className="text-xl font-semibold">{res.profit.toLocaleString("ru-RU")} грн</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите вложения и доход</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuBreakEvenCalc() {
  const [fixed, setFixed] = useState("");
  const [price, setPrice] = useState("");
  const [variable, setVariable] = useState("");
  const [res, setRes] = useState<{ units: number; revenue: number; contrib: number } | null>(null);

  const calculate = () => {
    const f = parseFloat(fixed);
    const p = parseFloat(price);
    const v = parseFloat(variable);
    if (isNaN(f) || isNaN(p) || isNaN(v) || p <= v || f <= 0) {
      alert("Цена должна быть выше переменных расходов, а постоянные расходы — больше 0");
      return;
    }
    const contrib = p - v;
    const units = Math.ceil(f / contrib);
    setRes({ units, revenue: Math.round(units * p), contrib: Math.round(contrib * 100) / 100 });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><BarChart className="h-5 w-5 text-purple-600" />Данные бизнеса</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Постоянные расходы в месяц (грн)</Label><Input type="number" placeholder="40000" value={fixed} onChange={(e) => setFixed(e.target.value)} /></div>
          <div className="space-y-2"><Label>Цена за единицу товара/услуги (грн)</Label><Input type="number" placeholder="1000" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
          <div className="space-y-2"><Label>Переменные расходы на единицу (грн)</Label><Input type="number" placeholder="600" value={variable} onChange={(e) => setVariable(e.target.value)} /></div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать точку безубыточности</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Точка безубыточности</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Минимум продаж (шт.):</span><span className="text-2xl font-bold text-blue-600">{res.units.toLocaleString("ru-RU")} шт.</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Выручка безубыточности:</span><span className="text-xl font-semibold">{res.revenue.toLocaleString("ru-RU")} грн</span></div>
              <div className="flex justify-between"><span>Маржинальный доход с единицы:</span><span className="font-semibold">{res.contrib.toLocaleString("ru-RU")} грн</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Заполните поля для расчета</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RuCustomsCalc() {
  const [price, setPrice] = useState("");
  const [volume, setVolume] = useState("");
  const [age, setAge] = useState("0-3");
  const [fuel, setFuel] = useState("petrol");
  const [res, setRes] = useState<{ duty: number; excise: number; vat: number; total: number; withCar: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(price);
    const v = parseFloat(volume);
    if (isNaN(p) || isNaN(v) || p <= 0 || v <= 0) {
      alert("Введите корректные данные авто");
      return;
    }
    const duty = p * 0.1;
    let baseExcise = 0;
    if (fuel === "petrol") baseExcise = (v <= 3000 ? 50 : 100) * (v / 1000);
    else if (fuel === "diesel") baseExcise = (v <= 3500 ? 75 : 150) * (v / 1000);
    const excise = baseExcise * (age === "0-3" ? 1 : age === "3-5" ? 1.5 : 2);
    const vat = (p + duty + excise) * 0.2;
    const total = duty + excise + vat;
    setRes({
      duty: Math.round(duty),
      excise: Math.round(excise),
      vat: Math.round(vat),
      total: Math.round(total),
      withCar: Math.round(p + total),
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle className="flex items-center gap-2"><Car className="h-5 w-5 text-blue-600" />Параметры автомобиля</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Стоимость авто (USD/EUR)</Label><Input type="number" placeholder="15000" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
          <div className="space-y-2"><Label>Объем двигателя (см³)</Label><Input type="number" placeholder="2000" value={volume} onChange={(e) => setVolume(e.target.value)} /></div>
          <div className="space-y-2">
            <Label>Тип топлива</Label>
            <Select value={fuel} onValueChange={setFuel}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="petrol">Бензин</SelectItem>
                <SelectItem value="diesel">Дизель</SelectItem>
                <SelectItem value="electric">Электромобиль</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Возраст авто</Label>
            <Select value={age} onValueChange={setAge}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="0-3">До 3 лет</SelectItem>
                <SelectItem value="3-5">3–5 лет</SelectItem>
                <SelectItem value="5-8">5–8 лет</SelectItem>
                <SelectItem value="8+">Старше 8 лет</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={calculate} className="w-full" size="lg">Рассчитать растаможку</Button>
        </CardContent>
      </Card>
      <Card className="dark:bg-gray-900">
        <CardHeader><CardTitle>Таможенные платежи</CardTitle></CardHeader>
        <CardContent>
          {res ? (
            <div className="space-y-3">
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Пошлина (10%):</span><span className="font-semibold">{res.duty.toLocaleString("ru-RU")}</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>Акциз:</span><span className="font-semibold">{res.excise.toLocaleString("ru-RU")}</span></div>
              <div className="flex justify-between pb-2 border-b dark:border-gray-700"><span>НДС (20%):</span><span className="font-semibold">{res.vat.toLocaleString("ru-RU")}</span></div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex justify-between items-center">
                <span className="font-semibold">Итого растаможка:</span>
                <span className="text-2xl font-bold text-blue-600">{res.total.toLocaleString("ru-RU")}</span>
              </div>
              <div className="flex justify-between pt-1"><span className="font-semibold">Авто с растаможкой:</span><span className="text-xl font-bold">{res.withCar.toLocaleString("ru-RU")}</span></div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">Введите параметры автомобиля</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function RuCalculatorWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "fop-tax":
      return <RuFopTaxCalc />;
    case "esv":
      return <RuEsvCalc />;
    case "salary":
      return <RuSalaryCalc />;
    case "penalty":
      return <RuPenaltyCalc />;
    case "vacation":
      return <RuVacationCalc />;
    case "margin":
      return <RuMarginCalc />;
    case "cash-flow":
      return <RuCashFlowCalc />;
    case "roi":
      return <RuRoiCalc />;
    case "break-even":
      return <RuBreakEvenCalc />;
    case "customs":
      return <RuCustomsCalc />;
    default:
      return null;
  }
}
