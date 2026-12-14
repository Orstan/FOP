import { Metadata } from 'next'
import { Mail, MessageSquare, Send } from 'lucide-react'
import { getBilingualAlternates } from '@/lib/i18n-routes'

export const metadata: Metadata = {
  title: 'Контакти - ФОП Помічник',
  description: 'Зв\'яжіться з нами: питання, пропозиції, відгуки. Ми завжди раді допомогти українським підприємцям.',
  openGraph: {
    title: 'Контакти - ФОП Помічник',
    description: 'Зв\'яжіться з нами для питань та пропозицій',
  },
  alternates: getBilingualAlternates('/contact', 'uk'),
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
            Контакти
          </h1>
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300">
            Ми завжди раді вашим питанням та пропозиціям
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Email</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Пишіть нам листи</p>
                </div>
              </div>
              <a
                href="mailto:support@fop-help.com"
                className="text-base sm:text-lg text-blue-600 dark:text-blue-400 hover:underline font-medium break-all"
              >
                support@fop-help.com
              </a>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4">
              Відповідаємо протягом 24 годин у робочі дні
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Telegram</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Швидкі відповіді</p>
                </div>
              </div>
              <a
                href="https://t.me/fophelp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                @fophelp
              </a>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4">
              Найшвидший спосіб зв&apos;язку для термінових питань
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 md:p-12 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-5 sm:mb-6">
            Часті питання
          </h2>

          <div className="space-y-5 sm:space-y-6">
            <div className="border-l-4 border-green-500 pl-4 sm:pl-6 py-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Чи зберігаються мої дані на сервері?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Ні! Всі розрахунки та генерація документів відбуваються виключно у вашому браузері.
                Ми не зберігаємо та не передаємо ваші персональні дані.
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4 sm:pl-6 py-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Чи можу я використовувати документи юридично?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Так! Всі шаблони документів відповідають чинному законодавству України. Але ми рекомендуємо
                перевіряти важливі договори у юриста перед підписанням.
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4 sm:pl-6 py-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Чи актуальні калькулятори податків?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Так! Ми постійно оновлюємо калькулятори відповідно до змін у податковому законодавстві.
                Всі розрахунки актуальні на 2027 рік (з можливістю перемикання на 2026 рік).
              </p>
            </div>

            <div className="border-l-4 border-red-500 pl-4 sm:pl-6 py-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Як я можу запропонувати нову функцію?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Напишіть нам на email або в Telegram з описом бажаної функції. Ми розглядаємо всі пропозиції
                та додаємо найпопулярніші у розробку.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-xl p-5 sm:p-8 md:p-12">
          <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
            <Send className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Маєте пропозицію?</h2>
              <p className="text-sm sm:text-base text-blue-100">Ми завжди відкриті до покращень</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-4 sm:p-6 mb-6">
            <p className="text-base sm:text-lg mb-4">
              Ми цінуємо кожен відгук та пропозицію. Якщо у вас є ідеї, як зробити ФОП Помічник
              ще кориснішим — напишіть нам!
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-blue-100">
              <li>✅ Нові калькулятори</li>
              <li>✅ Додаткові типи документів</li>
              <li>✅ Теми для блогу</li>
              <li>✅ Покращення дизайну</li>
              <li>✅ Виправлення помилок</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="mailto:support@fop-help.com"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Написати на Email
            </a>
            <a
              href="https://t.me/fophelp"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur text-white border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Telegram чат
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
