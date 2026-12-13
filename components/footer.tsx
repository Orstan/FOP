"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Sparkles } from 'lucide-react'

export function Footer() {
  const pathname = usePathname() || '/'
  const isRu = pathname === '/ru' || pathname.startsWith('/ru/')
  const prefix = isRu ? '/ru' : ''

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 dark:text-gray-500 py-8 md:py-12 px-4 border-t dark:border-gray-800 mt-auto">
      <div className="container mx-auto max-w-6xl">
        {/* Брендинг по центру завжди */}
        <div className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-blue-400 dark:text-blue-500" />
            <span className="text-white dark:text-gray-200 font-bold">
              {isRu ? 'ФОП Помощник' : 'ФОП Помічник'}
            </span>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            {isRu ? 'Ваш надежный партнер в ведении бизнеса в Украине' : 'Ваш надійний партнер у веденні бізнесу'}
          </p>
        </div>

        {/* Колонки - центровані на десктопі, рівномірно розподілені на мобільних */}
        <div className="flex flex-col items-center md:items-center">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 w-full px-4 md:max-w-none md:grid-cols-4 md:gap-8 md:justify-items-center md:px-0">
            <div className="text-left pl-8 md:pl-0">
              <h3 className="text-white dark:text-gray-200 font-semibold mb-3 text-sm md:text-base">
                {isRu ? 'Документы (PDF)' : 'Документи (PDF)'}
              </h3>
              <ul className="space-y-2 text-xs md:text-sm">
                <li><Link href={`${prefix}/documents/contract`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Договор услуг' : 'Договір послуг'}</Link></li>
                <li><Link href={`${prefix}/documents/act`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Акт выполненных работ' : 'Акт виконаних робіт'}</Link></li>
                <li><Link href={`${prefix}/documents/invoice`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Счет-фактура' : 'Рахунок-фактура'}</Link></li>
                <li><Link href={`${prefix}/documents/nda`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Договор NDA' : 'Договір NDA'}</Link></li>
                <li><Link href={`${prefix}/documents/rent`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Договор аренды' : 'Договір оренди'}</Link></li>
                <li><Link href={`${prefix}/documents/sale`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Купля-продажа' : 'Купівля-продаж'}</Link></li>
                <li><Link href={`${prefix}/documents/employment`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Трудовой договор' : 'Трудовий договір'}</Link></li>
                <li><Link href={`${prefix}/documents`} className="text-blue-400 hover:text-blue-300 transition-colors">{isRu ? 'Все 14 документов →' : 'Всі 14 документів →'}</Link></li>
              </ul>
            </div>
            
            <div className="text-left">
              <h3 className="text-white dark:text-gray-200 font-semibold mb-3 text-sm md:text-base">
                {isRu ? 'Калькуляторы 2027' : 'Калькулятори 2027'}
              </h3>
              <ul className="space-y-2 text-xs md:text-sm">
                <li><Link href={`${prefix}/calculators/fop-tax`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Налоги ФОП 2027' : 'Податки ФОП 2027'}</Link></li>
                <li><Link href={`${prefix}/calculators/esv`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Калькулятор ЕСВ' : 'Калькулятор ЄСВ'}</Link></li>
                <li><Link href={`${prefix}/calculators/salary`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Калькулятор зарплаты' : 'Калькулятор зарплати'}</Link></li>
                <li><Link href={`${prefix}/calculators/penalty`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Пеня и штрафы' : 'Пеня та штрафи'}</Link></li>
                <li><Link href={`${prefix}/calculators/vacation`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Отпускные' : 'Відпускні'}</Link></li>
                <li><Link href={`${prefix}/calculators/margin`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Маржа и наценка' : 'Маржа та націнка'}</Link></li>
                <li><Link href={`${prefix}/calculators/customs`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Растаможка авто' : 'Розмитнення авто'}</Link></li>
                <li><Link href={`${prefix}/calculators`} className="text-blue-400 hover:text-blue-300 transition-colors">{isRu ? 'Все 10 калькуляторов →' : 'Всі 10 калькуляторів →'}</Link></li>
              </ul>
            </div>
            
            <div className="text-left pl-8 md:pl-0">
              <h3 className="text-white dark:text-gray-200 font-semibold mb-3 text-sm md:text-base">
                {isRu ? 'Популярные города' : 'Популярні міста'}
              </h3>
              <ul className="space-y-2 text-xs md:text-sm">
                <li><Link href={`${prefix}/cities/kyiv`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'ФОП Киев' : 'ФОП Київ'}</Link></li>
                <li><Link href={`${prefix}/cities/lviv`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'ФОП Львов' : 'ФОП Львів'}</Link></li>
                <li><Link href={`${prefix}/cities/kharkiv`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'ФОП Харьков' : 'ФОП Харків'}</Link></li>
                <li><Link href={`${prefix}/cities`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Все города →' : 'Всі міста →'}</Link></li>
              </ul>
            </div>
            
            <div className="text-left">
              <h3 className="text-white dark:text-gray-200 font-semibold mb-3 text-sm md:text-base">
                {isRu ? 'Информация' : 'Інформація'}
              </h3>
              <ul className="space-y-2 text-xs md:text-sm">
                <li><Link href={`${prefix}/blog`} className="hover:text-white dark:hover:text-gray-200 transition-colors">Блог</Link></li>
                <li><Link href={`${prefix}/about`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'О нас' : 'Про нас'}</Link></li>
                <li><Link href={`${prefix}/contact`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Контакты' : 'Контакти'}</Link></li>
                <li><Link href={`${prefix}/sponsors`} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? 'Доска почета' : 'Дошка пошани'}</Link></li>
                <li><Link href={isRu ? '/' : '/ru'} className="hover:text-white dark:hover:text-gray-200 transition-colors">{isRu ? '🇺🇦 Українська версія' : 'Русская версия (RU)'}</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 dark:border-gray-900 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-xs md:text-sm">
          <p>&copy; 2026–2027 {isRu ? 'ФОП Помощник. Все права защищены.' : 'ФОП Помічник. Всі права захищені.'}</p>
        </div>
      </div>
    </footer>
  )
}
