"use client"

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { usePathname } from "next/navigation";

const BREADCRUMB_LABELS_UK: Record<string, string> = {
  'calculators': 'Калькулятори',
  'fop-tax': 'Калькулятор податків ФОП',
  'esv': 'Калькулятор ЄСВ',
  'salary': 'Калькулятор зарплати',
  'margin': 'Калькулятор маржі',
  'cash-flow': 'Cash Flow калькулятор',
  'roi': 'ROI калькулятор',
  'break-even': 'Точка беззбитковості',
  'penalty': 'Калькулятор пені',
  'vacation': 'Калькулятор відпускних',
  'customs': 'Розмитнення авто',
  'documents': 'Документи',
  'contract': 'Договір надання послуг',
  'act': 'Акт виконаних робіт',
  'invoice': 'Рахунок-фактура',
  'nda': 'Договір NDA',
  'rent': 'Договір оренди',
  'commercial-rent': 'Оренда приміщення',
  'sale': 'Купівля-продаж',
  'employment': 'Трудовий договір',
  'loan': 'Договір позики',
  'commission': 'Договір комісії',
  'construction': 'Договір підряду',
  'franchise': 'Договір франшизи',
  'transportation': 'Договір перевезення',
  'storage': 'Договір зберігання',
  'cities': 'Міста',
  'about': 'Про нас',
  'contact': 'Контакти',
  'sponsors': 'Меценати',
  'blog': 'Блог',
  'fop-taxes-2027': 'Податки ФОП у 2027 році',
  'fop-tax-calendar-2027': 'Податковий календар ФОП на 2027 рік',
  'military-tax-fop-2027': 'Військовий збір для ФОП у 2027 році',
  'fop-reporting-2027': 'Звітність ФОП у 2027 році',
  'fop-taxes-2026': 'Податки ФОП у 2026 році',
  'choose-fop-group': 'Яку групу ФОП обрати',
  'open-fop-diya': 'Як відкрити ФОП через Дію',
  'upwork-fiverr-2026': 'Робота з Upwork та Fiverr',
  'contract-mistakes': 'Помилки у договорі',
};

const BREADCRUMB_LABELS_RU: Record<string, string> = {
  'calculators': 'Калькуляторы',
  'fop-tax': 'Калькулятор налогов ФОП',
  'esv': 'Калькулятор ЕСВ',
  'salary': 'Калькулятор зарплаты',
  'margin': 'Калькулятор маржи',
  'cash-flow': 'Cash Flow калькулятор',
  'roi': 'ROI калькулятор',
  'break-even': 'Точка безубыточности',
  'penalty': 'Калькулятор пени',
  'vacation': 'Калькулятор отпускных',
  'customs': 'Растаможка авто',
  'documents': 'Документы',
  'contract': 'Договор оказания услуг',
  'act': 'Акт выполненных работ',
  'invoice': 'Счет-фактура',
  'nda': 'Договор NDA',
  'rent': 'Договор аренды',
  'commercial-rent': 'Аренда помещения',
  'sale': 'Купля-продажа',
  'employment': 'Трудовой договор',
  'loan': 'Договор займа',
  'commission': 'Договор комиссии',
  'construction': 'Договор подряда',
  'franchise': 'Договор франшизы',
  'transportation': 'Договор перевозки',
  'storage': 'Договор хранения',
  'cities': 'Города',
  'about': 'О нас',
  'contact': 'Контакты',
  'sponsors': 'Меценаты',
  'blog': 'Блог',
  'fop-taxes-2027': 'Налоги ФОП в 2027 году',
  'fop-tax-calendar-2027': 'Налоговый календарь ФОП на 2027 год',
  'military-tax-fop-2027': 'Военный сбор для ФОП в 2027 году',
  'fop-reporting-2027': 'Отчетность ФОП в 2027 году',
  'choose-fop-group': 'Какую группу ФОП выбрать',
  'open-fop-diya': 'Как открыть ФОП через Дию',
};

export function Breadcrumbs() {
  const pathname = usePathname() || '/';
  const isRu = pathname === '/ru' || pathname.startsWith('/ru/');
  const rawSegments = pathname.split('/').filter((segment) => segment !== '');
  const pathSegments = isRu ? rawSegments.slice(1) : rawSegments;
  const labels = isRu ? BREADCRUMB_LABELS_RU : BREADCRUMB_LABELS_UK;
  const prefix = isRu ? '/ru' : '';

  if (pathSegments.length === 0) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
      <Link href={isRu ? '/ru' : '/'} className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors flex items-center">
        <Home className="h-4 w-4" />
      </Link>

      {pathSegments.map((segment, index) => {
        const path = `${prefix}/${pathSegments.slice(0, index + 1).join('/')}`;
        const isLast = index === pathSegments.length - 1;
        const label = labels[segment] || segment;

        return (
          <div key={path} className="flex items-center space-x-2">
            <ChevronRight className="h-4 w-4" />
            {isLast ? (
              <span className="text-gray-900 dark:text-gray-100 font-medium">{label}</span>
            ) : (
              <Link href={path} className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
